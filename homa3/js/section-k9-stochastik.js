window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   HÖMA 3 — KAPITEL 9.1–9.3 (ALTE NUMMERIERUNG: 8.1–8.3)
   WAHRSCHEINLICHKEITSRÄUME, UNABHÄNGIGKEIT, BAYES & ZUFALLSVARIABLEN
   Skript Prof. Dr. Christof Melcher (WS 2026/27), S. 80–92 (PDF S. 82–94)
   ============================================================================ */
window.SECTIONS['sec-hm3-k9-grund'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 9.1–9.3 (Eski: 8.1–8.3)</span>
    <span class="hero-tag">Skript S. 80–92 (PDF s. 82–94)</span>
    <span class="hero-tag">4 Urnenmodell &amp; Bayes</span>
    <span class="hero-tag">Binomial • Poisson • Hypergeometrisch • Normal</span>
    <span class="hero-tag">Lab 7: Urnen &amp; Dağılımlar</span>
  </div>
  <h1>Kap. 9.1–9.3 — Olasılık Uzayları, Bağımsızlık, Bayes &amp; Rassal Değişkenler</h1>
  <p><strong>Numaralandırma Notu (WS 2026/27):</strong> Güncel Prof. Melcher ders notundaki <strong>Kap. 9.1–9.5</strong> bölümü, önceki yıllardaki föy ve Altklausur arşivlerindeki <strong>Kap. 8.1–8.5</strong> bölümünün birebir aynısıdır! Bu modülde olasılığın aksiyomatik temelinden (\(\sigma\)-cebir, 4 vazo modeli, sürekli yoğunluklar ve Dirac birleşimi) koşullu olasılık, toplam olasılık, Bayes teoremi ve kesikli/sürekli rassal değişkenlere kadar tek bir tanım, teorem veya cebirsel adım atlamadan ilerliyoruz.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 9.1-9.3 hızlı atlama çubuğu">
  <a href="#k9-abbr-1">Kısaltmalar</a>
  <a href="#k9-1-raum">9.1 Olasılık Uzayı</a>
  <a href="#k9-1-urne">4 Urnenmodell &amp; Bernoulli</a>
  <a href="#k9-1-kont">Sürekli Uzaylar &amp; Dirac</a>
  <a href="#k9-2-unabh">9.2 Bağımsızlık &amp; Bayes</a>
  <a href="#k9-3-zv">9.3 Rassal Değişkenler</a>
  <a href="#k9-lab7">Lab 7</a>
  <a href="#k9-st1">ST 1–3 &amp; Pratik</a>
  <a href="#k9-mq-1">Mini Quiz</a>
</div>

<!-- ==================== KISALTMALAR & SÖZLÜK ==================== -->
<div class="card" id="k9-abbr-1">
  <div class="card-header">
    <div>
      <div class="card-title">Kap. 9.1–9.3 Kısaltmalar &amp; Temel Notasyon Sözlüğü</div>
    </div>
    <span class="slide-badge">Sıfır Ön Bilgi Başlangıcı</span>
  </div>
  <p>Aşağıdaki tüm kısaltma ve sembollerin tam Almanca açılımı ile Türkçe anlamı listelenmiştir. Metin içindeki altı kesikli mavi Almanca terimlere tıklayarak veya üzerine gelerek anında açıklama kartlarını açabilirsin.</p>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>HÖMA 3</strong> — <em>Höhere Mathematik III</em> (Yüksek Matematik III, RWTH Aachen)</div>
    <div class="abbr-chip"><strong>WS 2026/27</strong> — <em>Wintersemester 2026/27</em> (2026/27 Kış Dönemi; Kap. 9.1–9.5 = eski 8.1–8.5)</div>
    <div class="abbr-chip"><strong>W-Raum / W-Maß</strong> — <em>Wahrscheinlichkeitsraum / -maß</em> (Olasılık uzayı \((\Omega, \mathcal{E}, \mathbb{P})\) / olasılık ölçüsü \(\mathbb{P}\))</div>
    <div class="abbr-chip"><strong>ZV</strong> — <em>Zufallsvariable</em> (Rassal değişken \(X: \Omega \to \mathbb{R}\))</div>
    <div class="abbr-chip"><strong>VF</strong> — <em>Verteilungsfunktion</em> (Dağılım fonksiyonu \(F_X(x) = \mathbb{P}(X \le x)\))</div>
    <div class="abbr-chip"><strong>GTW</strong> — <em>Gesetz der totalen Wahrscheinlichkeit</em> (Toplam olasılık yasası, Satz 9.14: Toplam Olasılık Yasası \(\mathbb{P}(B) = \sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)\) ve Bayes Formülü \(\mathbb{P}(A_k\mid B) = \frac{\mathbb{P}(B\mid A_k)\mathbb{P}(A_k)}{\sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)}\))</div>
    <div class="abbr-chip"><strong>\(\mathcal{P}(\Omega)\) / \(\mathcal{B}\)</strong> — <em>Potenzmenge / Borel-Algebra</em> (Tüm alt kümeler kümesi / Borel \(\sigma\)-cebiri)</div>
    <div class="abbr-chip"><strong>\(\mathbb{N},\; \mathbb{N}_0,\; \mathbb{R},\; \mathbb{C}\)</strong> — Pozitif doğal sayılar \(\{1,2,\dots\}\), sıfır dâhil \(\{0,1,2,\dots\}\), gerçel sayılar, karmaşık sayılar</div>
    <div class="abbr-chip"><strong>Def. / Bem. / Bsp.</strong> — <em>Definition / Bemerkung / Beispiel</em> (Tanım / Not / Örnek)</div>
    <div class="abbr-chip"><strong>d.h. / bzw. / i.A.</strong> — <em>das heißt / beziehungsweise / im Allgemeinen</em> (yani / sırasıyla / genel olarak)</div>
  </div>
</div>

<!-- ==================== 1. KAP 9.1 WAHRSCHEINLICHKEITSRÄUME ==================== -->
<div class="card" id="k9-1-raum">
  <div class="card-header">
    <div>
      <div class="card-title">1. Kap. 9.1 — Olasılık Uzayı, \(\sigma\)-Cebir ve Olasılık Ölçüsü</div>
    </div>
    <span class="slide-badge">Skript S. 80–81 (PDF s. 82–83) • Def. 9.1 – Satz 9.4</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir şans deneyini matematiğe dökmek için tam <strong>üç parça</strong> gerekir: (1) Deneyde ne çıkabileceğinin listesi (<span class="de-term" data-tr="Örneklem uzayı — bir rastgele deneyin mümkün olan tüm temel sonuçlarını içeren küme Ω.">Stichprobenraum</span> \(\Omega\)), (2) "Evet/Hayır" diye sorabileceğimiz mantıklı soruların koleksiyonu (<span class="de-term" data-tr="Olay uzayı — olasılığı ölçülebilir kabul edilen tüm olayların (Ω alt kümelerinin) oluşturduğu σ-cebir E.">Ereignisraum</span> \(\mathcal{E}\)) ve (3) her soruya \(0\) ile \(1\) arasında bir ağırlık atayan tartı (<span class="de-term" data-tr="Olasılık ölçüsü — her A ∈ E olayına 0 ile 1 arasında bir olasılık atayan σ-toplamsal fonksiyon P.">Wahrscheinlichkeitsmaß</span> \(\mathbb{P}\)).</p>
  </div>

  <h3>1.1 Stichprobenraum \(\Omega\) ve Ereignis \(A \subset \Omega\) (Skript S. 80)</h3>
  <p>Bir rastgele deneyin (<span class="de-term" data-tr="Rastgele deney — sonucu önceden kesin bilinemeyen ancak olası tüm sonuçları tanımlanabilen deney.">Zufallsexperiment</span>) mümkün olan her tekil sonucuna <span class="de-term" data-tr="Temel olay — örneklem uzayının tek bir elemanı ω ∈ Ω.">Elementarereignis</span> \(\omega\) denir; tüm bu temel sonuçların kümesi ise <strong>Stichprobenraum</strong> \(\Omega\)'dır. Kritik nokta şudur: <strong>\(\Omega\) tek türlü belirlenmek zorunda değildir, probleme bağlıdır!</strong></p>
  <ul>
    <li><strong>İki zar deneyi — Detaylı model:</strong> Her iki zarın sonucunu ayrı ayrı görmek istiyorsak sıralı ikililer kullanırız: \(\Omega = \{(i,j) : i,j \in \{1,\dots,6\}\}\), yani \(|\Omega| = 6 \cdot 6 = 36\) eleman vardır.</li>
    <li><strong>İki zar deneyi — Sadece toplam modeli:</strong> Yalnızca iki zarın göz toplamıyla \(N = 2, 3, \dots, 12\) ilgileniyorsak \(\Omega = \{2, 3, \dots, 12\}\) seçilebilir (\(11\) eleman).</li>
    <li><strong>Olay (<span class="de-term" data-tr="Olay — deney sonucunda Evet ya da Hayır diye yanıtlanabilen soruya karşılık gelen alt küme A ⊂ Ω.">Ereignis</span>) ve Tümleyen (<span class="de-term" data-tr="Tümleyen küme — A olayının gerçekleşmemesi, yani Ω içindeki A dışındaki tüm elemanlar A^c = Ω \ A.">Komplement</span>):</strong> Örneğin iki zar deneyinde <em>"Maksimum göz sayısı \(2\)'den küçük veya eşit mi?"</em> sorusunun "Evet" cevabı \(A = \{(1,1),(1,2),(2,1),(2,2)\} \subset \Omega\) alt kümesidir; "Hayır" cevabı ise tümleyen küme \(A^c = \Omega \setminus A\)'dır.</li>
    <li><strong>Neden her alt kümeyi olay saymıyoruz? (Dart Tahtası Örneği):</strong> Bir dart oyununda hedef tahtası \(\Omega \subset \mathbb{R}^2\) düzlem parçasıdır. Oyunda okun milimetrenin trilyonda biri hassasiyetle hangi tam noktaya saplandığı değil, puanlı hangi dilime (\(A_i \subset \Omega\)) düştüğü önemlidir. Bu yüzden yalnızca incelediğimiz soruları içeren bir alt kümeler ailesi olan <strong>Ereignisraum</strong> \(\mathcal{E}\) seçeriz.</li>
  </ul>

  <h3>1.2 Definition 9.1 — σ-Algebra \(\mathcal{E}\) über \(\Omega\) (Skript S. 80)</h3>
  <div class="formula-card">
    <h4>Definition 9.1 (σ-Algebra) &amp; Beispiel 9.2 (Potenzmenge)</h4>
    <p>\(\Omega\) herhangi bir küme olsun. \(\Omega\)'nın alt kümelerinden oluşan bir \(\mathcal{E}\) sistemi ancak ve ancak aşağıdaki üç koşulu sağladığında \(\Omega\) üzerinde bir <span class="de-term" data-tr="σ-Cebir — Ω'yı içeren, küme farkı ve sayılabilir birleşim altında kapalı alt kümeler sistemi.">σ-Algebra</span> adını alır:</p>
    \[
      \begin{aligned}
        \text{(i)}\quad & \Omega \in \mathcal{E}, \\
        \text{(ii)}\quad & A, B \in \mathcal{E} \implies A \setminus B \in \mathcal{E}, \\
        \text{(iii)}\quad & A_i \in \mathcal{E}\; (\forall i \in \mathbb{N}) \implies \bigcup_{i \in \mathbb{N}} A_i \in \mathcal{E}.
      \end{aligned}
    \]
    <p><strong>Beispiel 9.2:</strong> <span class="de-term" data-tr="Kuvvet kümesi — boş küme ve Ω'nın kendisi dâhil, Ω'nın tüm alt kümelerinin kümesi P(Ω).">Potenzmenge</span> \(\mathcal{P}(\Omega)\), boş küme \(\emptyset\) dâhil \(\Omega\)'nın tüm alt kümelerinden oluşur ve \(\Omega\) üzerindeki <strong>en büyük \(\sigma\)-cebirdir</strong>. (En küçük \(\sigma\)-cebir ise \(\{\emptyset, \Omega\}\)'dır.)</p>
  </div>

  <p>Bu üç kısa aksiyom, ihtiyacımız olan tüm küme işlemlerini (boş küme, tümleyen, kesişim, sayılabilir kesişim) kendiliğinden garanti eder! Hiç adım atlamadan nasıl türetildiğini görelim:</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Boş Küme ∅ ve Tümleyen Aᶜ neden E içindedir?">
      <p>Koşul (i) gereği \(\Omega \in \mathcal{E}\)'dir. Şimdi koşul (ii)'yi \(A = \Omega\) ve \(B = \Omega\) seçerek uygularsak:</p>
      \[ \Omega \setminus \Omega = \emptyset \in \mathcal{E} \]
      <p>Aynı yöntemle (ii) aksiyomunu uygulayarak, herhangi bir \(A \in \mathcal{E}\) için koşul (ii)'yi \(\Omega\) ve \(A\) çiftine uygularsak \(A\)'nın tümleyeni de \(\mathcal{E}\)'de olur:</p>
      \[ A^c := \Omega \setminus A \in \mathcal{E} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Fark aksiyomunu (ii) bizzat \(\Omega\) ile kullanarak hem imkânsız olayın (\(\emptyset\)) hem de herhangi bir olayın "olmaması" durumunun (\(A^c\)) olay uzayında bulunduğunu sıfırdan kanıtladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: İki Olayın Kesişimi A ∩ B neden E içindedir?">
      <p>\(A, B \in \mathcal{E}\) olsun. Bir elemanın hem \(A\)'da hem \(B\)'de olması, o elemanın \(A\)'da olup "\(A\)'da olup \(B\)'de olmayanlar" (\(A \setminus B\)) kümesinde <em>bulunmaması</em> demektir:</p>
      \[ A \cap B = A \setminus (A \setminus B) \]
      <p>Önce (ii)'yi \(A\) ve \(B\)'ye uygulayınca \(C := A \setminus B \in \mathcal{E}\) elde edilir. Ardından (ii)'yi ikinci kez \(A\) ve \(C\)'ye uygulayınca \(A \setminus C = A \setminus (A \setminus B) = A \cap B \in \mathcal{E}\) bulunur!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript'in "çift fark hilesini" (doppelte Anwendung von (ii)) kullanarak kesişim işlemini yalnızca fark işlemine indirgedik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Sayılabilir Kesişim ⋂ᵢ Aᵢ neden E içindedir? (De Morgan Yasası)">
      <p>Her \(i \in \mathbb{N}\) için \(A_i \in \mathcal{E}\) olsun. Bir elemanın <em>tüm</em> \(A_i\)'lerde bulunması, o elemanın <em>hiçbir</em> \(A_i^c\)'de bulunmamasına denktir (De Morgan kuralı):</p>
      \[ \bigcap_{i \in \mathbb{N}} A_i = \Omega \setminus \left(\bigcup_{i \in \mathbb{N}} (\Omega \setminus A_i)\right) \]
      <p>Sırayla kontrol edelim: Her \(i\) için \(A_i^c = \Omega \setminus A_i \in \mathcal{E}\) (Adım 1). Bunların sayılabilir birleşimi \(U := \bigcup_{i\in\mathbb{N}} (\Omega \setminus A_i) \in \mathcal{E}\) (Koşul iii). Son olarak \(\Omega \setminus U \in \mathcal{E}\) (Koşul ii). Dolayısıyla \(\bigcap_{i \in \mathbb{N}} A_i \in \mathcal{E}\)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> De Morgan kimliği sayesinde sayılabilir kesişimi, yalnızca tümleyen ve sayılabilir birleşim cinsinden yazarak üç aksiyomun tam tutarlılığını kanıtladık.</div>
    </div>
  </div>

  <h3>1.3 Definition 9.3 — Wahrscheinlichkeitsmaß \(\mathbb{P}\) &amp; Satz 9.4 — Stetigkeit (Skript S. 81)</h3>
  <p>Olasılık \(\mathbb{P}(A)\), sezgisel olarak deneyin çok sayıda bağımsız tekrarında \(A\) olayının ortaya çıkma <span class="de-term" data-tr="Göreli sıklık — n tekrarda A'nın gerçekleşme sayısının n'ye oranı.">relative Häufigkeit</span>'ına (göreli sıklığına) karşılık gelir. \(\sigma\)-cebirin sayılabilir birleşimleriyle uyumlu olması için yalnızca sonlu değil, sayılabilir toplamsallık (<span class="de-term" data-tr="Sayılabilir toplamsallık — ikişer ikişer ayrık sonsuz sayıda olayın birleşiminin olasılığının, olasılıklarının sonsuz toplamına eşit olması.">\(\sigma\)-Additivität</span>) isteriz.</p>

  <div class="formula-card">
    <h4>Definition 9.3 (Wahrscheinlichkeitsmaß) &amp; Temel Sonuçlar</h4>
    <p>\(\mathcal{E}\), \(\Omega\) üzerinde bir \(\sigma\)-cebir olsun. Bir \(\mathbb{P}: \mathcal{E} \to [0, \infty)\) küme fonksiyonu aşağıdaki iki özelliği sağlıyorsa \(\Omega\) üzerinde bir <strong>Wahrscheinlichkeitsmaß</strong> (olasılık ölçüsü) adını alır:</p>
    <ol>
      <li><strong>\(\sigma\)-Additivität:</strong> İkişer ikişer ayrık (<span class="de-term" data-tr="İkişer ikişer ayrık — farklı her iki kümenin kesişiminin boş olması: Aᵢ ∩ Aⱼ = ∅ (i ≠ j).">paarweise disjunkt</span>, yani \(i \neq j \implies A_i \cap A_j = \emptyset\)) her \(A_i \in \mathcal{E}\) (\(i \in \mathbb{N}\)) dizisi için
        \[ \mathbb{P}\!\left(\bigcup_{i \in \mathbb{N}} A_i\right) = \sum_{i \in \mathbb{N}} \mathbb{P}(A_i). \]
      </li>
      <li><strong>Normierung (Normalizasyon):</strong> \(\mathbb{P}(\Omega) = 1\).</li>
    </ol>
    <p>Bu üçlüyü birleştirdiğimizde \((\Omega, \mathcal{E}, \mathbb{P})\) yapısına <span class="de-term" data-tr="Olasılık uzayı — örneklem uzayı Ω, olay σ-cebiri E ve olasılık ölçüsü P üçlüsü.">Wahrscheinlichkeitsraum</span> (olasılık uzayı) denir.</p>
  </div>

  <p><strong>Def. 9.3'ten (olasılık ölçüsü \(\mathbb{P}\): \(\mathbb{P}(A)\ge 0\), \(\mathbb{P}(\Omega)=1\) ve ayrık olaylarda \(\sigma\)-toplamsallık) Sıfır Adım Atlamadan Çıkan 3 Temel Özellik:</strong></p>
  <ul>
    <li><strong>Boş kümenin olasılığı \(\mathbb{P}(\emptyset) = 0\) (ve sonlu toplamsallık):</strong> \(A_1 = \Omega\) ve \(A_2 = A_3 = \dots = \emptyset\) dizisini alalım. Bu kümeler ikişer ayrıktır (\(A_i \cap A_j = \emptyset\)) ve birleşimleri \(\bigcup_{i=1}^\infty A_i = \Omega \cup \emptyset \cup \dots = \Omega\)'dır. \(\sigma\)-toplamsallık ve \(\mathbb{P}(\Omega) = 1\) uygulanırsa:
      \[
        \begin{aligned}
          1 = \mathbb{P}(\Omega) &= \mathbb{P}(A_1) + \sum_{i=2}^{\infty} \mathbb{P}(A_i) = \mathbb{P}(\Omega) + \sum_{i=2}^{\infty} \mathbb{P}(\emptyset) \\
          \implies 1 &= 1 + \sum_{i=2}^{\infty} \mathbb{P}(\emptyset) \implies \sum_{i=2}^{\infty} \mathbb{P}(\emptyset) = 0.
        \end{aligned}
      \]
      Ölçü negatif olmadığı için \(\mathbb{P}(\emptyset) \ge 0\)'dır; eğer \(\mathbb{P}(\emptyset) > 0\) olsaydı sonsuz toplam \(+\infty\) olurdu! O hâlde zorunlu olarak \(\boxed{\mathbb{P}(\emptyset) = 0}\). <em>(Sonuç: Sonlu sayıda ikişer ayrık \(A_1, \dots, A_n\) olayı için arkasına \(A_{n+1} = A_{n+2} = \dots = \emptyset\) ekleyerek \(\mathbb{P}(\bigcup_{i=1}^n A_i) = \sum_{i=1}^n \mathbb{P}(A_i)\) sonlu toplamsallığını da doğrudan elde ederiz!)</em>
    </li>
    <li><strong>Karşıt Olasılık İlkesi (<span class="de-term" data-tr="Karşıt olasılık ilkesi — bir olayın olmama olasılığı 1 eksi olma olasılığıdır.">Prinzip der Gegenwahrscheinlichkeit</span>):</strong> \(A\) ve \(A^c = \Omega \setminus A\) ayrıktır (\(A \cap A^c = \emptyset\)) ve \(A \cup A^c = \Omega\). Sonlu toplamsallıktan:
      \[ 1 = \mathbb{P}(\Omega) = \mathbb{P}(A \cup A^c) = \mathbb{P}(A) + \mathbb{P}(A^c) \implies \boxed{\mathbb{P}(A^c) = 1 - \mathbb{P}(A).} \]
      Ayrıca \(\mathbb{P}(A^c) \ge 0\) olduğundan \(1 - \mathbb{P}(A) \ge 0 \implies \mathbb{P}(A) \le 1\) (yani her olayın olasılığı \([0,1]\) içindedir).
    </li>
    <li><strong>Monotonluk (<span class="de-term" data-tr="Monotonluk özelliği — daha küçük olayın olasılığı daha büyük olayın olasılığını aşamaz.">Monotonieeigenschaft</span>):</strong> \(A \subset B\) ise \(B\) kümesini iki ayrık parçaya ayırırız: \(B = A \cup (B \setminus A)\) ve \(A \cap (B \setminus A) = \emptyset\). Sonlu toplamsallıktan:
      \[ \mathbb{P}(B) = \mathbb{P}(A) + \mathbb{P}(B \setminus A) \implies \mathbb{P}(B \setminus A) = \mathbb{P}(B) - \mathbb{P}(A). \]
      Ölçü negatif olmadığı için \(\mathbb{P}(B \setminus A) \ge 0\), yani \(\mathbb{P}(B) - \mathbb{P}(A) \ge 0 \implies \boxed{\mathbb{P}(A) \le \mathbb{P}(B)}\).
    </li>
  </ul>

  <div class="formula-card">
    <h4>Satz 9.4 — Olasılık Ölçüsünün Sürekliliği (Stetigkeit von \(\mathbb{P}\))</h4>
    <p>\((A_n)_{n \in \mathbb{N}} \subset \mathcal{E}\) olaylardan oluşan bir dizi olsun:</p>
    <ul>
      <li><strong>Artan dizi (aufsteigende Folge, \(A_n \subset A_{n+1}\;\forall n \in \mathbb{N}\)):</strong>
        \[ \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}\!\left(\bigcup_{k \in \mathbb{N}} A_k\right). \]
      </li>
      <li><strong>Azalan dizi (absteigende Folge, \(A_{n+1} \subset A_n\;\forall n \in \mathbb{N}\)):</strong>
        \[ \lim_{n \to \infty} \mathbb{P}(A_n) = \mathbb{P}\!\left(\bigcap_{k \in \mathbb{N}} A_k\right). \]
      </li>
    </ul>
    <p><strong>Sıfır Adım Atlamadan İspat:</strong></p>
    <p><strong>1) Artan dizi (\(A_1 \subset A_2 \subset A_3 \subset \dots\)):</strong> \(A_k\)'lar iç içe olduğu için ayrık değildir; onları ikişer ayrık "halkalara" (\(B_k\)) parçalayalım:</p>
    \[ B_1 := A_1, \qquad B_k := A_k \setminus A_{k-1} \quad (k \ge 2). \]
    <p><em>Ayrıklık kontrolü:</em> \(i < j\) ise \(i \le j - 1 \implies A_i \subset A_{j-1}\) olduğundan \(B_i \subset A_i \subset A_{j-1}\), oysa \(B_j = A_j \setminus A_{j-1}\) kümesi \(A_{j-1}\)'in tamamen dışındadır \(\implies B_i \cap B_j = \emptyset\). Ayrıca her \(n \in \mathbb{N}\) için \(\bigcup_{k=1}^n B_k = A_n\) (teleskopik birleşim) ve \(\bigcup_{k=1}^\infty B_k = \bigcup_{k=1}^\infty A_k\). Şimdi \(\sigma\)-toplamsallık, seri toplamı tanımı ve sonlu toplamsallığı sırayla uygulayalım:</p>
    \[
      \begin{aligned}
        \mathbb{P}\!\left(\bigcup_{k=1}^{\infty} A_k\right)
        &= \mathbb{P}\!\left(\bigcup_{k=1}^{\infty} B_k\right)
        \stackrel{\sigma\text{-Add.}}{=} \sum_{k=1}^{\infty} \mathbb{P}(B_k) \\
        &= \lim_{n \to \infty} \sum_{k=1}^{n} \mathbb{P}(B_k)
        \stackrel{\text{sonlu top.}}{=} \lim_{n \to \infty} \mathbb{P}\!\left(\bigcup_{k=1}^{n} B_k\right)
        = \lim_{n \to \infty} \mathbb{P}(A_n).
      \end{aligned}
    \]
    <p><strong>2) Azalan dizi (\(A_1 \supset A_2 \supset A_3 \supset \dots\)):</strong> Tümleyen alınca kapsama yönü tersine döner: \(A_{n+1} \subset A_n \implies A_n^c \subset A_{n+1}^c\), yani \((A_n^c)_{n\in\mathbb{N}}\) <strong>artan bir dizidir</strong>! Yukarıda kanıtladığımız artan dizi sonucunu \(A_n^c\)'ye uygulayıp De Morgan yasasını \(\bigcup_{k=1}^\infty A_k^c = \bigl(\bigcap_{k=1}^\infty A_k\bigr)^c\) ve karşıt olasılık ilkesini \(\mathbb{P}(E^c) = 1 - \mathbb{P}(E)\) kullanalım:</p>
    \[
      \begin{aligned}
        \lim_{n \to \infty} \bigl(1 - \mathbb{P}(A_n)\bigr)
        &= \lim_{n \to \infty} \mathbb{P}(A_n^c)
        \stackrel{\text{(1)}}{=} \mathbb{P}\!\left(\bigcup_{k=1}^{\infty} A_k^c\right)
        \stackrel{\text{De Morgan}}{=} \mathbb{P}\!\left(\left(\bigcap_{k=1}^{\infty} A_k\right)^c\right) \\
        &= 1 - \mathbb{P}\!\left(\bigcap_{k=1}^{\infty} A_k\right).
      \end{aligned}
    \]
    <p>Sol taraftaki limiti açalım: \(1 - \lim_{n\to\infty}\mathbb{P}(A_n) = 1 - \mathbb{P}\bigl(\bigcap_{k=1}^\infty A_k\bigr)\). Her iki taraftan \(1\) çıkarıp \(-1\) ile çarpınca \(\lim_{n\to\infty}\mathbb{P}(A_n) = \mathbb{P}\bigl(\bigcap_{k=1}^\infty A_k\bigr)\) kanıtlanmış olur!</p>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Özellik / Değer Kümesi</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\Omega,\; \omega\)</td><td>Stichprobenraum, Elementarereignis</td><td>Örneklem uzayı, temel olay</td><td>Keyfi boş olmayan küme, \(\omega \in \Omega\)</td></tr>
        <tr><td>\(\mathcal{E},\; \mathcal{P}(\Omega)\)</td><td>Ereignisraum (\(\sigma\)-Algebra), Potenzmenge</td><td>Olay uzayı (\(\sigma\)-cebir), kuvvet kümesi</td><td>\(\Omega\)'nın alt kümeler sistemi</td></tr>
        <tr><td>\(A^c = \Omega \setminus A\)</td><td>Komplement (Gegenereignis)</td><td>Tümleyen (karşıt olay)</td><td>\(\mathbb{P}(A^c) = 1 - \mathbb{P}(A)\)</td></tr>
        <tr><td>\(\mathbb{P}\)</td><td>Wahrscheinlichkeitsmaß</td><td>Olasılık ölçüsü</td><td>\(\mathbb{P}: \mathcal{E} \to [0,1]\), \(\mathbb{P}(\Omega)=1\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== 2. DISKRETE / LAPLACE / 4 URNENMODELLE / BERNOULLI ==================== -->
<div class="card" id="k9-1-urne">
  <div class="card-header">
    <div>
      <div class="card-title">2. Kesikli &amp; Laplace Uzayları, 4 Urnenmodell ve Bernoulli Deneyleri</div>
    </div>
    <span class="slide-badge">Skript S. 82–84 (PDF s. 84–86) • Bsp. 9.5–9.7</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Sonuçlar sayılabilirse (örneğin zar, kart, loto, bozuk ürün sayısı), her temel sonuca \(\omega_i\) bir ağırlık \(p_i \ge 0\) (toplamları \(1\)) verip olay içindekileri toplamak yeterlidir! Hepsi eşit şanslıysa (<span class="de-term" data-tr="Laplace olasılık uzayı — sonlu Ω içindeki her temel olayın aynı 1/|Ω| olasılığına sahip olduğu özel durum.">Laplacescher Wahrscheinlichkeitsraum</span>) olasılık hesabı saf bir <strong>sayma problemine</strong> dönüşür: <em>İstenen durumlar / Tüm durumlar</em>.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Kesikli Olasılık Uzayı (Diskreter W-Raum)</h4>
      <p>\(\Omega = \{\omega_1, \omega_2, \dots\}\) sonlu veya sayılabilir sonsuz; \(\mathcal{E} = \mathcal{P}(\Omega)\). Negatif olmayan ve \(\sum_i p_i = 1\) sağlayan \(p_1, p_2, \dots\) sayıları için:</p>
      \[ \mathbb{P}(A) = \sum_{\omega_i \in A} p_i \qquad \text{ve} \qquad \mathbb{P}(\{\omega_i\}) = p_i. \]
    </div>
    <div class="formula-card">
      <h4>Laplace Olasılık Uzayı (Gleichwahrscheinlichkeit)</h4>
      <p>\(\Omega = \{\omega_1, \dots, \omega_n\}\) sonlu ve her temel olay eşit şanslı \(p_i = \frac{1}{n}\) ise:</p>
      \[ \mathbb{P}(A) = \frac{\text{A'daki eleman sayısı}}{\Omega\text{'daki eleman sayısı}} = \frac{|A|}{|\Omega|}. \]
    </div>
  </div>

  <h3>2.1 Dört Vazo Modeli — Das Urnenmodell (Skript S. 82–83)</h3>
  <p>Bir vazoda (<span class="de-term" data-tr="Vazo / torba modeli — kombinatorik sayma problemlerini standartlaştıran 1'den n'ye numaralı toplardan k çekiş modeli.">Urnenmodell</span>) \(1\) ile \(n\) arasında numaralandırılmış \(n\) adet ayırt edilebilir top bulunsun: \(U = \{1, 2, \dots, n\}\). Bu vazodan \(k\) kez top çekiyoruz. Sorulacak tam <strong>2 karar sorusu</strong> bizi 4 modelden tam birine götürür: <strong>(1) Çekiliş sırası önemli mi?</strong> (<span class="de-term" data-tr="Sıra gözetilerek — (1,2) ile (2,1) farklı sonuç sayılır.">mit Berücksichtigung der Reihenfolge</span>) ve <strong>(2) Çekilen top geri konuyor mu?</strong> (<span class="de-term" data-tr="Geri koyarak — aynı numara birden fazla kez çekilebilir.">mit Zurücklegen</span>).</p>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Durum</th><th>Sıra (Reihenfolge)</th><th>Geri Koyma (Zurücklegen)</th><th>Örneklem Uzayı \(\Omega\)</th><th>Eleman Sayısı \(|\Omega|\)</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>(i)</strong></td>
          <td>✓ Önemli (mit)</td>
          <td>✓ Var (mit)</td>
          <td>\(\{(\omega_1,\dots,\omega_k) : 1 \le \omega_i \le n\} = U^k\)</td>
          <td>\(n^k\)</td>
        </tr>
        <tr>
          <td><strong>(ii)</strong></td>
          <td>✓ Önemli (mit)</td>
          <td>✗ Yok (ohne)</td>
          <td>\(\{(\omega_1,\dots,\omega_k) : 1 \le \omega_i \le n,\; \omega_i \neq \omega_j\; (i\neq j)\}\)</td>
          <td>\(n(n-1)\cdots(n-k+1) = \dfrac{n!}{(n-k)!} =: (n)_k\) <br><em>(\(n=k \implies k!\) Permutationen)</em></td>
        </tr>
        <tr>
          <td><strong>(iii)</strong></td>
          <td>✗ Önemsiz (ohne)</td>
          <td>✗ Yok (ohne)</td>
          <td>\(\{(\omega_1,\dots,\omega_k) : 1 \le \omega_1 < \omega_2 < \dots < \omega_k \le n\}\)</td>
          <td>\(\dfrac{n!}{k!(n-k)!} = \binom{n}{k}\) (Binomialkoeffizient)</td>
        </tr>
        <tr>
          <td><strong>(iv)</strong></td>
          <td>✗ Önemsiz (ohne)</td>
          <td>✓ Var (mit)</td>
          <td>\(\{(\omega_1,\dots,\omega_k) : 1 \le \omega_1 \le \omega_2 \le \dots \le \omega_k \le n\}\)</td>
          <td>\(\binom{n+k-1}{k} = \dfrac{(n+k-1)!}{k!(n-1)!}\)</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 740 235" width="740" height="235" role="img" aria-label="4 Urnenmodelle karar matrisi ve Fall (iv) bijeksiyon görselleştirmesi">
      <defs>
        <marker id="k9-arr-b" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)" />
        </marker>
        <marker id="k9-arr-c" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
          <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)" />
        </marker>
      </defs>
      <!-- Left: 2x2 Decision Matrix -->
      <text x="195" y="20" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">4 Urnenmodelle Karar Matrisi (n top, k çekiş)</text>
      <!-- Column headers -->
      <text x="165" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-green)">Geri Koyma VAR (mit Z.)</text>
      <text x="310" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">Geri Koyma YOK (ohne Z.)</text>
      <!-- Row labels -->
      <text x="50" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">Sıra</text>
      <text x="50" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">ÖNEMLİ</text>
      <text x="50" y="176" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">Sıra</text>
      <text x="50" y="190" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">ÖNEMSİZ</text>

      <!-- Cell (i) -->
      <rect x="96" y="56" width="138" height="74" rx="10" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="1.8" />
      <text x="165" y="75" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">(i) nᵏ</text>
      <text x="165" y="95" text-anchor="middle" font-size="10.5" fill="var(--text)">PIN kodu, zar dizisi,</text>
      <text x="165" y="110" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">doğum günü uzayı 365ᵏ</text>

      <!-- Cell (ii) -->
      <rect x="242" y="56" width="138" height="74" rx="10" fill="var(--surface-alt)" stroke="var(--accent-cyan)" stroke-width="1.8" />
      <text x="311" y="75" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">(ii) (n)ₖ = n!/(n−k)!</text>
      <text x="311" y="95" text-anchor="middle" font-size="10.5" fill="var(--text)">Yarış kürsüsü (1./2./3.),</text>
      <text x="311" y="110" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">farklı doğum günleri</text>

      <!-- Cell (iv) -->
      <rect x="96" y="140" width="138" height="74" rx="10" fill="var(--accent-purple-bg)" stroke="var(--accent-purple)" stroke-width="1.8" />
      <text x="165" y="159" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-purple)">(iv) C(n+k−1, k)</text>
      <text x="165" y="179" text-anchor="middle" font-size="10.5" fill="var(--text)">Çoklu küme, özdeş zar,</text>
      <text x="165" y="194" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">k. kısmi türev sayısı</text>

      <!-- Cell (iii) -->
      <rect x="242" y="140" width="138" height="74" rx="10" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" stroke-width="1.8" />
      <text x="311" y="159" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">(iii) C(n, k)</text>
      <text x="311" y="179" text-anchor="middle" font-size="10.5" fill="var(--text)">Lotto 6 aus 49,</text>
      <text x="311" y="194" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">alt küme &amp; komite seçimi</text>

      <!-- Divider -->
      <line x1="398" y1="16" x2="398" y2="220" stroke="var(--border)" stroke-dasharray="5,4" />

      <!-- Right: Fall (iv) Bijection visual -->
      <text x="568" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">Fall (iv) → Fall (iii) Bijeksiyonu (n=3, k=2)</text>
      <text x="568" y="39" text-anchor="middle" font-size="11" fill="var(--text-muted)">ω̃ᵢ := ωᵢ + (i − 1) ⇒ eşitsizlikler "≤" iken kesin "&lt;" olur!</text>

      <!-- Table headers -->
      <rect x="415" y="52" width="128" height="24" rx="5" fill="var(--surface-alt)" stroke="var(--border)" />
      <text x="479" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--text)">Ω: 1 ≤ ω₁ ≤ ω₂ ≤ 3</text>
      <rect x="595" y="52" width="132" height="24" rx="5" fill="var(--accent-amber-bg)" stroke="var(--accent-amber)" />
      <text x="661" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-amber)">Ω̃: 1 ≤ ω̃₁ &lt; ω̃₂ ≤ 4</text>

      <!-- 6 mapping rows -->
      <text x="479" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(1, 1)</text>
      <line x1="518" y1="91" x2="606" y2="91" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="562" y="87" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">+0, +1</text>
      <text x="661" y="95" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(1, 2)</text>

      <text x="479" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(1, 2)</text>
      <line x1="518" y1="113" x2="606" y2="113" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="661" y="117" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(1, 3)</text>

      <text x="479" y="139" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(1, 3)</text>
      <line x1="518" y1="135" x2="606" y2="135" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="661" y="139" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(1, 4)</text>

      <text x="479" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(2, 2)</text>
      <line x1="518" y1="157" x2="606" y2="157" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="661" y="161" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(2, 3)</text>

      <text x="479" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(2, 3)</text>
      <line x1="518" y1="179" x2="606" y2="179" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="661" y="183" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(2, 4)</text>

      <text x="479" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text)">(3, 3)</text>
      <line x1="518" y1="201" x2="606" y2="201" stroke="var(--accent-cyan)" stroke-width="1.5" marker-end="url(#k9-arr-c)" />
      <text x="661" y="205" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--accent-amber)">(3, 4)</text>

      <text x="568" y="226" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">Toplam: C(3+2−1, 2) = C(4, 2) = 6 eleman!</text>
    </svg>
    <div class="diagram-caption">Solda: 4 Urnenmodell için hızlı karar matrisi. Sağda: Fall (iv)'ün \(n=3, k=2\) için Fall (iii)'e birebir dönüşümü (\(\tilde{\omega}_1 = \omega_1\), \(\tilde{\omega}_2 = \omega_2 + 1\)).</div>
  </div>

  <h4>Fall (iv) İçin Tam Bijeksiyon İspatı — Neden \(\binom{n+k-1}{k}\)? (Skript S. 83)</h4>
  <p>Fall (iii) için yukarıda bulduğumuz kuralı tekrar yazalım: Sıra önemsizse her seçimi küçükten büyüğe tek türlü sıralayabiliriz (\(1 \le \omega_1 < \dots < \omega_k \le n\)); Fall (ii)'deki her \(k!\) permütasyon aynı artan diziye denk düştüğünden \(|\Omega_{\text{(iii)}}| = \frac{(n)_k}{k!} = \binom{n}{k}\). Peki tekrar izni varken (\(1 \le \omega_1 \le \dots \le \omega_k \le n\)) neden \(\binom{n+k-1}{k}\) çıkar?</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Kaydırma Dönüşümünü Tanımla">
      <p>Her \(\omega = (\omega_1, \dots, \omega_k) \in \Omega\) (yani \(1 \le \omega_1 \le \omega_2 \le \dots \le \omega_k \le n\)) için yeni bir \(k\)-li \(\tilde{\omega} = (\tilde{\omega}_1, \dots, \tilde{\omega}_k)\) tanımlayalım:</p>
      \[ \tilde{\omega}_i := \omega_i + (i - 1) \qquad \text{her } i = 1, 2, \dots, k \text{ için.} \]
      <p>Açıkça yazarsak: \(\tilde{\omega}_1 = \omega_1 + 0\), \(\tilde{\omega}_2 = \omega_2 + 1\), \(\tilde{\omega}_3 = \omega_3 + 2\), \(\dots\), \(\tilde{\omega}_k = \omega_k + (k - 1)\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı olabilen komşu sayıları (\(\omega_i \le \omega_{i+1}\)) birbirinden kesin olarak ayırmak için bir sonraki elemanı her seferinde \(1\) fazla öteledik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Yeni Sınırların Kesin Artan Olduğunu Kanıtla">
      <p>Komşu iki eleman arasındaki farkı hesaplayalım. \(\omega_i \le \omega_{i+1}\) olduğundan \(\omega_{i+1} - \omega_i \ge 0\)'dır:</p>
      \[ \tilde{\omega}_{i+1} - \tilde{\omega}_i = \bigl(\omega_{i+1} + i\bigr) - \bigl(\omega_i + i - 1\bigr) = (\omega_{i+1} - \omega_i) + 1 \ge 0 + 1 = 1 > 0 \]
      <p>Dolayısıyla \(\tilde{\omega}_i < \tilde{\omega}_{i+1}\) kesin eşitsizliği sağlanır! En küçük ve en büyük sınırlar ise:</p>
      \[ \tilde{\omega}_1 = \omega_1 \ge 1, \qquad \tilde{\omega}_k = \omega_k + (k - 1) \le n + k - 1. \]
      <p>Yani \(\tilde{\omega}\), şu kümenin bir elemanıdır:</p>
      \[ \widetilde{\Omega} := \bigl\{\tilde{\omega} = (\tilde{\omega}_1, \dots, \tilde{\omega}_k) : 1 \le \tilde{\omega}_1 < \tilde{\omega}_2 < \dots < \tilde{\omega}_k \le n + k - 1\bigr\}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Eşitlik ihtimalini (\(\le\)) tamamen ortadan kaldırıp kesin küçüktür (\(< \)) zincirine çevirdik; bedeli üst sınırın \(n\)'den \(n + k - 1\)'e yükselmesi oldu!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Birebir ve Örten (Bijeksiyon) Olduğunu Göster ve Say">
      <p>Ters dönüşümü açıkça yazalım: \(\widetilde{\Omega}\)'dan verilen herhangi bir \(\tilde{\omega}\) için \(\omega_i := \tilde{\omega}_i - (i - 1)\) tanımlarsak, tam sayılar için \(\tilde{\omega}_i < \tilde{\omega}_{i+1} \iff \tilde{\omega}_{i+1} - \tilde{\omega}_i \ge 1\) olduğundan:</p>
      \[ \omega_{i+1} - \omega_i = (\tilde{\omega}_{i+1} - i) - (\tilde{\omega}_i - i + 1) = (\tilde{\omega}_{i+1} - \tilde{\omega}_i) - 1 \ge 1 - 1 = 0 \implies \omega_i \le \omega_{i+1}, \]
      <p>ve \(1 \le \omega_1\), \(\omega_k = \tilde{\omega}_k - (k-1) \le (n+k-1) - (k-1) = n\). Yani eşleme iki yönlü birebirdir (umkehrbar eindeutig)! Artık \(\widetilde{\Omega}\), \(n\) yerine \(n + k - 1\) top bulunan <strong>Fall (iii)</strong> uzayıdır:</p>
      \[ |\Omega| = |\widetilde{\Omega}| = \binom{n + k - 1}{k} = \frac{(n + k - 1)!}{k!\,(n - 1)!}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Ters dönüşümün de daima geçerli bir \(\omega \in \Omega\) ürettiğini kanıtlayarak \(|\Omega| = |\widetilde{\Omega}|\) eşitliğini matematiksel olarak mühürledik! Paydadaki \((n-1)!\) terimi \((n+k-1) - k = n - 1\) farkından gelir.</div>
    </div>
  </div>

  <h3>2.2 Skript'in Üç Klasik Vazo Örneği (Bsp. 9.5 – 9.7, Skript S. 83)</h3>
  <div class="grid-2">
    <div class="formula-card">
      <h4>Beispiel 9.5 — Doğum Günü Problemi (Geburtstagsproblem)</h4>
      <p>Rastgele \(k\) kişilik bir grupta (artık yıl hariç \(n = 365\) gün) her kişiye bir doğum günü atanır. İki kişi aynı gün doğabileceğinden ve kişiler ayırt edilebilir olduğundan tüm durumlar <strong>Model (i)</strong>: \(|\Omega| = 365^k\).</p>
      <p>\(A\): <em>"Tüm \(k\) kişinin doğum günleri birbirinden farklıdır"</em> olayı tekrarsız sıralı çekiş, yani <strong>Model (ii)</strong>: 1. kişi için \(365\), 2. kişi için \(364\), ..., \(k\)-ıncı kişi için \(365 - (k-1) = 365 - k + 1\) seçenek vardır \(\implies |A| = (365)_k = 365 \cdot 364 \cdots (365 - k + 1)\). Laplace varsayımıyla:</p>
      \[
        \begin{aligned}
          \mathbb{P}(A) &= \frac{(365)_k}{365^k} = \frac{365}{365}\cdot\frac{364}{365}\cdots\frac{365 - k + 1}{365}, \\
          \mathbb{P}(\text{en az 2 kişi aynı gün}) &= \mathbb{P}(A^c) = 1 - \mathbb{P}(A) = 1 - \frac{(365)_k}{365^k}.
        \end{aligned}
      \]
      <p><em>Küçük kontrol (\(k = 3\)):</em> \(\mathbb{P}(A) = \frac{365}{365}\cdot\frac{364}{365}\cdot\frac{363}{365}\) (son terim \(365 - 3 + 1 = 363\)). <em>Şaşırtıcı gerçek:</em> Sadece \(k = 23\) kişilik bir sınıfta \(\mathbb{P}(A^c) \approx 0{,}507 > 50\%\) olur!</p>
    </div>
    <div class="formula-card">
      <h4>Beispiel 9.6 — Sayısal Loto (Zahlenlotto 6 aus 49)</h4>
      <p>\(n = 49\) numaradan sıra önemsiz, geri koymasız \(k = 6\) sayı çekilir \(\implies\) <strong>Model (iii)</strong>: \(|\Omega| = \binom{49}{6} = \frac{49\cdot 48\cdot 47\cdot 46\cdot 45\cdot 44}{6\cdot 5\cdot 4\cdot 3\cdot 2\cdot 1} = 13.983.816\). Tam \(6\) doğru bilme olasılığı \(\frac{1}{\binom{49}{6}}\).</p>
      <p><strong>En az 4 doğru (\(A_{\ge 4}\)):</strong> \(A_i = \{\text{tam } i \text{ doğru}\}\) olayları ikişer ayrıktır: \(A_{\ge 4} = A_4 \cup A_5 \cup A_6\). Tam \(i\) doğru için \(6\) kazanan numaradan \(i\) tane ve kalan \(49 - 6 = 43\) kaybeden numaradan \(6 - i\) tane seçmeliyiz (çarpma kuralıyla \(|A_i| = \binom{6}{i}\binom{43}{6-i}\)):</p>
      \[
        \begin{aligned}
          |A_4| &= \binom{6}{4}\binom{43}{2} = \frac{6\cdot 5}{2\cdot 1}\cdot\frac{43\cdot 42}{2\cdot 1} = 15 \cdot 903 = 13.545, \\
          |A_5| &= \binom{6}{5}\binom{43}{1} = 6 \cdot 43 = 258, \\
          |A_6| &= \binom{6}{6}\binom{43}{0} = 1 \cdot 1 = 1, \\
          \mathbb{P}(A_{\ge 4}) &= \frac{|A_4| + |A_5| + |A_6|}{|\Omega|} = \frac{\binom{6}{4}\binom{43}{2} + \binom{6}{5}\binom{43}{1} + 1}{\binom{49}{6}} = \frac{13.804}{13.983.816}.
        \end{aligned}
      \]
    </div>
  </div>

  <div class="formula-card">
    <h4>Beispiel 9.7 — \(k\)-ıncı Mertebeden Farklı Kısmi Türev Sayısı</h4>
    <p>\(f = f(x_1, \dots, x_n)\) fonksiyonu \(k\)-kez sürekli türevlenebilir olsun. Schwarz teoremi gereği kısmi türev alma <strong>sırası önemsizdir</strong> (\(\partial_{x_i}\partial_{x_j} f = \partial_{x_j}\partial_{x_i} f\)), ancak aynı değişkene birden fazla kez türev alınabilir (<strong>geri koymalı</strong>, ör. \(\partial_{x_1}^2 f\)). O hâlde \(n\) değişkenden \(k\) türev seçmek tam olarak <strong>Urnenmodell (iv)</strong> olur ve farklı \(k\)-ıncı mertebe kısmi türev sayısı:</p>
    \[ \binom{n + k - 1}{k} = \frac{(n + k - 1)!}{k!\,(n - 1)!}. \]
    <p><em>Hızlı kontroller:</em> \(n=2\) değişken (\(x, y\)) ve \(k=2\). mertebe için \(\binom{2+2-1}{2} = \binom{3}{2} = \frac{3!}{2!\,1!} = 3\) (\(f_{xx},\; f_{xy}=f_{yx},\; f_{yy}\)); \(n=3\) değişken (\(x, y, z\)) ve \(k=2\). mertebe için \(\binom{3+2-1}{2} = \binom{4}{2} = \frac{4\cdot 3}{2} = 6\) (\(f_{xx}, f_{yy}, f_{zz}, f_{xy}, f_{xz}, f_{yz}\)) — tam isabet!</p>
  </div>

  <h3>2.3 Bernoulli Deneyleri — Bernoulli-Experimente (Skript S. 84)</h3>
  <p>Yalnızca iki olası sonucu olan (\(\omega = 1\): başarı/Treffer, \(\omega = 0\): başarısızlık) ve bunların olasılıkları \(\mathbb{P}(1) = p\), \(\mathbb{P}(0) = 1 - p\) (\(p \in (0,1)\)) olan deneye <span class="de-term" data-tr="Bernoulli deneyi — yalnızca 1 (başarı, olasılık p) ve 0 (başarısızlık, olasılık 1−p) sonuçlarını veren tek adımlı rastgele deney.">Bernoulli-Experiment</span> denir (\(p = \frac{1}{2}\) özel durumu bir Laplace deneyidir). Bu deney özdeş ve bağımsız koşullarda \(n\) kez tekrarlanırsa:</p>
  <div class="formula-card">
    \[ \Omega = \bigl\{(\omega_1, \dots, \omega_n) : \omega_i \in \{0, 1\}\; \forall i = 1, \dots, n\bigr\}, \qquad \mathbb{P}^n(\omega) = \mathbb{P}(\omega_1) \cdots \mathbb{P}(\omega_n) \]
    <p>\(n\) bağımsız tekrarda tam \(k\) kez \(\omega_i = 1\) gelmesi olayı \(A_k\) için: Hangi \(k\) sıranın "\(1\)" olacağı \(\binom{n}{k}\) farklı biçimde seçilebilir ve bu dizilerin her birinin olasılığı \(p^k (1-p)^{n-k}\) olur. Ayrık dizileri topladığımızda:</p>
    \[ \mathbb{P}^n(A_k) = \binom{n}{k} p^k (1 - p)^{n - k} \qquad (k = 0, 1, \dots, n). \]
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: Urnenmodell (iv)'te \(n+k\) Hatası &amp; Sıra Karışıklığı!</div>
    <p>Sınavda en çok puan götüren iki kombinatorik hata: (1) Fall (iv)'te \(\binom{n+k}{k}\) yazmak — <strong>YANLIŞ!</strong> Doğrusu \(\binom{n+k-1}{k}\)'dır (bijeksiyonda ilk elemana \(0\), \(k\)-ıncı elemana \(k-1\) eklenir!). (2) Özdeş olmayan iki zar atıldığında \((1,2)\) ve \((2,1)\) farklıdır (Model i, \(|\Omega|=36\)); ama "iki zar toplamı \(3\)" sorulduğunda hem \((1,2)\) hem \((2,1)\) sayılmalıdır (yani \(\frac{2}{36}\), asla özdeş sayıp \(\frac{1}{21}\) değil — çünkü özdeş çiftler eşit şanslı değildir!).</p>
  </div>
</div>

<!-- ==================== 3. KONTINUIERLICHE W-RÄUME & DIRAC ==================== -->
<div class="card" id="k9-1-kont">
  <div class="card-header">
    <div>
      <div class="card-title">3. Sürekli Olasılık Uzayları, Borel Cebiri &amp; Dirac Birleştirmesi</div>
    </div>
    <span class="slide-badge">Skript S. 84–85 (PDF s. 86–87) • Bsp. 9.8</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Ölçülen büyüklük bir tamsayı değil de boy, sıcaklık, gerilim gürültüsü veya bir elektronun konumu gibi <strong>sürekli bir gerçel sayı</strong> (\(\Omega = \mathbb{R}\)) ise, tek tek noktalara ağırlık vermek işe yaramaz (sayılamaz sonsuzlukta nokta vardır!). Bunun yerine kütleyi bir çubuk boyunca yayan bir <strong>yoğunluk fonksiyonu</strong> \(\rho(x)\) tanımlarız; bir aralığın olasılığı o aralıktaki <strong>eğri altı alan</strong> olur!</p>
  </div>

  <div class="formula-card">
    <h4>Sürekli Olasılık Yoğunluğu (Stetige Wahrscheinlichkeitsdichte) &amp; Beispiel 9.8</h4>
    <p>\(\rho: \mathbb{R} \to \mathbb{R}\) sürekli, negatif olmayan (\(\rho(x) \ge 0\)) ve has olmayan anlamda integrallenebilir bir fonksiyon olup toplam alanı \(1\) ise:</p>
    \[ \int_{-\infty}^{\infty} \rho(x)\,dx = 1 \qquad \text{ve açık aralık (veya sonlu birleşimleri) } A \subset \mathbb{R} \text{ için} \qquad \mathbb{P}(A) := \int_A \rho(x)\,dx. \]
    <p><strong>Beispiel 9.8 (Normalverteilungen):</strong> Her \(\mu \in \mathbb{R}\) ve \(\sigma > 0\) için</p>
    \[ \rho(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2} \]
    <p>bir olasılık yoğunlukları ailesidir. Bu fonksiyon, standart Gauß fonksiyonu \(f(u) = \frac{1}{\sqrt{2\pi}} e^{-u^2/2}\)'nin (\(\int_{\mathbb{R}} f(u)\,du = 1\)) \(\mu\) kadar kaydırılmış ve \(\sigma\) ile ölçeklenmiş hâlidir. <em>Adım adım doğrulama:</em> \(u := \frac{x-\mu}{\sigma}\) yerine koyması yapalım; buradan \(x = \mu + \sigma u\) ve \(\frac{dx}{du} = \sigma \implies dx = \sigma\,du\) elde edilir. \(\sigma > 0\) olduğundan \(x \to -\infty \implies u \to -\infty\) ve \(x \to +\infty \implies u \to +\infty\) (integral sınırları korunur):</p>
    \[
      \begin{aligned}
        \int_{-\infty}^{\infty} \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx
        &= \int_{-\infty}^{\infty} \frac{1}{\cancel{\sigma}\sqrt{2\pi}} e^{-\frac{1}{2}u^2}\,\cancel{\sigma}\,du \\
        &= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}u^2}\,du = 1.
      \end{aligned}
    \]
  </div>

  <ul>
    <li><strong><span class="de-term" data-tr="Borel σ-cebiri — gerçel sayı doğrusu R üzerindeki tüm açık aralıkları içeren en küçük σ-cebir B.">Borel-Algebra</span> \(\mathcal{B}\) (Skript S. 84–85):</strong> Açık aralıkların sonlu birleşimleri bir \(\sigma\)-cebir <em>oluşturmaz</em> (örneğin sayılabilir birleşim veya kapalı/tek noktalı kümeleri içeren farklar dışarı taşar — "açık" şartını kaldırsak bile). Bu yüzden tüm açık aralıkları içeren <strong>en küçük \(\sigma\)-cebir</strong> olan \(\mathcal{B}\)'yi alırız. Lebesgue integral teorisi, tüm Borel kümeleri \(A \in \mathcal{B}\) üzerinde integral tanımlamaya izin verir ve \((\mathbb{R}, \mathcal{B}, \mathbb{P})\) olasılık uzayını elde ederiz.</li>
    <li><strong>Fizikten Temel Örnek — Kuantum Mekaniği (Skript S. 85):</strong> Üç boyutlu uzayda bir kuantum parçacığının <span class="de-term" data-tr="Dalga fonksiyonu — kuantum mekaniğinde parçacığın durumunu betimleyen karmaşık değerli ψ: R³ → C fonksiyonu.">Wellenfunktion</span>'u \(\psi: \mathbb{R}^3 \to \mathbb{C}\) normalizasyon koşulunu \(\int_{\mathbb{R}^3} |\psi(x)|^2\,dx = 1\) sağladığında, parçacığın açık bir \(A \subset \mathbb{R}^3\) bölgesinde bulunma olasılığı (<span class="de-term" data-tr="Bulunma olasılığı — Born kuralı uyarınca |ψ(x)|² yoğunluğunun bölge üzerindeki integrali.">Aufenthaltswahrscheinlichkeit</span>):
      \[ \mathbb{P}(A) = \int_A |\psi(x)|^2\,dx. \]
    </li>
    <li><strong>Schlussbemerkung — Dirac Ölçüsüyle Kesikli ve Sürekli Dünyanın Birleşimi (Skript S. 85):</strong> Olasılık teorisinin asıl gücü, kesikli ve sürekli uzayları <em>tek bir genelleştirilmiş integral çatısında</em> birleştirmesidir! Sonsuz küçük sürekli kütle elemanı \(\rho(x)\,dx\) yerine, \(\omega_i \in \mathbb{R}\) noktalarında yoğunlaşmış \(p_i \ge 0\) (\(\sum_{i=1}^\infty p_i = 1\)) ağırlıklı <span class="de-term" data-tr="Dirac ölçüsü — tüm birim ağırlığı tek bir ωᵢ noktasında toplayan ölçü: ∫_A δ_{ωᵢ}(dx) = 1 (ωᵢ ∈ A ise), 0 (değilse).">Dirac-Maße</span> toplamını koyduğumuzda:
      \[ \rho(x)\,dx \rightsquigarrow \sum_{i=1}^{\infty} p_i\,\delta_{\omega_i}(dx) \implies \mathbb{P}(A) = \int_A \rho(x)\,dx \rightsquigarrow \sum_{i=1}^{\infty} p_i \int_A \delta_{\omega_i}(dx) = \sum_{\omega_i \in A} p_i. \]
      Burada \(\int_A \delta_{\omega_i}(dx)\), eğer \(\omega_i \in A\) ise \(1\), değilse \(0\) değerini verir; böylece kesikli toplam formülü integralin özel bir hâline dönüşür!
    </li>
  </ul>
</div>

<!-- ==================== 4. KAP 9.2 STOCHASTISCHE UNABHÄNGIGKEIT & BAYES ==================== -->
<div class="card" id="k9-2-unabh">
  <div class="card-header">
    <div>
      <div class="card-title">4. Kap. 9.2 — Koşullu Olasılık, Bağımsızlık, Toplam Olasılık &amp; Bayes</div>
    </div>
    <span class="slide-badge">Skript S. 85–87 (PDF s. 87–89) • Def. 9.9 – Bsp. 9.15</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p><em>"\(B\) olayının gerçekleştiğini kesin öğrendik!"</em> dediğimizde, eski büyük evren \(\Omega\)'yı atıp yeni evrenimizi \(B\) olarak küçültürüz. \(A\)'nın yeni şansı, \(A\)'nın \(B\) içinde kalan payının (\(A \cap B\)) yeni evren \(B\)'ye oranıdır! Eğer bu yeni bilgi \(A\)'nın şansını hiç değiştirmiyorsa, \(A\) ve \(B\) <strong>stokastik bağımsızdır</strong>.</p>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Definition 9.9 — Koşullu Olasılık (Bedingte Wahrscheinlichkeit)</h4>
      <p>\((\Omega, \mathcal{E}, \mathbb{P})\) içinde \(A, B \in \mathcal{E}\) ve \(\mathbb{P}(B) \neq 0\) olsun. "\(B\) verildiğinde \(A\)'nın koşullu olasılığı":</p>
      \[ \mathbb{P}(A \mid B) := \frac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)}. \]
      <p>Çarpma kuralı hâli: \(\mathbb{P}(A \cap B) = \mathbb{P}(A \mid B)\,\mathbb{P}(B)\).</p>
    </div>
    <div class="formula-card">
      <h4>Definition 9.10 — Stokastik Bağımsızlık (Stochastische Unabhängigkeit)</h4>
      <p>\(\mathbb{P}(A \mid B) = \mathbb{P}(A)\) koşulunun simetrik ve \(\mathbb{P}(B)=0\) durumunda da geçerli olan genel tanımı:</p>
      \[ \mathbb{P}(A \cap B) = \mathbb{P}(A)\,\mathbb{P}(B). \]
      <p><strong>Bemerkung 9.11:</strong> \(A\) ve \(B\) bağımsızsa \(A\) ile \(B^c\) de bağımsızdır: \(\mathbb{P}(A \cap B^c) = \mathbb{P}(A)\,\mathbb{P}(B^c)\).</p>
    </div>
  </div>

  <p><strong>Bemerkung 9.11'in (\(A, B\) bağımsızsa \(A\) ile \(B^c\) de bağımsızdır (\(\mathbb{P}(A\cap B^c) = \mathbb{P}(A)\mathbb{P}(B^c)\))) Sıfır Adım Atlamadan İspatı:</strong> \(A\) kümesini, \(B\)'nin içinde kalanlar ve dışında kalanlar diye iki ayrık parçaya ayırırız: \(A = (A \cap B) \cup (A \cap B^c)\). Bu iki parça ayrıktır çünkü \((A \cap B) \cap (A \cap B^c) = A \cap (B \cap B^c) = A \cap \emptyset = \emptyset\). Sonlu toplamsallıktan \(\mathbb{P}(A) = \mathbb{P}(A \cap B) + \mathbb{P}(A \cap B^c)\) elde edilir; \(\mathbb{P}(A \cap B^c)\)'yi yalnız bırakalım:</p>
  \[
    \begin{aligned}
      \mathbb{P}(A \cap B^c)
      &= \mathbb{P}(A) - \mathbb{P}(A \cap B) && \text{(sonlu toplamsallık)} \\
      &= \mathbb{P}(A) - \mathbb{P}(A)\,\mathbb{P}(B) && \text{(Def. 9.10: } A, B \text{ bağımsız)} \\
      &= \mathbb{P}(A)\,\bigl(1 - \mathbb{P}(B)\bigr) && \text{(}\mathbb{P}(A)\text{ ortak parantezi)} \\
      &= \mathbb{P}(A)\,\mathbb{P}(B^c) && \text{(karşıt olasılık ilkesi: } 1 - \mathbb{P}(B) = \mathbb{P}(B^c)\text{).}
    \end{aligned}
  \]

  <h3>4.1 Beispiel 9.12 — Geometrik Bağımsızlık (\(\Omega = [0,1]^2\), Skript S. 86)</h3>
  <p>\(\Omega = [0,1]^2\) birim karesinde her Borel kümesi \(M \subset \Omega\) için \(\mathbb{P}(M)\) = \(M\)'nin <strong>alanı</strong> olsun. İki olayı inceleyelim:</p>
  \[ A := \left\{(x,y) \in \Omega : x \le \frac{1}{2}\right\}, \qquad B := \left\{(x,y) \in \Omega : \frac{1}{4} \le x \le \frac{3}{4} \text{ ve } \frac{1}{4} \le y \le \frac{3}{4}\right\}. \]
  <ul>
    <li>Alanlar: \(\mathbb{P}(A) = \frac{1}{2} \cdot 1 = \frac{1}{2}\), \(\mathbb{P}(B) = \left(\frac{3}{4} - \frac{1}{4}\right)\left(\frac{3}{4} - \frac{1}{4}\right) = \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4}\).</li>
    <li>Kesişim bölgesi \(A \cap B = \left[\frac{1}{4}, \frac{1}{2}\right] \times \left[\frac{1}{4}, \frac{3}{4}\right]\), dolayısıyla alanı \(\mathbb{P}(A \cap B) = \left(\frac{1}{2} - \frac{1}{4}\right)\left(\frac{3}{4} - \frac{1}{4}\right) = \frac{1}{4} \cdot \frac{1}{2} = \frac{1}{8}\).</li>
    <li>Kontrol: \(\mathbb{P}(A)\,\mathbb{P}(B) = \frac{1}{2} \cdot \frac{1}{4} = \frac{1}{8} = \mathbb{P}(A \cap B) \implies\) <strong>\(A\) ve \(B\) stokastik bağımsızdır!</strong></li>
    <li><strong>Kaydırma testi:</strong> \(B\)'yi karenin içinde <em>dikey</em> (yukarı/aşağı) kaydırırsak \(x\) sınırları \([\frac{1}{4}, \frac{3}{4}]\) değişmez; \(B\)'nin hâlâ tam yarısı \(A\)'nın içinde kalır \(\implies\) bağımsızlık <strong>korunur</strong>. Oysa \(B\)'yi <em>yatay</em> (sağa/sola) kaydırırsak \(A \cap B\) alanı değişirken \(\mathbb{P}(A)\mathbb{P}(B) = \frac{1}{8}\) sabit kalır \(\implies\) bağımsızlık <strong>bozulur</strong>!</li>
  </ul>

  <div class="diagram-box">
    <svg viewBox="0 0 720 230" width="720" height="230" role="img" aria-label="Beispiel 9.12 birim karede bağımsızlık ve yatay/dikey kaydırma etkisi">
      <defs>
        <marker id="k9-arr-g" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-green)" />
        </marker>
        <marker id="k9-arr-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,1 L6,3.5 L0,6 Z" fill="var(--accent-red)" />
        </marker>
      </defs>
      <!-- Left Square: Independent (original + vertical shift) -->
      <text x="180" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">Bağımsız: P(A∩B) = 1/8 = (1/2)(1/4)</text>
      <!-- Unit square [0,1]^2: x in [100,260] (w=160), y in [40,200] (h=160) -->
      <rect x="100" y="40" width="160" height="160" fill="var(--surface-alt)" stroke="var(--text)" stroke-width="1.8" />
      <!-- Event A: x <= 1/2 -> [100, 180] -->
      <rect x="100" y="40" width="80" height="160" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <!-- Event B: x in [1/4,3/4] -> [140,220], y in [1/4,3/4] -> [80,160] -->
      <rect x="140" y="80" width="80" height="80" fill="var(--accent-amber)" fill-opacity="0.22" stroke="var(--accent-amber)" stroke-width="2" />
      <!-- Intersection A ∩ B: [140,180] x [80,160] -->
      <rect x="140" y="80" width="40" height="80" fill="var(--accent-green)" fill-opacity="0.35" stroke="var(--accent-green)" stroke-width="2" />
      <!-- Vertical shift arrow -->
      <line x1="234" y1="120" x2="234" y2="62" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k9-arr-g)" />
      <line x1="234" y1="120" x2="234" y2="178" stroke="var(--accent-green)" stroke-width="2" marker-end="url(#k9-arr-g)" />
      <text x="242" y="124" font-size="10.5" font-weight="800" fill="var(--accent-green)">Dikey ✓</text>
      <!-- Labels -->
      <text x="116" y="60" font-size="12" font-weight="800" fill="var(--rwth-blue)">A</text>
      <text x="198" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">B</text>
      <text x="160" y="124" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">A∩B</text>
      <text x="100" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
      <text x="140" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1/4</text>
      <text x="180" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1/2</text>
      <text x="220" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">3/4</text>
      <text x="260" y="216" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="90" y="45" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1</text>
      <text x="90" y="84" text-anchor="end" font-size="10.5" fill="var(--text-muted)">3/4</text>
      <text x="90" y="164" text-anchor="end" font-size="10.5" fill="var(--text-muted)">1/4</text>
      <text x="90" y="203" text-anchor="end" font-size="10.5" fill="var(--text-muted)">0</text>

      <!-- Divider -->
      <line x1="360" y1="15" x2="360" y2="220" stroke="var(--border)" stroke-dasharray="5,4" />

      <!-- Right Square: Horizontal shift breaks independence -->
      <text x="540" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-red)">Yatay Kaydırma: Bağımsızlık BOZULUR!</text>
      <rect x="460" y="40" width="160" height="160" fill="var(--surface-alt)" stroke="var(--text)" stroke-width="1.8" />
      <!-- Event A -->
      <rect x="460" y="40" width="80" height="160" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="1.6" />
      <!-- Shifted B': x in [3/8, 7/8] -> [520, 600], y in [80, 160] -->
      <rect x="520" y="80" width="80" height="80" fill="var(--accent-amber)" fill-opacity="0.22" stroke="var(--accent-amber)" stroke-width="2" />
      <!-- Smaller Intersection A ∩ B': [520, 540] x [80, 160] -> area (1/8)*(1/2) = 1/16 -->
      <rect x="520" y="80" width="20" height="80" fill="var(--accent-red)" fill-opacity="0.38" stroke="var(--accent-red)" stroke-width="2" />
      <!-- Horizontal shift arrow -->
      <line x1="510" y1="66" x2="592" y2="66" stroke="var(--accent-red)" stroke-width="2" marker-end="url(#k9-arr-r)" />
      <text x="556" y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">Yatay kaydırma ✗</text>
      <text x="476" y="60" font-size="12" font-weight="800" fill="var(--rwth-blue)">A</text>
      <text x="572" y="124" text-anchor="middle" font-size="12" font-weight="800" fill="var(--accent-amber)">B'</text>
      <text x="540" y="218" text-anchor="middle" font-size="11" font-weight="700" fill="var(--accent-red)">P(A∩B') = 1/16 ≠ 1/8 = P(A)·P(B')</text>
    </svg>
    <div class="diagram-caption">Beispiel 9.12 (\(\Omega = [0,1]^2\)): \(B\)'nin tam yarısı \(A\)'nın içinde kaldığı sürece (dikey kaydırma) bağımsızlık sürer; yatay kaydırmada oran bozulur!</div>
  </div>

  <h3>4.2 Definition 9.13 — Çoklu Olayların Bağımsızlığı (Skript S. 86)</h3>
  <div class="formula-card">
    <h4>Definition 9.13 (Unabhängigkeit einer Familie von Ereignissen)</h4>
    <p>\(I\) keyfi (sonlu veya sonsuz) bir indeks kümesi ve \(\{A_i : i \in I\}\) bir olasılık uzayındaki olaylar olsun. Bu olaylar, ancak ve ancak \(I\) içindeki <strong>her sonlu farklı indeks seçimi</strong> \(i_1, \dots, i_n \in I\) için:</p>
    \[ \mathbb{P}(A_{i_1} \cap \dots \cap A_{i_n}) = \mathbb{P}(A_{i_1}) \cdots \mathbb{P}(A_{i_n}) \]
    <p>eşitliği sağlanıyorsa <strong>(karşılıklı/tam) bağımsız</strong> (unabhängig) adını alır.</p>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klasik Klausur Tuzağı: İkişerli Bağımsızlık \(\neq\) Tam Bağımsızlık (ve Ayrık \(\neq\) Bağımsız)!</div>
    <ul>
      <li><strong>İkişerli bağımsızlık yetmez!</strong> İki adil madeni para atalım: \(\Omega = \{TT, TY, YT, YY\}\). \(A_1 = \{\text{1. tura}\}\), \(A_2 = \{\text{2. tura}\}\), \(A_3 = \{\text{ikisi aynı}\}\) olsun. Her birinin olasılığı \(\frac{1}{2}\) ve her ikili kesişim \(\mathbb{P}(A_1\cap A_2) = \mathbb{P}(A_1\cap A_3) = \mathbb{P}(A_2\cap A_3) = \frac{1}{4} = \frac{1}{2}\cdot\frac{1}{2}\) (ikişerli bağımsız!). <strong>AMA</strong> üçlü kesişim \(A_1 \cap A_2 \cap A_3 = \{TT\}\) olup \(\mathbb{P}(A_1 \cap A_2 \cap A_3) = \frac{1}{4} \neq \frac{1}{2}\cdot\frac{1}{2}\cdot\frac{1}{2} = \frac{1}{8}\)! Yani 3 olay birlikte bağımsız <strong>DEĞİLDİR</strong>!</li>
      <li><strong>Ayrık (disjunkt) olaylar bağımsız değildir!</strong> \(\mathbb{P}(A) > 0\) ve \(\mathbb{P}(B) > 0\) iken \(A \cap B = \emptyset\) ise \(\mathbb{P}(A \cap B) = 0 \neq \mathbb{P}(A)\mathbb{P}(B) > 0\)! Aksine, \(A\) gerçekleştiyse \(B\)'nin gerçekleşemeyeceğini <em>kesin</em> bildiğimiz için bunlar maksimum derecede bağımlıdır!</li>
    </ul>
  </div>

  <h3>4.3 Satz 9.14 (Toplam Olasılık Yasası), Beispiel 9.15 &amp; Formel von Bayes (Skript S. 86–87)</h3>
  <div class="formula-card">
    <h4>Satz 9.14 — Gesetz der totalen Wahrscheinlichkeit (GTW) &amp; Formel von Bayes</h4>
    <p>\(A_1, A_2, \dots\) olayları ikişer ayrık (\(A_i \cap A_j = \emptyset,\; i\neq j\)) ve birleşimleri tüm uzayı kaplıyor (\(\bigcup_i A_i = \Omega\), yani bir <span class="de-term" data-tr="Bölünüm / parçalama — Ω'yı ikişer ayrık parçalara tam olarak bölen olaylar ailesi.">Zerlegung</span> / bölünüm) olsun. O hâlde her \(B \in \mathcal{E}\) için:</p>
    \[ \text{(i)}\quad \mathbb{P}(B) = \sum_i \mathbb{P}(B \cap A_i), \qquad \text{(ii)}\quad \mathbb{P}(B) = \sum_i \mathbb{P}(B \mid A_i)\,\mathbb{P}(A_i) \]
    <p><em>(Burada (ii)'deki toplam \(\mathbb{P}(A_i) > 0\) olan tüm \(A_i\)'ler üzerinden alınır.)</em></p>
    <p><strong>Formel von Bayes (Bayes Formülü):</strong> \(\mathbb{P}(A) > 0\) ve \(\mathbb{P}(B) > 0\) olan \(A, B\) olayları için \(\mathbb{P}(A \cap B) = \mathbb{P}(A \mid B)\mathbb{P}(B) = \mathbb{P}(B \mid A)\mathbb{P}(A)\) simetrisinden:</p>
    \[ \mathbb{P}(A \mid B) = \frac{\mathbb{P}(B \mid A)\,\mathbb{P}(A)}{\mathbb{P}(B)}, \qquad \text{ve Satz 9.14 ile:} \qquad \mathbb{P}(A_k \mid B) = \frac{\mathbb{P}(B \mid A_k)\,\mathbb{P}(A_k)}{\sum_i \mathbb{P}(B \mid A_i)\,\mathbb{P}(A_i)}. \]
  </div>

  <h4>Beispiel 9.15 — Hileli Madeni Para (Gezinkte Münze, Skript S. 87)</h4>
  <p><strong>Problem:</strong> Önce \(\mathbb{P}(Z = n) = \frac{1}{2^n}\) (\(n = 1, 2, \dots\)) olasılığıyla bir pozitif tamsayı \(Z \in \mathbb{N}\) seçiliyor. \(Z = n\) gelirse, tura (<span class="de-term" data-tr="Madeni paranın tura yüzü (Zahl = yazı yüzü).">Kopf</span>) gelme olasılığı \(e^{-n}\) olan hileli bir para (<span class="de-term" data-tr="Hileli / ağırlığı kaydırılmış madeni para.">gezinkte Münze</span>) atılıyor. Toplam deneyin sonucunun tura çıkma olasılığı nedir?</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Formal Olasılık Uzayını ve Bölünümü Kur">
      <p>Sonuçları \((n, m)\) ikilileriyle modelleyelim (\(n \in \mathbb{N}\), tura için \(m = 1\), yazı için \(m = 0\)):</p>
      \[ \Omega = \bigl\{(n, m) : n \in \mathbb{N} \text{ ve } m \in \{0, 1\}\bigr\} \]
      <p>Temel olaylara şu olasılıkları atayalım:</p>
      \[ \mathbb{P}\bigl((n, 0)\bigr) = \frac{1 - e^{-n}}{2^n}, \qquad \mathbb{P}\bigl((n, 1)\bigr) = \frac{e^{-n}}{2^n}. \]
      <p>\(A_n := \{Z = n\} = \{(n,0), (n,1)\}\) tanımlarsak \(\mathbb{P}(A_n) = \frac{1-e^{-n}}{2^n} + \frac{e^{-n}}{2^n} = \frac{1}{2^n}\) olur. (Kontrol: \(\sum_{n=1}^\infty \frac{1}{2^n} = 1\).) Ayrıca \(A_n\)'ler ikişer ayrıktır ve \(\bigcup_{n \in \mathbb{N}} A_n = \Omega\).</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Satz 9.14'ü (GTW) uygulayabilmek için örneklem uzayını ayrık \(A_n\) senaryolarına tam olarak böldüğümüzü ve tüm olasılıkların toplamının \(1\) olduğunu doğruladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Koşullu Olasılığı Doğrula ve GTW Formülünü Yaz">
      <p>Tura olayı \(B := \{\text{Kopf}\} = \{(n, 1) : n \in \mathbb{N}\}\) olur. Her \(n \in \mathbb{N}\) için \(B \cap A_n = \{(n,1)\}\) olduğundan:</p>
      \[ \mathbb{P}(B \mid A_n) = \frac{\mathbb{P}(B \cap A_n)}{\mathbb{P}(A_n)} = \frac{e^{-n}/2^n}{1/2^n} = \frac{e^{-n}}{\cancel{2^n}} \cdot \frac{\cancel{2^n}}{1} = e^{-n}. \]
      <p>Satz 9.14 (ii) (GTW — Toplam Olasılık Yasası: \(\mathbb{P}(B) = \sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)\); Bayes Formülü ile birlikte: \(\mathbb{P}(A_k\mid B) = \frac{\mathbb{P}(B\mid A_k)\mathbb{P}(A_k)}{\sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)}\)) gereği, \(e^{-n} = \frac{1}{e^n}\) üs kuralıyla tabanları birleştirelim:</p>
      \[
        \begin{aligned}
          \mathbb{P}(B)
          &= \sum_{n=1}^{\infty} \mathbb{P}(B \mid A_n)\,\mathbb{P}(A_n)
          = \sum_{n=1}^{\infty} e^{-n} \cdot \frac{1}{2^n} \\
          &= \sum_{n=1}^{\infty} \frac{1}{e^n} \cdot \frac{1}{2^n}
          = \sum_{n=1}^{\infty} \frac{1}{(2e)^n}
          = \sum_{n=1}^{\infty} \left(\frac{1}{2e}\right)^n.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^{-n} = (1/e)^n\) ve \(1/2^n = (1/2)^n\) çarpımını aynı \(n\) üssü altında toplayarak ortak oranı \(q = \frac{1}{2e}\) olan saf bir geometrik seri elde ettik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Geometrik Seriyi Sıfırdan Hesapla">
      <p><strong>Sıfırdan Ön Bilgi — Geometrik Seri:</strong> \(|q| < 1\) için klasik geometrik seri \(\sum_{m=0}^\infty q^m = \frac{1}{1-q}\) formülü \(m = 0\)'dan başlar. Bizim toplamımız \(n = 1\)'den başladığı için ortak çarpan \(q\)'yu dışarı çekip \(m := n - 1\) indeks kaydırması yaparız (\(n = 1 \implies m = 0\)):</p>
      \[
        \begin{aligned}
          \sum_{n=1}^{\infty} q^n
          &= q^1 + q^2 + q^3 + \cdots
          = q\,(1 + q + q^2 + \cdots) \\
          &= q \sum_{m=0}^{\infty} q^m
          = q \cdot \frac{1}{1 - q}
          = \frac{q}{1 - q}.
        \end{aligned}
      \]
      <p>Burada \(q = \frac{1}{2e} \approx \frac{1}{5{,}437} \approx 0{,}184\), yani \(|q| < 1\) koşulu kesin olarak sağlanır! Şimdi \(q = \frac{1}{2e}\) değerini yerine yazalım ve bileşik kesri sadeleştirmek için pay ile paydayı \(2e\) ile çarpalım:</p>
      \[
        \begin{aligned}
          \mathbb{P}(B)
          &= \frac{q}{1 - q}
          = \frac{\dfrac{1}{2e}}{1 - \dfrac{1}{2e}}
          = \frac{2e \cdot \dfrac{1}{2e}}{2e \cdot \left(1 - \dfrac{1}{2e}\right)} \\
          &= \frac{1}{2e - 1} \approx 0{,}2254.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Toplamın \(n=0\)'dan değil \(n=1\)'den başladığını \(q\) parantezi ve \(m = n-1\) kaydırmasıyla açıkça gösterip \(\frac{q}{1-q}\) formülünü türettik; ardından pay ve paydayı \(2e\) ile genişleterek \(\frac{1}{2e-1}\) sonucuna ulaştık!</div>
    </div>
  </div>
</div>

<!-- ==================== 5. KAP 9.3 ZUFALLSVARIABLEN ==================== -->
<div class="card" id="k9-3-zv">
  <div class="card-header">
    <div>
      <div class="card-title">5. Kap. 9.3 — Rassal Değişkenler, Kesikli &amp; Sürekli Dağılımlar</div>
    </div>
    <span class="slide-badge">Skript S. 87–92 (PDF s. 89–94) • Def. 9.16 – Bsp. 9.27</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Deney sonuçları \(\omega\) bazen sayı değildir (ör. "tura-yazı-tura" veya bir loto kuponu). Bir <span class="de-term" data-tr="Rassal değişken — örneklem uzayındaki her temel olaya ω bir gerçel sayı X(ω) atayan ölçülebilir fonksiyon.">Zufallsvariable</span> (rassal değişken) \(X: \Omega \to \mathbb{R}\), bu ham sonuçları <strong>gerçel sayılara çeviren tercümandır</strong> (ör. "kaç tura geldi?" veya "kaç Euro kazandım?"). Artık her şeye sayı doğrusu \(\mathbb{R}\) üzerinde tek bir dille — dağılım fonksiyonu \(F_X\) ile — bakabiliriz!</p>
  </div>

  <h3>5.1 Definition 9.16, Beispiel 9.18 &amp; Lemma 9.19 — Verteilungsfunktion \(F_X\) (Skript S. 87–88)</h3>
  <div class="formula-card">
    <h4>Definition 9.16 (Reelle Zufallsvariable &amp; Verteilungsfunktion) &amp; Bemerkung 9.17</h4>
    <p>Bir \(X: \Omega \to \mathbb{R}\) fonksiyonu, her \(x \in \mathbb{R}\) için aşağıdaki <span class="de-term" data-tr="Ölçülebilirlik — {X ≤ x} kümesinin olay uzayı E içinde bulunması şartı; böylece P(X ≤ x) tanımlanabilir.">Messbarkeit</span> (ölçülebilirlik) koşulunu sağlıyorsa <strong>reelle Zufallsvariable</strong> (gerçel rassal değişken) adını alır:</p>
    \[ \{\omega \in \Omega : X(\omega) \le x\} \in \mathcal{E} \qquad \forall x \in \mathbb{R}. \]
    <p>Bu sayede \(X\)'in <span class="de-term" data-tr="Dağılım fonksiyonu — X'in x değerini aşmama olasılığını veren kümülatif fonksiyon F_X(x) = P(X ≤ x).">Verteilungsfunktion</span>'u (dağılım fonksiyonu) tanımlanır (kısa yazımla \(\mathbb{P}(X \le x) := \mathbb{P}(\{\omega \in \Omega : X(\omega) \le x\})\)):</p>
    \[ F_X(x) := \mathbb{P}(X \le x) \qquad (x \in \mathbb{R}). \]
    <p><strong>Bemerkung 9.17:</strong> Bir \(X\) rassal değişkeninin sürekli bir \(g: \mathbb{R} \to \mathbb{R}\) fonksiyonuyla bileşkesi \(Y = g(X)\) yine bir rassal değişkendir.</p>
  </div>

  <p><strong>Beispiel 9.18 (Lotto Kazanç ZV'si):</strong> Sayısal lotoda (Urnenmodell iii) 6 doğruya \(1.000.000\), 5 doğruya \(2.000\), 4 doğruya \(500\), 3 doğruya \(20\) ve diğerlerine \(0\) Euro ödensin. Bu kazanç ataması bir rassal değişken \(X\)'tir. Örneğin \(F_X(1.000) = \mathbb{P}(X \le 1.000) = \mathbb{P}(\text{5'ten az doğru})\) olur. \(F_X\), kazanç basamaklarında sıçrama yapan, monoton artan ve sağdan sürekli bir <span class="de-term" data-tr="Basamak fonksiyonu — sonlu veya sayılabilir noktalarda sıçrayıp aralarda sabit kalan fonksiyon.">Treppenfunktion</span>'dur: \(x < 0\) için \(F_X(x)=0\) (ve \(x=0\)'da 0 Euro kazananların olasılığı kadar sıçrar; Skript notundaki kazanç sınırlarıyla \(x \ge 1.000.000\) için \(F_X(x) = 1\)).</p>

  <div class="formula-card">
    <h4>Lemma 9.19 — Dağılım Fonksiyonunun 4 Evrensel Özelliği</h4>
    <p>Herhangi bir \(X\) rassal değişkeninin \(F_X: \mathbb{R} \to [0,1]\) dağılım fonksiyonu için şunlar daima geçerlidir:</p>
    <ol>
      <li><strong>Monoton artan (monoton steigend):</strong> \(x_1 \le x_2 \implies \{X \le x_1\} \subset \{X \le x_2\} \implies F_X(x_1) \le F_X(x_2)\).</li>
      <li><strong>Sağdan sürekli (rechtsseitig stetig):</strong> Her \(x_0 \in \mathbb{R}\) için \(\lim_{x \to x_0^+} F_X(x) = F_X(x_0)\) (çünkü \(x_n \downarrow x_0\) için \(\bigcap_n \{X \le x_n\} = \{X \le x_0\}\), Satz 9.4 — olasılık ölçüsünün sürekliliği: \(A_n\uparrow A \implies \mathbb{P}(A_n)\to\mathbb{P}(A)\) ve \(A_n\downarrow A \implies \mathbb{P}(A_n)\to\mathbb{P}(A)\) — azalan durum!).</li>
      <li><strong>Sol sınır \(0\):</strong> \(\lim_{x \to -\infty} F_X(x) = 0\) (Satz 9.4: \(x_n \to -\infty\) için \(\bigcap_n \{X \le x_n\} = \emptyset\)).</li>
      <li><strong>Sağ sınır \(1\):</strong> \(\lim_{x \to +\infty} F_X(x) = 1\) (Satz 9.4: \(x_n \to +\infty\) için \(\bigcup_n \{X \le x_n\} = \Omega\)).</li>
    </ol>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 215" width="720" height="215" role="img" aria-label="Kesikli Treppenfunktion F_X ve sürekli yoğunluk f_X ile F_X karşılaştırması">
      <defs>
        <marker id="k9-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Left: Discrete Treppenfunktion -->
      <text x="175" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Kesikli ZV: Sağdan Sürekli Fₓ(x)</text>
      <line x1="35" y1="175" x2="325" y2="175" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-ax)" />
      <line x1="70" y1="190" x2="70" y2="35" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-ax)" />
      <text x="320" y="192" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">x</text>
      <text x="80" y="44" font-size="11.5" font-weight="700" fill="var(--text)">Fₓ(x)</text>
      <!-- y=1 dashed line at y=55 -->
      <line x1="70" y1="55" x2="315" y2="55" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,4" />
      <text x="62" y="59" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
      <!-- Steps: x<0 -> 0 (y=175); [0,1) -> 0.25 (y=145); [1,2) -> 0.75 (y=85); [2,inf) -> 1 (y=55) -->
      <line x1="40" y1="175" x2="115" y2="175" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="115" cy="175" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="115" cy="145" r="3.8" fill="var(--rwth-blue)" />
      <line x1="115" y1="145" x2="195" y2="145" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="195" cy="145" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="195" cy="85" r="3.8" fill="var(--rwth-blue)" />
      <line x1="195" y1="85" x2="265" y2="85" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <circle cx="265" cy="85" r="3.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2" />
      <circle cx="265" cy="55" r="3.8" fill="var(--rwth-blue)" />
      <line x1="265" y1="55" x2="315" y2="55" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <!-- Jump annotation -->
      <line x1="195" y1="141" x2="195" y2="89" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="3,2" />
      <text x="202" y="118" font-size="10.5" font-weight="800" fill="var(--accent-amber)">Sıçrama = P(X=x₁)</text>
      <text x="115" y="191" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">x₀</text>
      <text x="195" y="191" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">x₁</text>
      <text x="265" y="191" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">x₂</text>
      <text x="175" y="208" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Dolu nokta sağdan sürekliliği gösterir: Fₓ(x₁) üst seviyedir!</text>

      <!-- Divider -->
      <line x1="360" y1="15" x2="360" y2="205" stroke="var(--border)" stroke-dasharray="5,4" />

      <!-- Right: Continuous density f_X and shaded area P(a < X <= b) -->
      <text x="545" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-cyan)">Sürekli ZV: Dichte fₓ(x) &amp; Alan = Olasılık</text>
      <line x1="390" y1="175" x2="695" y2="175" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-ax)" />
      <line x1="540" y1="190" x2="540" y2="35" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-ax)" />
      <text x="690" y="192" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text)">x</text>
      <text x="550" y="44" font-size="11.5" font-weight="700" fill="var(--accent-cyan)">fₓ(x)</text>
      <!-- Shaded area between a=505 and b=590 under Gaussian -->
      <path d="M 505,175 L 505,82 C 518,62 529,54 540,54 C 551,54 562,62 575,82 L 590,113 L 590,175 Z" fill="var(--accent-cyan)" fill-opacity="0.28" />
      <!-- Bell curve -->
      <path d="M 405,174 C 435,172 460,164 480,136 C 498,108 518,54 540,54 C 562,54 582,108 600,136 C 620,164 645,172 675,174" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
      <line x1="505" y1="82" x2="505" y2="175" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="3,2" />
      <line x1="590" y1="113" x2="590" y2="175" stroke="var(--rwth-blue)" stroke-width="1.6" stroke-dasharray="3,2" />
      <text x="505" y="191" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">a</text>
      <text x="590" y="191" text-anchor="middle" font-size="11" font-weight="800" fill="var(--rwth-blue)">b</text>
      <text x="548" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="var(--text)">Fₓ(b) − Fₓ(a)</text>
      <text x="548" y="208" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">P(a &lt; X ≤ b) = ∫ₐᵇ fₓ(x) dx (ve tek noktada P(X=x)=0)</text>
    </svg>
    <div class="diagram-caption">Solda: Kesikli rassal değişkende basamaklı \(F_X(x)\) (sıçrama boyu = noktasal olasılık). Sağda: Mutlak sürekli rassal değişkende aralık olasılığı = yoğunluk eğrisi altındaki alan!</div>
  </div>

  <h3>5.2 Kesikli Rassal Değişkenler — Diskrete Zufallsvariablen (Skript S. 89–90)</h3>
  <div class="formula-card">
    <h4>Definition 9.20 &amp; Wahrscheinlichkeitsfunktion \(p_X(x)\)</h4>
    <p>Değer kümesi sonlu veya sayılabilir sonsuz olan (\(\{x_0, x_1, \dots\} \subset \mathbb{R}\)) rassal değişkenlere <strong>diskret</strong> (kesikli) denir. <span class="de-term" data-tr="Olasılık kütle fonksiyonu — her x_k değerine P(X = x_k) olasılığını, diğer noktalara 0 atayan fonksiyon.">Wahrscheinlichkeitsfunktion</span> \(p_X\) ve dağılım fonksiyonu \(F_X\) şöyle ilişkilidir:</p>
    \[ p_X(x) := \begin{cases} \mathbb{P}(X = x_k) & \text{eğer } x = x_k\; (k = 0, 1, \dots), \\ 0 & \text{aksi hâlde}, \end{cases} \qquad F_X(x) = \sum_{x_k \le x} p_X(x_k). \]
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Beispiel 9.21 — Binomial Dağılım (Binomialverteilung)</h4>
      <p>\(n \in \mathbb{N}\) ve \(p \in [0,1]\) parametreleriyle, \(n\) bağımsız Bernoulli deneyindeki başarı sayısı \(X\):</p>
      \[ b_{n,p}(x) := \begin{cases} \binom{n}{x} p^x (1 - p)^{n - x} & \text{eğer } x = 0, 1, \dots, n, \\ 0 & \text{aksi hâlde.} \end{cases} \]
    </div>
    <div class="formula-card">
      <h4>Beispiel 9.23 — Hipergeometrik Dağılım (Hypergeometrische Verteilung)</h4>
      <p>Toplam \(N\) toptan \(M \le N\) tanesi özellikli (ör. loto kazanan sayıları \(N=49, M=6\)); <strong>geri koymadan</strong> (Model iii) \(n \le N\) top çekildiğinde özellikli sayısı \(X\):</p>
      \[ h(x; N, M, n) := \begin{cases} \dfrac{\binom{M}{x}\binom{N-M}{n-x}}{\binom{N}{n}} & \text{eğer } x = 0, \dots, n, \\ 0 & \text{aksi hâlde.} \end{cases} \]
    </div>
  </div>

  <h4>Beispiel 9.22 — Poisson Dağılımı (\(P_\lambda\)) &amp; Tam 4 Satırlık Limit İspatı (Skript S. 89–90)</h4>
  <p>\(\lambda > 0\) parametreli <span class="de-term" data-tr="Poisson dağılımı — çok sayıda deneme ve çok küçük olasılık sınırında (n→∞, p→0, np=λ) ortaya çıkan nadir olaylar dağılımı.">Poisson-Verteilung</span>:</p>
  <div class="formula-card">
    \[ P_\lambda(x) := \begin{cases} \dfrac{\lambda^x}{x!}\, e^{-\lambda} & \text{eğer } x \in \mathbb{N}_0 = \{0, 1, 2, \dots\}, \\ 0 & \text{aksi hâlde.} \end{cases} \]
  </div>
  <p>Bu dağılım, <strong>nadir olaylar dağılımı</strong> (<span class="de-term" data-tr="Nadir olaylar dağılımı — çok büyük n ve çok küçük p durumunda Binomial dağılımın limiti olan Poisson dağılımı.">Verteilung der seltenen Ereignisse</span>) olarak anılır; çünkü \(n \to \infty\), \(p \to 0\) ve çarpım sabit \(n p = \lambda\) (yani \(p = \frac{\lambda}{n}\)) tutulduğunda Binomial dağılım \(S_n \sim b_{n,p}\) tam olarak Poisson dağılımına yakınsar! Skript'teki 4 satırlık limit ispatını her detayıyla açalım:</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Satır (1): Binomial Formülde p = λ/n Yerine Koy">
      <p>\(\binom{n}{k} = \frac{n!}{k!(n-k)!}\) açılımını ve \(p = \frac{\lambda}{n}\) eşitliğini \(k \in \mathbb{N}_0\) sabitken yazarız:</p>
      \[ \lim_{n \to \infty} \mathbb{P}(S_n = k) = \lim_{n \to \infty} \frac{n!}{k!\,(n - k)!} \left(\frac{\lambda}{n}\right)^k \left(1 - \frac{\lambda}{n}\right)^{n - k} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(np = \lambda\) koşulunu \(p = \lambda/n\) olarak yerine koyup ifadeyi yalnızca tek değişken olan \(n\)'ye bağlı hâle getirdik.</div>
    </div>
    <div class="step-item" data-step-title="Satır (2): Faktöriyelleri Sadeleştir ve n'den Bağımsız Çarpanı Ayır">
      <p>Önce faktöriyel kesrini açıkça sadeleştirelim: \(n! = n(n-1)(n-2)\cdots(n-k+1)\cdot (n-k)!\) olduğundan:</p>
      \[ \frac{n!}{(n - k)!} = \frac{n(n - 1)(n - 2)\cdots(n - k + 1)\cdot \cancel{(n - k)!}}{\cancel{(n - k)!}} = \underbrace{n(n - 1)(n - 2)\cdots(n - k + 1)}_{\text{tam } k \text{ adet çarpan}}. \]
      <p>Ayrıca üs kurallarıyla \(\left(\frac{\lambda}{n}\right)^k = \frac{\lambda^k}{n^k}\) ve \(\left(1 - \frac{\lambda}{n}\right)^{n-k} = \left(1 - \frac{\lambda}{n}\right)^n \cdot \left(1 - \frac{\lambda}{n}\right)^{-k}\) yazarak çarpanları gruplarız:</p>
      \[
        \begin{aligned}
          \lim_{n \to \infty} \mathbb{P}(S_n = k)
          &= \lim_{n \to \infty} \frac{n(n - 1)\cdots(n - k + 1)}{k!} \cdot \frac{\lambda^k}{n^k} \cdot \left(1 - \frac{\lambda}{n}\right)^n \left(1 - \frac{\lambda}{n}\right)^{-k} \\
          &= \lim_{n \to \infty} \left(\frac{\lambda^k}{k!}\right) \left(\frac{n(n - 1)(n - 2)\cdots(n - k + 1)}{n^k}\right) \left(1 - \frac{\lambda}{n}\right)^n \left(1 - \frac{\lambda}{n}\right)^{-k}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Paydadaki \(n^k\)'yı paydaki tam \(k\) adet çarpana birebir dağıtmak üzere yanına getirdik; \(n\)'ye bağlı olmayan \(\frac{\lambda^k}{k!}\) sabitini ayırdık.</div>
    </div>
    <div class="step-item" data-step-title="Satır (3): Her Üç Çarpanın Limitini Ayrı Ayrı İncele">
      <p>\(n^k = \underbrace{n \cdot n \cdots n}_{k \text{ kez}}\) ifadesini \(k\) çarpanın her birinin paydasına bölüştürelim, sonra her kesri \(\frac{n-j}{n} = 1 - \frac{j}{n}\) biçiminde açalım:</p>
      \[
        \begin{aligned}
          \frac{n(n - 1)(n - 2)\cdots(n - k + 1)}{n^k}
          &= \frac{n}{n} \cdot \frac{n - 1}{n} \cdot \frac{n - 2}{n} \cdots \frac{n - k + 1}{n} \\
          &= 1 \cdot \left(1 - \frac{1}{n}\right) \cdot \left(1 - \frac{2}{n}\right) \cdots \left(1 - \frac{k - 1}{n}\right) \\
          &\xrightarrow{n \to \infty} 1 \cdot (1 - 0) \cdot (1 - 0) \cdots (1 - 0) = 1.
        \end{aligned}
      \]
      <p>Şimdi diğer iki çarpanın limitlerini de ayrı ayrı kontrol edelim (\(k \in \mathbb{N}_0\) ve \(\lambda > 0\) sabit!):</p>
      \[
        \begin{aligned}
          \lim_{n \to \infty} \left(1 - \frac{\lambda}{n}\right)^n &= e^{-\lambda} && \text{(Euler limiti: } \lim_{n\to\infty}\bigl(1 + \tfrac{a}{n}\bigr)^n = e^a,\; a = -\lambda\text{)}, \\
          \lim_{n \to \infty} \left(1 - \frac{\lambda}{n}\right)^{-k} &= (1 - 0)^{-k} = 1^{-k} = 1 && \text{(}k\text{ sabit, } \tfrac{\lambda}{n} \to 0\text{)}.
        \end{aligned}
      \]
      <p>Üç çarpanın da sonlu limiti bulunduğundan, limitlerin çarpımı kuralıyla sabiti dışarı alıp her birinin limitini yan yana koyabiliriz:</p>
      \[ \lim_{n \to \infty} \mathbb{P}(S_n = k) = \frac{\lambda^k}{k!} \cdot \underbrace{\lim_{n \to \infty} \prod_{j=0}^{k-1}\left(1 - \frac{j}{n}\right)}_{=\, 1} \cdot \underbrace{\lim_{n \to \infty}\left(1 - \frac{\lambda}{n}\right)^n}_{=\, e^{-\lambda}} \cdot \underbrace{\lim_{n \to \infty}\left(1 - \frac{\lambda}{n}\right)^{-k}}_{=\, 1}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üç çarpanın her birinin ayrı ayrı sonlu limite (\(1\), \(e^{-\lambda}\), \(1\)) gittiğini tek tek kanıtlayarak limit–çarpım kuralını eksiksiz uyguladık!</div>
    </div>
    <div class="step-item" data-step-title="Satır (4): Sonuç — Poisson Olasılığı">
      <p>Üç limit değerini (\(1 \cdot e^{-\lambda} \cdot 1\)) birleştirdiğimizde:</p>
      \[ = \frac{\lambda^k}{k!} \cdot 1 \cdot e^{-\lambda} \cdot 1 = \frac{\lambda^k e^{-\lambda}}{k!}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Çok büyük \(n\) ve çok küçük \(p\) değerlerinde zorlu \(\binom{n}{k}\) faktöriyelleri yerine çok daha sade \(\frac{\lambda^k e^{-\lambda}}{k!}\) Poisson formülünün neden mükemmel bir yaklaşım verdiğini ispatladık!</div>
    </div>
  </div>

  <h3>5.3 Mutlak Sürekli Rassal Değişkenler &amp; Dağılım \(\mathbb{P}_X\) (Skript S. 91–92)</h3>
  <p>Sürekli değer alan bir \(X\) için önce aralık olasılığına bakalım: \(-\infty \le a < b \le \infty\) için \(A = \{X \le a\}\) ve \(B = \{X \le b\}\) tanımlarsak \(A \subset B\) olduğundan \(B \setminus A = \{a < X \le b\}\) ve \(\mathbb{P}(B \setminus A) = \mathbb{P}(B) - \mathbb{P}(A)\), yani:</p>
  \[ F_X(b) - F_X(a) = \mathbb{P}\bigl(\{\omega \in \Omega : a < X(\omega) \le b\}\bigr). \]
  <p>Bu ifade, Analizin 2. Temel Teoremi'ni (\(F(b)-F(a) = \int_a^b f(y)\,dy\)) doğrudan akla getirir ve şu tanımı doğurur:</p>

  <div class="formula-card">
    <h4>Definition 9.24 (Absolut-stetige ZV &amp; Dichte \(f_X\)) &amp; Bemerkung 9.25</h4>
    <p>Bir \(X\) rassal değişkeni, her \(x \in \mathbb{R}\) için aşağıdaki koşulu sağlayan negatif olmayan ve integrallenebilir bir \(f_X: \mathbb{R} \to [0, \infty)\) fonksiyonu varsa <span class="de-term" data-tr="Mutlak sürekli — dağılım fonksiyonu F_X'in bir yoğunluk fonksiyonunun integrali olarak yazılabildiği rassal değişken.">absolut-stetig</span> adını alır ve \(f_X\)'e \(X\)'in <strong>Dichte</strong>'si (yoğunluğu) denir:</p>
    \[ F_X(x) = \int_{-\infty}^x f_X(y)\,dy \qquad (\forall x \in \mathbb{R}). \]
    <p><strong>Bemerkung 9.25 (Çok Önemli Uyarılar!):</strong></p>
    <ul>
      <li>"Absolut-stetig" kavramı \(X\)'in değil, <strong>dağılım fonksiyonu \(F_X\)'in</strong> süreklilik özelliğidir! Örneğin sabit rassal değişken \(X \equiv c\) absolut-stetig <strong>DEĞİLDİR</strong> (çünkü \(F_X(x)\) \(x=c\)'de \(0\)'dan \(1\)'e sıçrar; en fazla tekil bir Dirac yoğunluğu \(f_X = \delta_c\) yazılabilir).</li>
      <li>Mutlak sürekli her \(X\) için tek bir noktanın olasılığı daima <strong>sıfırdır</strong>: \(\mathbb{P}(X = x) = 0\; (\forall x \in \mathbb{R})\).</li>
      <li>\(f_X\)'in sürekli olduğu her \(x\) noktasında \(F_X\) türevlenebilir ve \(F_X'(x) = f_X(x)\) sağlanır!</li>
    </ul>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Beispiel 9.26 — Tekdüze Dağılım (Gleichverteilung auf \([a,b]\))</h4>
      \[ f_X(x) = \begin{cases} (b - a)^{-1} & \text{eğer } x \in [a, b], \\ 0 & \text{aksi hâlde.} \end{cases} \]
      <p><em>Kontrol:</em> Dikdörtgenin tabanı \(b-a\), yüksekliği \(\frac{1}{b-a} \implies\) alan \(= 1\).</p>
    </div>
    <div class="formula-card">
      <h4>Beispiel 9.27 — Normal Dağılım \(\mathcal{N}(\mu, \sigma^2)\)</h4>
      <p>\(\mu \in \mathbb{R}\), \(\sigma > 0\) için \(X \sim \mathcal{N}(\mu, \sigma^2)\) yazılır:</p>
      \[ f_X(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}. \]
      <p>Özel durum \(\mu = 0, \sigma = 1\): <strong>Standard-Normalverteilung</strong> \(\mathcal{N}(0,1)\).</p>
    </div>
  </div>

  <div class="formula-card">
    <h4>Bir Rassal Değişkenin Dağılımı — Verteilung \(\mathbb{P}_X\) (Skript S. 92)</h4>
    <p>Çoğu uygulamada alttaki soyut \((\Omega, \mathcal{E}, \mathbb{P})\) uzayını unutur ve doğrudan \(X\)'in \(\mathbb{R}\) üzerindeki <span class="de-term" data-tr="Dağılım (olasılık yasası) — Borel kümeleri A ⊂ R için P_X(A) = P(X ∈ A) ile tanımlanan R üzerindeki olasılık ölçüsü.">Verteilung</span>'u (dağılım ölçüsü) \(\mathbb{P}_X\) ile çalışırız:</p>
    \[ \mathbb{P}_X(A) := \mathbb{P}(X \in A) = \mathbb{P}\bigl(\{\omega \in \Omega : X(\omega) \in A\}\bigr) \qquad (A \in \mathcal{B}). \]
    <ul>
      <li>Genel yarı-açık aralık: \(\mathbb{P}_X\bigl((a, b]\bigr) = F_X(b) - F_X(a)\).</li>
      <li>Mutlak sürekli hâl: \(\mathbb{P}_X\bigl((a, b]\bigr) = \int_a^b f_X(x)\,dx\) — ve \(\mathbb{P}(X=a)=\mathbb{P}(X=b)=0\) olduğu için <strong>\((a,b)\), \([a,b]\), \((a,b]\), \([a,b)\) hepsi aynı olasılığı verir!</strong></li>
      <li>Kesikli hâl: \(\mathbb{P}_X(A) = \sum_{x_k \in A} p_k\) (\(p_k := p_X(x_k)\)) — burada <strong>uç noktaların dâhil olup olmaması sonucu değiştirir!</strong></li>
    </ul>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: Kesikli ZV'de \(<\) ile \(\le\) Farkı vs. Sürekli ZV'de \(f_X(x) > 1\)!</div>
    <ul>
      <li>Kesikli dağılımda \(\mathbb{P}(a \le X \le b) = F_X(b) - F_X(a^-)\) iken, \(\mathbb{P}(a < X \le b) = F_X(b) - F_X(a)\)'dır! Uç noktayı (\(\mathbb{P}(X=a)\)) eklemeyi veya çıkarmayı sakın unutma!</li>
      <li>Sürekli yoğunluk \(f_X(x)\) bir <em>olasılık değildir</em>, <strong>olasılık yoğunluğudur</strong>! Örneğin \([0, 0{,}2]\) aralığındaki Gleichverteilung'da \(f_X(x) = \frac{1}{0{,}2} = 5 > 1\) tamamen geçerlidir; yeter ki \(f_X(x) \ge 0\) ve \(\int_{-\infty}^\infty f_X(x)\,dx = 1\) sağlansın!</li>
    </ul>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Sembol</th><th>Orijinal Adı (Almanca)</th><th>Türkçe Anlamı</th><th>Temel İlişki</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbb{P}(A \mid B)\)</td><td>Bedingte Wahrscheinlichkeit</td><td>\(B\) verildiğinde \(A\)'nın olasılığı</td><td>\(\mathbb{P}(A \cap B) / \mathbb{P}(B)\)</td></tr>
        <tr><td>\(F_X(x)\)</td><td>Verteilungsfunktion</td><td>Kümülatif dağılım fonksiyonu</td><td>\(\mathbb{P}(X \le x) \in [0,1]\)</td></tr>
        <tr><td>\(p_X(x)\)</td><td>Wahrscheinlichkeitsfunktion</td><td>Kesikli olasılık kütle fonksiyonu</td><td>\(\mathbb{P}(X = x)\), \(\sum_k p_X(x_k) = 1\)</td></tr>
        <tr><td>\(f_X(x)\)</td><td>Wahrscheinlichkeitsdichte</td><td>Sürekli olasılık yoğunluğu</td><td>\(F_X'(x) = f_X(x)\), \(\int_{\mathbb{R}} f_X = 1\)</td></tr>
        <tr><td>\(b_{n,p},\; P_\lambda,\; h,\; \mathcal{N}\)</td><td>Binomial-, Poisson-, Hypergeom.-, Normalvert.</td><td>4 temel standart dağılım</td><td>Özel durum: \(n\to\infty, np=\lambda \implies b_{n,p} \to P_\lambda\)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== LAB 7 MOUNT ==================== -->
<div class="card" id="k9-lab7">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Laboratuvar 7 — 4 Urnenmodell &amp; Binomial–Poisson–Normal Karşılaştırması</div>
    </div>
    <span class="slide-badge">Canlı SVG Simülasyonu</span>
  </div>
  <p><strong>Sekme A:</strong> \(n\) ve \(k\) değerlerini kaydırarak 4 vazo modelinin tam kombinatorik sayılarını anlık kıyasla. <strong>Sekme B:</strong> \(n\)'yi büyütüp \(p\)'yi küçülttükçe Binomial çubuklarının Poisson noktalarına (\(\lambda = np\)) ve Normal çan eğrisine nasıl oturduğunu gözünle gör!</p>
  <div id="lab-hm3-urn-dist" class="lab-mount"></div>
</div>

<!-- ==================== SORU TİPLERİ & 1'E 1 PRATİKLER ==================== -->
<div class="rezept-box" id="k9-st1">
  <div class="rezept-title">Soru Tipi 1 (Kombinatorik, 4 Urnenmodell &amp; Hypergeometrische Verteilung) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> "Bir kutudan/üretim partisinden \(k\) adet seçiliyor; en az / tam \(m\) tanesinin bozuk/kırmızı olma olasılığı nedir?" veya "kaç farklı dağılım/türev/kombinasyon vardır?" tarzı sorulardır.</p>
  <ol>
    <li><strong>İki Karar Sorusunu Sor:</strong> Sıra önemli mi? Geri koyma var mı? Tablodan Model (i), (ii), (iii) veya (iv)'ü seç.</li>
    <li><strong>"En az bir" Gördüğünde Karşıt Olayı Düşün:</strong> \(\mathbb{P}(\text{en az } 1) = 1 - \mathbb{P}(\text{hiçbiri})\) çoğu zaman 5 terimli toplamı tek bir kesre indirir!</li>
    <li><strong>İki Grup + Geri Koymasız Seçim = Hypergeometrisch:</strong> \(N\) nesneden \(M\) tanesi hedef özellikte, \(N-M\) tanesi değil; \(n\) seçimde tam \(k\) hedef gelme olasılığı doğrudan \(h(k; N, M, n) = \frac{\binom{M}{k}\binom{N-M}{n-k}}{\binom{N}{n}}\).</li>
    <li><strong>Geri Koymalı Seçim = Binomial:</strong> Çekişler bağımsız ve sabit \(p = M/N\) oranlıysa \(\binom{n}{k} p^k (1-p)^{n-k}\) kullan!</li>
  </ol>
</div>

<div class="practice-card" id="k9-p1">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 1 (ST 1) — Mikroçip Kalite Kontrolü: Geri Koymasız vs. Geri Koymalı</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Bir RWTH laboratuvar kutusunda \(N = 10\) mikroçip vardır; bunlardan \(M = 3\) tanesi arızalı, \(7\) tanesi sağlamdır. Rastgele \(n = 3\) mikroçip seçiliyor.</p>
  <ol>
    <li>Çipler <strong>geri koymadan</strong> (ohne Zurücklegen) seçilirse, tam \(k = 2\) tanesinin arızalı olma olasılığını ve <strong>en az \(1\)</strong> tanesinin arızalı olma olasılığını kesir olarak hesaplayınız.</li>
    <li>Çipler test edilip <strong>geri konarak</strong> (mit Zurücklegen) seçilseydi, tam \(k = 2\) arızalı çıkma olasılığı ne olurdu?</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>1. şıkta geri koyma yok ve sıra önemsiz \(\implies\) Urnenmodell (iii) ve Hipergeometrik dağılım (\(N=10, M=3, n=3\)). "En az 1 arızalı" için karşıt olay "0 arızalı (hepsi sağlam)" kullan!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>1. şık: \(\mathbb{P}(X=k) = \frac{\binom{3}{k}\binom{7}{3-k}}{\binom{10}{3}}\). 2. şıkta geri koyma olduğundan her çekiş bağımsız Bernoulli (\(p = \frac{3}{10}\)), yani Binomial dağılım \(b_{3,\,0{,}3}(2) = \binom{3}{2}(0{,}3)^2(0{,}7)^1\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\binom{10}{3} = 120\), \(\binom{3}{2}\binom{7}{1} = 21\) ve \(\binom{7}{3} = 35\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Geri Koymasız Seçim (Hypergeometrische Verteilung, \(N=10, M=3, n=3\)):</strong></p>
      <p>Önce tüm 3'lü seçimlerin sayısını hesaplayalım:</p>
      \[ \binom{10}{3} = \frac{10!}{3!\cdot 7!} = \frac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \frac{720}{6} = 120. \]
      <p>Tam \(k = 2\) arızalı demek, \(3\) arızalıdan \(2\) tane ve \(7\) sağlamdan \(3 - 2 = 1\) tane seçmek demektir:</p>
      \[
        \begin{aligned}
          \binom{3}{2} &= \frac{3!}{2!\,1!} = 3, \qquad \binom{7}{1} = \frac{7!}{1!\,6!} = 7, \\
          \mathbb{P}(X = 2) &= \frac{\binom{3}{2}\binom{7}{1}}{\binom{10}{3}} = \frac{3 \cdot 7}{120} = \frac{21}{120} = \frac{21 \div 3}{120 \div 3} = \frac{7}{40} = 0{,}175.
        \end{aligned}
      \]
      <p><strong>En az 1 arızalı (\(X \ge 1\)):</strong> Karşıt olay \(\{X = 0\}\) (tüm 3 çip de \(7\) sağlam çipten seçilir):</p>
      \[
        \begin{aligned}
          \binom{7}{3} &= \frac{7 \cdot 6 \cdot 5}{3 \cdot 2 \cdot 1} = \frac{210}{6} = 35, \\
          \mathbb{P}(X = 0) &= \frac{\binom{3}{0}\binom{7}{3}}{\binom{10}{3}} = \frac{1 \cdot 35}{120} = \frac{35 \div 5}{120 \div 5} = \frac{7}{24}, \\
          \mathbb{P}(X \ge 1) &= 1 - \mathbb{P}(X = 0) = 1 - \frac{7}{24} = \frac{24 - 7}{24} = \boxed{\frac{17}{24} \approx 0{,}7083.}
        \end{aligned}
      \]
      <p><strong>2. Geri Koymalı Seçim (Binomialverteilung, \(n=3, p=\frac{3}{10}, 1-p=\frac{7}{10}\)):</strong></p>
      \[
        \begin{aligned}
          \mathbb{P}(Y = 2) &= \binom{3}{2}\left(\frac{3}{10}\right)^2\left(\frac{7}{10}\right)^{3-2} = 3 \cdot \frac{3^2}{10^2} \cdot \frac{7}{10} \\
          &= 3 \cdot \frac{9}{100} \cdot \frac{7}{10} = \frac{3 \cdot 9 \cdot 7}{100 \cdot 10} = \frac{189}{1000} = 0{,}189.
        \end{aligned}
      \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung (Mantık Kontrolü)</div>
        <p>Geri koymadan çekerken ilk arızalıyı bulduktan sonra kutudaki arızalı oranı \(\frac{3}{10}\)'dan \(\frac{2}{9}\)'a düşer! Bu yüzden iki arızalı yakalama şansı geri koymasız durumda (\(0{,}175\)), geri koymalı duruma (\(0{,}189\)) göre biraz daha küçüktür — fiziksel sezgiyle birebir tutarlı!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k9-st2">
  <div class="rezept-title">Soru Tipi 2 (Toplam Olasılık Yasası &amp; Bayes Teoremi) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> İki aşamalı bir senaryo verilir (ör. farklı fabrikalar/torbalar/hastalık durumu \(\to\) test/kusur sonucu) ve <em>"Test pozitif çıktığına göre, arızanın 2. hattan gelmiş olma olasılığı nedir?"</em> gibi <strong>ters yönlü koşullu olasılık</strong> sorulur.</p>
  <ol>
    <li><strong>Bölünümü (\(A_1, \dots, A_m\)) ve Gözlenen Olayı (\(B\)) Adlandır:</strong> Öncül (a-priori) olasılıkları \(\mathbb{P}(A_i)\) (toplamları \(1\) olmalı!) ve ileri koşullu olasılıkları \(\mathbb{P}(B \mid A_i)\) tablo yap.</li>
    <li><strong>Önce Paydayı (GTW, Satz 9.14: Toplam Olasılık Yasası \(\mathbb{P}(B) = \sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)\) ve Bayes Formülü \(\mathbb{P}(A_k\mid B) = \frac{\mathbb{P}(B\mid A_k)\mathbb{P}(A_k)}{\sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)}\)) Hesapla:</strong> \(\mathbb{P}(B) = \sum_{i=1}^m \mathbb{P}(B \mid A_i)\,\mathbb{P}(A_i)\).</li>
    <li><strong>Bayes ile Ters Çevir:</strong> İstenen \(A_k\) terimini (bu değer paydadaki \(k\)-ıncı toplananın kendisidir!) tüm toplama böl: \(\mathbb{P}(A_k \mid B) = \frac{\mathbb{P}(B \mid A_k)\mathbb{P}(A_k)}{\mathbb{P}(B)}\).</li>
  </ol>
</div>

<div class="practice-card" id="k9-p2">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 2 (ST 2) — Üç Üretim Hattında Sensör Hatası &amp; Bayes</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Bir fabrikada sensörlerin \(\%50\)'si \(M_1\), \(\%30\)'u \(M_2\) ve \(\%20\)'si \(M_3\) makinesinde üretilmektedir. Bu makinelerin hatalı sensör (\(D\)) üretme oranları sırasıyla \(\%2\), \(\%5\) ve \(\%10\)'dur.</p>
  <ol>
    <li>Rastgele seçilen bir sensörün hatalı olma olasılığı \(\mathbb{P}(D)\) nedir?</li>
    <li>Seçilen sensörün <strong>hatalı olduğu tespit edildiğine göre</strong>, bu sensörün \(M_3\) makinesinden çıkmış olma olasılığı \(\mathbb{P}(M_3 \mid D)\) nedir?</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Verilenleri notasyona dök: \(\mathbb{P}(M_1) = 0{,}5\), \(\mathbb{P}(M_2) = 0{,}3\), \(\mathbb{P}(M_3) = 0{,}2\) (toplam \(1\)) ve \(\mathbb{P}(D \mid M_1) = 0{,}02\), \(\mathbb{P}(D \mid M_2) = 0{,}05\), \(\mathbb{P}(D \mid M_3) = 0{,}10\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>1. şıkta Satz 9.14 (GTW): \(\mathbb{P}(D) = \sum_{i=1}^3 \mathbb{P}(D \mid M_i)\mathbb{P}(M_i)\). 2. şıkta Bayes: \(\mathbb{P}(M_3 \mid D) = \frac{\mathbb{P}(D \mid M_3)\mathbb{P}(M_3)}{\mathbb{P}(D)}\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: Üç çarpım sırasıyla \(0{,}010\), \(0{,}015\) ve \(0{,}020\)'dir; toplam \(\mathbb{P}(D) = 0{,}045 = \frac{9}{200}\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Toplam Olasılık Yasası (Satz 9.14: Toplam Olasılık Yasası \(\mathbb{P}(B) = \sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)\) ve Bayes Formülü \(\mathbb{P}(A_k\mid B) = \frac{\mathbb{P}(B\mid A_k)\mathbb{P}(A_k)}{\sum_i \mathbb{P}(B\mid A_i)\mathbb{P}(A_i)}\)):</strong> \(M_1, M_2, M_3\) ikişer ayrık ve birleşimleri \(\Omega\)'dır:</p>
      \[
        \begin{aligned}
          \mathbb{P}(D) &= \mathbb{P}(D \mid M_1)\mathbb{P}(M_1) + \mathbb{P}(D \mid M_2)\mathbb{P}(M_2) + \mathbb{P}(D \mid M_3)\mathbb{P}(M_3) \\
          &= 0{,}02 \cdot 0{,}50 + 0{,}05 \cdot 0{,}30 + 0{,}10 \cdot 0{,}20 \\
          &= 0{,}010 + 0{,}015 + 0{,}020 = 0{,}045 = \frac{9}{200} = 4{,}5\%.
        \end{aligned}
      \]
      <p><strong>2. Bayes Formülü:</strong> Hatalı sensörün \(M_3\)'ten gelme olasılığı (ondalıklardan kurtulmak için pay ve paydayı \(1000\) ile genişletip \(5\)'e bölelim):</p>
      \[
        \begin{aligned}
          \mathbb{P}(M_3 \mid D) &= \frac{\mathbb{P}(D \mid M_3)\,\mathbb{P}(M_3)}{\mathbb{P}(D)} = \frac{0{,}020}{0{,}045} \\
          &= \frac{0{,}020 \cdot 1000}{0{,}045 \cdot 1000} = \frac{20}{45} = \frac{20 \div 5}{45 \div 5} = \boxed{\frac{4}{9} \approx 44{,}4\%.}
        \end{aligned}
      \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung</div>
        <p>\(M_3\) toplam üretimin yalnızca \(\%20\)'sini yapsa da hata oranı (\(\%10\)) diğerlerinden çok yüksek olduğu için, hatalı ürünlerin neredeyse yarısı (\(\%44{,}4\)) \(M_3\)'ten kaynaklanır! Ayrıca diğer iki makinenin payları \(\frac{10}{45} = \frac{2}{9}\) ve \(\frac{15}{45} = \frac{3}{9}\) olup \(\frac{2}{9} + \frac{3}{9} + \frac{4}{9} = 1\) tam sağlanır!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k9-st3">
  <div class="rezept-title">Soru Tipi 3 (Sürekli Yoğunluk \(f_X\), Normalizasyon \(c\), \(F_X\) &amp; Poisson Yaklaşımı) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Bilinmeyen bir \(c\) sabiti içeren parçalı yoğunluk \(f_X(x)\) verilip \(c\)'yi bulman, \(F_X(x)\)'i çıkarman ve \(\mathbb{P}(a < X \le b)\) hesaplaman istenir; ya da büyük \(n\), küçük \(p\) ile Poisson yaklaşımı sorulur.</p>
  <ol>
    <li><strong>Normalizasyon Denklemi:</strong> \(\int_{-\infty}^\infty f_X(x)\,dx = 1\) integralini yalnızca \(f_X(x) > 0\) olduğu destek aralığında kur ve \(c\)'yi çöz (ayrıca \(f_X(x) \ge 0\) kontrol et!).</li>
    <li><strong>\(F_X(x)\)'i Bölgelere Ayırarak Kur:</strong> Desteğin solunda \(F_X(x) = 0\), destek içinde \(F_X(x) = \int_{a}^x f_X(y)\,dy\) (kukla değişken \(y\) kullan!), desteğin sağında \(F_X(x) = 1\).</li>
    <li><strong>Süreklilik Kontrolü:</strong> Uç noktalarda \(F_X(a) = 0\), \(F_X(b) = 1\) ve içeride \(F_X'(x) = f_X(x)\) doğrula!</li>
  </ol>
</div>

<div class="practice-card" id="k9-p3">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 3 (ST 3) — Parçalı Yoğunluk Sabiti \(c\), \(F_X(x)\) ve Aralık Olasılığı</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Bir mutlak sürekli rassal değişken \(X\)'in yoğunluk fonksiyonu şu biçimdedir:</p>
  \[ f_X(x) = \begin{cases} c\,(2x - x^2) & \text{eğer } x \in [0, 2], \\ 0 & \text{aksi hâlde.} \end{cases} \]
  <ol>
    <li>\(f_X\)'in geçerli bir olasılık yoğunluğu olması için \(c \in \mathbb{R}\) sabitini bulunuz.</li>
    <li>Tüm \(x \in \mathbb{R}\) için dağılım fonksiyonu \(F_X(x)\)'i parçalı biçimde elde ediniz.</li>
    <li>\(\mathbb{P}\left(\frac{1}{2} \le X < 1\right)\) olasılığını hesaplayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\([0,2]\) aralığında \(2x - x^2 = x(2-x) \ge 0\)'dır. Dolayısıyla \(c > 0\) seçildiği sürece \(f_X \ge 0\) sağlanır. \(\int_0^2 c(2x - x^2)\,dx = 1\) denklemini çöz.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(x \in [0, 2]\) için \(F_X(x) = \int_0^x c(2y - y^2)\,dy = c\left[y^2 - \frac{y^3}{3}\right]_0^x\). Sürekli ZV'de uç noktalar fark etmediğinden \(\mathbb{P}(\frac{1}{2} \le X < 1) = F_X(1) - F_X(\frac{1}{2})\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\int_0^2 (2x - x^2)\,dx = \frac{4}{3} \implies c = \frac{3}{4}\) ve \(F_X(1) = \frac{1}{2}\) (parabol \(x=1\)'e göre simetrik olduğu için!) çıkmalıdır.</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Normalizasyon sabiti \(c\):</strong></p>
      \[
        \begin{aligned}
          1 &= \int_{-\infty}^{\infty} f_X(x)\,dx = \int_0^2 c\,(2x - x^2)\,dx = c \int_0^2 (2x - x^2)\,dx \\
          &= c \left[2\cdot\frac{x^2}{2} - \frac{x^3}{3}\right]_0^2 = c \left[x^2 - \frac{x^3}{3}\right]_0^2 \\
          &= c \left[\left(2^2 - \frac{2^3}{3}\right) - \left(0^2 - \frac{0^3}{3}\right)\right] = c\left(4 - \frac{8}{3}\right) \\
          &= c \left(\frac{12}{3} - \frac{8}{3}\right) = \frac{4}{3}c \implies \boxed{c = \frac{3}{4}.}
        \end{aligned}
      \]
      <p>\(c = \frac{3}{4} > 0\) ve \([0,2]\)'de \(2x - x^2 = x(2-x) \ge 0\) olduğu için \(f_X(x) \ge 0\) her yerde sağlanır.</p>
      <p><strong>2. Dağılım Fonksiyonu \(F_X(x)\):</strong></p>
      <ul>
        <li>\(x < 0\) için: \(F_X(x) = \int_{-\infty}^x 0\,dy = 0\).</li>
        <li>\(0 \le x \le 2\) için (kukla değişken \(y\) ile \(0\)'dan \(x\)'e integre ederiz):
          \[
            \begin{aligned}
              F_X(x) &= \int_{-\infty}^0 0\,dy + \int_0^x \frac{3}{4}(2y - y^2)\,dy = \frac{3}{4}\left[y^2 - \frac{y^3}{3}\right]_0^x \\
              &= \frac{3}{4}\left(x^2 - \frac{x^3}{3}\right) = \frac{3}{4}x^2 - \frac{3}{12}x^3 = \frac{3}{4}x^2 - \frac{1}{4}x^3.
            \end{aligned}
          \]
        </li>
        <li>\(x > 2\) için: \(F_X(x) = \int_0^2 f_X(y)\,dy + \int_2^x 0\,dy = 1 + 0 = 1\).</li>
      </ul>
      \[ F_X(x) = \begin{cases} 0 & \text{eğer } x < 0, \\ \dfrac{3}{4}x^2 - \dfrac{1}{4}x^3 & \text{eğer } 0 \le x \le 2, \\ 1 & \text{eğer } x > 2. \end{cases} \]
      <p><strong>3. Aralık Olasılığı \(\mathbb{P}(\frac{1}{2} \le X < 1)\):</strong> \(X\) mutlak sürekli olduğundan tek noktaların olasılığı sıfırdır (\(\mathbb{P}(X=\frac{1}{2}) = \mathbb{P}(X=1) = 0\)); yani doğrudan \(F_X(1) - F_X(\frac{1}{2})\) hesaplanır:</p>
      \[
        \begin{aligned}
          F_X(1) &= \frac{3}{4}(1)^2 - \frac{1}{4}(1)^3 = \frac{3}{4} - \frac{1}{4} = \frac{2}{4} = \frac{1}{2} = \frac{16}{32}, \\
          F_X\!\left(\frac{1}{2}\right) &= \frac{3}{4}\left(\frac{1}{2}\right)^2 - \frac{1}{4}\left(\frac{1}{2}\right)^3 = \frac{3}{4}\cdot\frac{1}{4} - \frac{1}{4}\cdot\frac{1}{8} = \frac{3}{16} - \frac{1}{32} = \frac{6}{32} - \frac{1}{32} = \frac{5}{32}, \\
          \mathbb{P}\!\left(\frac{1}{2} \le X < 1\right) &= F_X(1) - F_X\!\left(\frac{1}{2}\right) = \frac{16}{32} - \frac{5}{32} = \boxed{\frac{11}{32} = 0{,}34375.}
        \end{aligned}
      \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung</div>
        <p>Sınır kontrolü: \(F_X(0) = 0\), \(F_X(2) = \frac{3}{4}(4) - \frac{1}{4}(8) = 3 - 2 = 1\), türev kontrolü \(F_X'(x) = \frac{3}{2}x - \frac{3}{4}x^2 = \frac{3}{4}(2x - x^2) = f_X(x)\)! Parabol \(x=1\)'de tepe yaptığı için \([\frac{1}{2}, 1]\) aralığı sol yarının (\([0,1]\), olasılık \(\frac{1}{2}\)) çoğunluğunu (\(\frac{11}{32} \approx 0{,}344\)) taşır — tamamen tutarlı!</p>
      </div>
    </div>
  </details>
</div>

<!-- ==================== MINI QUIZZES (KAP 9.1-9.3) ==================== -->
<div class="card" id="k9-mq-1">
  <div class="card-header">
    <div>
      <div class="card-title">Anlama Kontrolü — Mini Quiz (Kap. 9.1–9.3)</div>
    </div>
    <span class="slide-badge">3 Hızlı Kavrama Sorusu</span>
  </div>

  <div class="mini-quiz" data-ans="2">
    <div class="mq-q">1. Üç değişkenli \(f(x, y, z)\) fonksiyonunun \(4\)-kez sürekli türevlenebilir olduğu biliniyor. Schwarz teoremi gereği sırası önemsiz olan kaç farklı \(4\). mertebeden kısmi türev vardır? (Bsp. 9.7: Kısmi Türev Sayısı)</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(3^4 = 81\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\binom{4}{3} = 4\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\binom{3 + 4 - 1}{4} = \binom{6}{4} = 15\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\binom{3 + 4}{4} = 35\)</button>
    <div class="mq-fb" data-fb-correct="✓ Mükemmel! Sıra önemsiz + tekrar (geri koyma) var ⇒ Urnenmodell (iv): C(n+k−1, k) = C(3+4−1, 4) = C(6, 4) = 15!" data-fb-wrong="✗ Dikkat! Türevde sıra önemsiz (Schwarz) ama aynı değişkene tekrar türev alınabilir ⇒ Urnenmodell (iv): C(n+k−1, k). Burada n = 3 değişken, k = 4 türev olduğundan C(6, 4) = 15 olur (n+k tuzağına düşme!)."></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q">2. Bir olasılık uzayında \(\mathbb{P}(A) > 0\) ve \(\mathbb{P}(B) > 0\) olan iki olay ikişer ayrıktır (\(A \cap B = \emptyset\)). Bu iki olay hakkında hangisi kesinlikle doğrudur?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Stokastik bağımsızdırlar, çünkü ortak elemanları yoktur.</button>
    <button type="button" class="mq-opt" data-idx="1">B) Stokastik bağımsız DEĞİLDİRLER, çünkü \(\mathbb{P}(A \cap B) = 0 \neq \mathbb{P}(A)\mathbb{P}(B) > 0\).</button>
    <button type="button" class="mq-opt" data-idx="2">C) Yalnızca \(\mathbb{P}(A) + \mathbb{P}(B) = 1\) ise bağımsızdırlar.</button>
    <button type="button" class="mq-opt" data-idx="3">D) Koşullu olasılık \(\mathbb{P}(A \mid B) = \mathbb{P}(A)\) olur.</button>
    <div class="mq-fb" data-fb-correct="✓ Harika! Ayrık olaylar (pozitif olasılıklı) asla bağımsız olamaz; biri gerçekleşirse diğerinin olasılığı sıfıra düşer!" data-fb-wrong="✗ En sık düşülen sınav tuzağı! Ayrık (disjunkt) olmak P(A∩B)=0 demektir; oysa P(A)P(B) >0 olduğundan P(A∩B) ≠ P(A)P(B), yani kesinlikle bağımlıdırlar!"></div>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q">3. Mutlak sürekli (absolut-stetig) bir rassal değişken \(X\) için aşağıdaki ifadelerden hangisi <strong>YANLIŞTIR</strong>?</div>
    <button type="button" class="mq-opt" data-idx="0">A) Her \(x \in \mathbb{R}\) için \(\mathbb{P}(X = x) = 0\).</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\mathbb{P}(a < X \le b) = \mathbb{P}(a \le X < b) = \int_a^b f_X(x)\,dx\).</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(f_X\)'in sürekli olduğu her noktada \(F_X'(x) = f_X(x)\).</button>
    <button type="button" class="mq-opt" data-idx="3">D) Yoğunluk fonksiyonu her \(x \in \mathbb{R}\) için \(0 \le f_X(x) \le 1\) koşulunu sağlamak zorundadır.</button>
    <div class="mq-fb" data-fb-correct="✓ Tam isabet! f_X(x) bir olasılık değil, yoğunluktur; örneğin [0, 1/4] üzerindeki Gleichverteilung'da f_X(x) = 4 >1 olur — yeter ki toplam integral 1 ve f_X ≥ 0 olsun!" data-fb-wrong="✗ D şıkkı yanlıştır! Yoğunluk f_X(x), 1'den büyük değerler alabilir (ör. [0, 0,5] üzerindeki tekdüze dağılımda f_X(x) = 2); olasılık olan şey eğri altındaki alandır (∫ f_X dx = 1)."></div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-k9-grund" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   HÖMA 3 — KAPITEL 9.4–9.5 (ALTE NUMMERIERUNG: 8.4–8.5)
   ERWARTUNGSWERT, VARIANZ, TSCHEBYSCHEW, UNABHÄNGIGKEIT & 2D NORMALVERTEILUNG
   Skript Prof. Dr. Christof Melcher (WS 2026/27), S. 92–100 (PDF S. 94–102)
   ============================================================================ */
window.SECTIONS['sec-hm3-k9-momente'] = String.raw`
<div class="section-hero">
  <div class="tag-row">
    <span class="hero-tag">Kap. 9.4–9.5 (Eski: 8.4–8.5)</span>
    <span class="hero-tag">Skript S. 92–100 (PDF s. 94–102)</span>
    <span class="hero-tag">Erwartungswert • Varianz • Tschebyschew</span>
    <span class="hero-tag">Kovarianz • Randdichten • 2D Normal</span>
    <span class="hero-tag">Lab 8: Tschebyschew &amp; 2D Normal</span>
  </div>
  <h1>Kap. 9.4–9.5 — Beklenen Değer, Varyans, Çebişev &amp; ZV Bağımsızlığı</h1>
  <p><strong>Numaralandırma Notu (WS 2026/27):</strong> Güncel ders notundaki <strong>Kap. 9.4–9.5</strong> bölümü, eski föy ve Altklausur arşivlerindeki <strong>Kap. 8.4–8.5</strong> bölümüne birebir karşılık gelir (tüm Kap. 9.1–9.5 = eski 8.1–8.5). Bu modülde bir dağılımı özetleyen iki ana göstergeyi (\(\mathbb{E}(X)\) ve \(\operatorname{Var}(X)\)), Çebişev eşitsizliğinin kesikli ve sürekli kanıtlarını, "korelasyonsuz \(\neq\) bağımsız" karşı-örneğini ve korelasyonlu 2B Normal dağılımın tam kareye tamamlama hesabını adım adım inceliyoruz.</p>
</div>

<div class="sub-jump" aria-label="Kapitel 9.4-9.5 hızlı atlama çubuğu">
  <a href="#k9-abbr-2">Kısaltmalar</a>
  <a href="#k9-4-ew">9.4 Erwartungswert</a>
  <a href="#k9-4-var">Varianz &amp; Kovarianz</a>
  <a href="#k9-4-cheb">Tschebyschew</a>
  <a href="#k9-5-unabh">9.5 Bağımsızlık &amp; Bsp. 9.42 (\(\operatorname{Cov}=0 \neq\) Bağımsız)</a>
  <a href="#k9-5-2d">Randdichten &amp; Bsp. 9.48 (2B Normal \(\rho\))</a>
  <a href="#k9-lab8">Lab 8</a>
  <a href="#k9-m-st1">ST 1–3 &amp; Pratik</a>
  <a href="#k9-mq-2">Mini Quiz</a>
</div>

<!-- ==================== KISALTMALAR ==================== -->
<div class="card" id="k9-abbr-2">
  <div class="card-header">
    <div>
      <div class="card-title">Kap. 9.4–9.5 Kısaltmalar &amp; Moment Sembolleri</div>
    </div>
    <span class="slide-badge">Tüm Kısaltmalar Açık</span>
  </div>
  <div class="abbr-grid">
    <div class="abbr-chip"><strong>\(\mathbb{E}(X),\; \mu_X\)</strong> — <em>Erwartungswert</em> (Beklenen değer — dağılımın olasılık ağırlıklı ortalaması / kütle merkezi)</div>
    <div class="abbr-chip"><strong>\(\operatorname{Var}(X)\)</strong> — <em>Varianz</em> (Varyans — ortalamadan karesel sapmanın beklenen değeri, yayılım ölçüsü)</div>
    <div class="abbr-chip"><strong>\(\sigma_X\)</strong> — <em>Standardabweichung</em> (Standart sapma: \(\sigma_X = \sqrt{\operatorname{Var}(X)}\), \(X\) ile aynı birimde!)</div>
    <div class="abbr-chip"><strong>\(\operatorname{Cov}(X,Y)\)</strong> — <em>Kovarianz</em> (Kovaryans — iki rassal değişkenin birlikte doğrusal değişim ölçüsü)</div>
    <div class="abbr-chip"><strong>\(\rho\)</strong> — <em>Korrelationsparameter</em> (Korelasyon parametresi, Bsp. 9.48'de — korelasyonlu 2B normal dağılım: kenarları \(\mathcal{N}(0,1)\), \(\operatorname{Cov}(X,Y) = \rho\), bağımsızlık \(\iff \rho = 0\) — \(0 \le \rho < 1\))</div>
    <div class="abbr-chip"><strong>\(F_{X,Y}(x,y)\)</strong> — <em>Gemeinsame Verteilungsfunktion</em> (Ortak dağılım fonksiyonu: \(\mathbb{P}(X \le x, Y \le y)\))</div>
    <div class="abbr-chip"><strong>\(f_{X,Y}(x,y)\)</strong> — <em>Gemeinsame Dichte</em> (2B ortak olasılık yoğunluğu)</div>
    <div class="abbr-chip"><strong>\(f_X(x),\; f_Y(y)\)</strong> — <em>Randdichten</em> (Marjinal / kenar yoğunluklar — diğer değişken üzerinden integre ederek elde edilir)</div>
  </div>
</div>

<!-- ==================== 1. KAP 9.4 ERWARTUNGSWERT ==================== -->
<div class="card" id="k9-4-ew">
  <div class="card-header">
    <div>
      <div class="card-title">1. Kap. 9.4 — Beklenen Değer (Erwartungswert), Linearität &amp; Satz 9.31</div>
    </div>
    <span class="slide-badge">Skript S. 92–94 (PDF s. 94–96) • Bsp. 9.28 – Satz 9.31</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p><span class="de-term" data-tr="Beklenen değer — deney çok kez tekrarlandığında X değerlerinin yakınsadığı olasılık ağırlıklı ortalama E(X) = μ_X.">Erwartungswert</span> \(\mathbb{E}(X)\), bir dağılımın <strong>ağırlık (kütle) merkezidir</strong>! Bir cetvelin \(x_k\) noktalarına \(p_k\) ağırlığında kütleler koyduğunda cetveli tek parmağınla yatay dengede tutabildiğin nokta tam olarak \(\mu_X = \mathbb{E}(X)\) olur. (Bu değerin kendisi \(X\)'in alabildiği bir değer olmak zorunda değildir; örneğin tek zarın beklenen değeri \(3{,}5\)'tir!)</p>
  </div>

  <div class="formula-card">
    <h4>Ölçü İntegrali (Maßintegral) ve İki Ana Özel Hâl (Skript S. 92–93)</h4>
    <p>En genel hâlde beklenen değer, dağılım ölçüsü \(\mathbb{P}_X\) üzerinde bir <span class="de-term" data-tr="Ölçü integrali — hem kesikli toplamı hem sürekli integrali tek bir soyut formülde birleştiren Lebesgue integrali.">Maßintegral</span> olarak tanımlanır: \(\mathbb{E}(X) = \int_{\mathbb{R}} x\,\mathbb{P}_X(dx)\). Çalıştığımız iki temel sınıfta (mutlak yakınsaklık koşuluyla — yani \(\sum_k |x_k|\mathbb{P}(X=x_k) < \infty\) veya \(\int_{\mathbb{R}} |x|f_X(x)\,dx < \infty\) iken):</p>
    <ul>
      <li><strong>Kesikli ZV</strong> (değer kümesi \(\{x_0, x_1, \dots\}\), formal \(\mathbb{P}_X(dx) = \sum_k p_X(x_k)\delta_{x_k}(dx)\)):
        \[ \mathbb{E}(X) = \sum_k x_k\,\mathbb{P}(X = x_k). \]
      </li>
      <li><strong>Mutlak Sürekli ZV</strong> (yoğunluk \(f_X\), formal \(\mathbb{P}_X(dx) = f_X(x)\,dx\)):
        \[ \mathbb{E}(X) = \int_{\mathbb{R}} x\,f_X(x)\,dx = \int_{-\infty}^{\infty} x\,f_X(x)\,dx. \]
      </li>
    </ul>
    <p>Beklenen değer kısaca \(\mu_X\) ile de gösterilir.</p>
  </div>

  <h4>Beispiel 9.28 — Poisson Dağılımında \(\mathbb{E}(X) = \lambda\) (Tam Türetim, Skript S. 93)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Tanımı Yaz ve k = 0 Terimini İncele">
      <p>\(X\) parametresi \(\lambda > 0\) olan Poisson dağılımlı ise \(\mathbb{P}(X = k) = \frac{\lambda^k}{k!} e^{-\lambda}\) (\(k \in \mathbb{N}_0\)). Kesikli tanımı yazalım:</p>
      \[ \mathbb{E}(X) = \sum_{k=0}^{\infty} k \cdot \frac{\lambda^k}{k!} e^{-\lambda}. \]
      <p>\(k = 0\) terimi \(0 \cdot \frac{\lambda^0}{0!} e^{-\lambda} = 0\) olduğundan toplamı \(k = 1\)'den başlatabiliriz:</p>
      \[ \mathbb{E}(X) = \sum_{k=1}^{\infty} k \cdot \frac{\lambda^k}{k!} e^{-\lambda}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bir sonraki adımda \(k\)'yı \(k! = k(k-1)!\) ile sadeleştirebilmek için \(k=0\) teriminin sıfır olduğunu açıkça gösterip toplamı \(k=1\)'den başlattık (çünkü \((-1)!\) tanımsızdır!).</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Faktöriyeli Sadeleştir ve λ·e⁻λ Çarpanını Dışarı Al">
      <p>Her \(k \ge 1\) için faktöriyel tanımıyla \(k! = k \cdot (k-1)!\) olduğundan \(\frac{k}{k!} = \frac{\cancel{k}}{\cancel{k}(k-1)!} = \frac{1}{(k-1)!}\) ve üs kuralıyla \(\lambda^k = \lambda^1 \cdot \lambda^{k-1}\) yazarız. \(k\)'ya bağlı olmayan \(\lambda e^{-\lambda}\) sabitini toplam dışına alalım:</p>
      \[
        \begin{aligned}
          \mathbb{E}(X)
          &= \sum_{k=1}^{\infty} k \cdot \frac{\lambda \cdot \lambda^{k-1}}{k \cdot (k - 1)!}\, e^{-\lambda}
          = \sum_{k=1}^{\infty} \frac{\lambda \cdot \lambda^{k-1}}{(k - 1)!}\, e^{-\lambda} \\
          &= \lambda e^{-\lambda} \sum_{k=1}^{\infty} \frac{\lambda^{k-1}}{(k - 1)!}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstteki ve alttaki indeksleri aynı \((k-1)\) biçimine getirerek klasik üstel fonksiyon serisini ortaya çıkardık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: İndeks Kaydır (j = k − 1) ve Üstel Seriyi Kullan">
      <p>İndeks dönüşümü \(j := k - 1\) yapalım: \(k = 1 \implies j = 0\), \(k = 2 \implies j = 1\), \(\dots\), \(k \to \infty \implies j \to \infty\). <strong>Sıfırdan Ön Bilgi:</strong> Üstel fonksiyonun Taylor serisi her \(\lambda \in \mathbb{R}\) için \(\sum_{j=0}^{\infty} \frac{\lambda^j}{j!} = e^{\lambda}\)'dır!</p>
      \[
        \begin{aligned}
          \mathbb{E}(X)
          &= \lambda e^{-\lambda} \sum_{j=0}^{\infty} \frac{\lambda^j}{j!}
          = \lambda e^{-\lambda} \cdot e^{\lambda} \\
          &= \lambda e^{-\lambda + \lambda}
          = \lambda \cdot e^{0}
          = \boxed{\lambda.}
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^{-\lambda}\cdot e^{\lambda} = 1\) sadeleşmesiyle Poisson parametresi \(\lambda\)'nın bizzat beklenen olay sayısı olduğunu eksiksiz kanıtladık!</div>
    </div>
  </div>

  <h4>Beispiel 9.29 — Normal Dağılımda \(\mathbb{E}(X) = \mu\) (Simetri İspatı, Skript S. 93)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: İntegralde x = (x − μ) + μ Parçalamasını Yap">
      <p>\(X \sim \mathcal{N}(\mu, \sigma^2)\) yoğunluğu \(f_X(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\)'dir. İntegralin içindeki \(x\) çarpanına \(\mu\) ekleyip çıkaralım (\(x = (x - \mu) + \mu\)):</p>
      \[
        \begin{aligned}
          \mathbb{E}(X) &= \frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} x\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx \\
          &= \frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} (x - \mu)\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx \;+\; \mu \cdot \underbrace{\frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx}_{=\, 1 \text{ (Bsp. 9.8 normalizasyonu!)}}
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Üstteki üs \(\frac{x-\mu}{\sigma}\) biçiminde \(\mu\) etrafında merkezlenmiş olduğu için, baştaki \(x\)'i de \((x-\mu)\) etrafında merkezleyerek integrali tek fonksiyon + bilinen normalizasyon integrali şeklinde ikiye böldük.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: İlk İntegralde u = (x − μ)/σ Değişimi ve Nokta Simetrisi">
      <p>İlk integralde doğrusal değişken dönüşümü yapalım: \(u := \frac{x-\mu}{\sigma} \iff x - \mu = \sigma u \iff x = \mu + \sigma u\). Buradan \(\frac{dx}{du} = \sigma \implies dx = \sigma\,du\) ve \(\sigma > 0\) olduğundan sınırlar \((-\infty, +\infty)\) korunur:</p>
      \[
        \begin{aligned}
          I_1 &:= \frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} (x - \mu)\, e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx \\
          &= \frac{1}{\cancel{\sigma}\sqrt{2\pi}} \int_{-\infty}^{\infty} (\sigma u)\, e^{-\frac{1}{2}u^2}\,(\cancel{\sigma}\,du)
          = \frac{\sigma}{\sqrt{2\pi}} \int_{-\infty}^{\infty} u\,e^{-\frac{1}{2}u^2}\,du.
        \end{aligned}
      \]
      <p>İntegrand \(h(u) := u e^{-u^2/2}\) <strong>tek fonksiyondur</strong> (<span class="de-term" data-tr="Nokta simetrisi (tek fonksiyon) — h(−u) = −h(u) özelliğini sağlayan fonksiyon; simetrik aralıktaki integrali mutlak yakınsaksa 0 olur.">Punktsymmetrie</span>): \(h(-u) = (-u)e^{-(-u)^2/2} = -u e^{-u^2/2} = -h(u)\). Mutlak yakınsaklık kontrolü için \(w = \frac{1}{2}u^2 \implies dw = u\,du\) (\(u=0 \to w=0\), \(u\to\infty \to w\to\infty\)) koyarsak:</p>
      \[ \int_{0}^{\infty} u e^{-\frac{1}{2}u^2}\,du = \int_{0}^{\infty} e^{-w}\,dw = \Bigl[-e^{-w}\Bigr]_0^{\infty} = 0 - (-1) = 1 \implies \int_{-\infty}^{\infty} |h(u)|\,du = 2 \cdot 1 = 2 < \infty. \]
      <p>İntegral mutlak yakınsak olduğundan negatifi ve pozitifi güvenle ayırıp soldaki parçada \(s = -u\) (\(du = -ds\)) koyabiliriz:</p>
      \[ \int_{-\infty}^{\infty} h(u)\,du = \int_{-\infty}^{0} h(u)\,du + \int_{0}^{\infty} h(u)\,du = -\int_{0}^{\infty} h(s)\,ds + \int_{0}^{\infty} h(u)\,du = 0. \]
      <p>Böylece \(I_1 = 0\) elde edilir ve sonuç:</p>
      \[ \mathbb{E}(X) = I_1 + \mu \cdot 1 = 0 + \mu = \boxed{\mu.} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tek bir fonksiyonun \((-\infty, +\infty)\) integralinin \(0\) olduğunu söylemeden önce \(w = u^2/2\) ile mutlak yakınsaklığını (\(= 2 < \infty\)) doğruladık (çünkü \(\int_{-\infty}^\infty x\,dx\) gibi ıraksak tek fonksiyonlara sıfır denemez!).</div>
    </div>
  </div>

  <div class="grid-2">
    <div class="formula-card">
      <h4>Lemma 9.30 — Linearität &amp; Monotonie (Skript S. 93)</h4>
      <p>Aynı olasılık uzayındaki \(X, Y\) rassal değişkenleri ve \(c \in \mathbb{R}\) için (tanımlı olduğu sürece):</p>
      \[ \mathbb{E}(X + cY) = \mathbb{E}(X) + c\,\mathbb{E}(Y) \qquad \text{(Linearität)} \]
      \[ X \le Y \implies \mathbb{E}(X) \le \mathbb{E}(Y) \qquad \text{(Monotonie)} \]
      <p><strong>Kritik Not:</strong> Kesikli uzayda \(\mathbb{E}(X) = \sum_i X(\omega_i)\mathbb{P}(\omega_i)\) yazılınca bu iki özellik toplamın lineerliği ve pozitif ağırlıklarla monotonluğundan adım adım doğrulanır. <strong>\(\mathbb{E}(X+Y) = \mathbb{E}(X)+\mathbb{E}(Y)\) için \(X\) ve \(Y\)'nin bağımsız olması GEREKMEZ!</strong></p>
    </div>
    <div class="formula-card">
      <h4>Satz 9.31 — Fonksiyonun Beklenen Değeri \(\mathbb{E}(g(X))\) (Skript S. 94)</h4>
      <p>\(X\) kesikli ise her gerçel \(g\) için \(\mathbb{E}(g(X)) = \sum_i g(X(\omega_i))\mathbb{P}(\omega_i)\). \(X\) yoğunluğu \(f_X\) olan mutlak sürekli bir ZV ve \(g: \mathbb{R} \to \mathbb{R}\) sürekli ise:</p>
      \[ \mathbb{E}\bigl(g(X)\bigr) = \int_{\mathbb{R}} g(x)\,f_X(x)\,dx. \]
      <p><em>Büyük kolaylık:</em> \(Y = g(X)\)'in yeni yoğunluğunu \(f_Y\) zahmetle bulmadan doğrudan \(f_X\) ile integral alırız!</p>
    </div>
  </div>
</div>

<!-- ==================== 2. VARIANZ, STANDARDABWEICHUNG & KOVARIANZ ==================== -->
<div class="card" id="k9-4-var">
  <div class="card-header">
    <div>
      <div class="card-title">2. Varyans, Standart Sapma, Kaydırma Teoremi &amp; Kovaryans</div>
    </div>
    <span class="slide-badge">Skript S. 94–95 (PDF s. 96–97) • Def. 9.32 – Bem. 9.36</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>İki farklı derste not ortalaması aynı \(2{,}0\) olabilir; ama birinde herkes \(2{,}0\) almış, diğerinde yarısı \(1{,}0\) yarısı \(3{,}0\) almıştır! Ortalama tek başına dağılımın ne kadar "saçıldığını" (<span class="de-term" data-tr="Yayılım / saçılma — değerlerin beklenen değer μ etrafında ne kadar geniş dağıldığı.">Streuung</span>) söylemez. \(\mathbb{E}(X-\mu)\) yazsaydık artı ve eksi sapmalar birbirini yok edip hep \(0\) verirdi; bu yüzden sapmaların <strong>karesinin</strong> ortalamasını alırız — işte bu <span class="de-term" data-tr="Varyans — (X − E(X))² karesel sapmasının beklenen değeri Var(X).">Varianz</span>'dır!</p>
  </div>

  <div class="formula-card">
    <h4>Definition 9.32 — Varianz, Standardabweichung &amp; Verschiebungssatz (Skript S. 94)</h4>
    <p>\(\mathbb{E}(X^2)\) mevcut olan bir \(X\) rassal değişkeninin <strong>Varianz</strong>'ı ve <span class="de-term" data-tr="Standart sapma — varyansın karekökü σ_X = √Var(X); X ile aynı fiziksel/sayısal birime sahiptir.">Standardabweichung</span>'u:</p>
    \[ \operatorname{Var}(X) := \mathbb{E}\Bigl(\bigl(X - \mathbb{E}(X)\bigr)^2\Bigr), \qquad \sigma_X := \sqrt{\operatorname{Var}(X)}. \]
    <p><strong>Verschiebungssatz (Hesaplamada Altın Formül!) — Sıfır Adım Atlamadan İspat:</strong> \(\mu := \mathbb{E}(X)\) sabit bir sayıdır! Önce binom karesini açalım, ardından Lemma 9.30 (lineerlik) ve sabitin beklenen değeri \(\mathbb{E}(c) = c\) kuralını uygulayalım:</p>
    \[
      \begin{aligned}
        \operatorname{Var}(X)
        &= \mathbb{E}\bigl((X - \mu)^2\bigr)
        = \mathbb{E}\bigl(X^2 - 2\mu X + \mu^2\bigr) && \text{(kare açılımı)} \\
        &= \mathbb{E}(X^2) - 2\mu\,\mathbb{E}(X) + \mathbb{E}(\mu^2) && \text{(Lemma 9.30: lineerlik)} \\
        &= \mathbb{E}(X^2) - 2\mu \cdot \mu + \mu^2 && \text{(}\mathbb{E}(X) = \mu,\; \mathbb{E}(\mu^2) = \mu^2\text{)} \\
        &= \mathbb{E}(X^2) - 2\mu^2 + \mu^2 = \mathbb{E}(X^2) - \mu^2 = \boxed{\mathbb{E}(X^2) - \mathbb{E}(X)^2.}
      \end{aligned}
    \]
    <p>Burada \(\mathbb{E}(X^2)\) kesikli hâlde \(\sum_i X(\omega_i)^2 \mathbb{P}(\omega_i)\), mutlak sürekli hâlde (Satz 9.31 — fonksiyonun beklenen değeri: \(\mathbb{E}(g(X)) = \int_{-\infty}^\infty g(x)f_X(x)\,dx\) (kesiklide \(\sum g(x_i)p_X(x_i)\)), \(g(x)=x^2\)) \(\int_{\mathbb{R}} x^2 f_X(x)\,dx\) olur.</p>
  </div>

  <h4>Beispiel 9.33 — Poisson Dağılımında \(\operatorname{Var}(X) = \lambda\) (Skript S. 94)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Verschiebungssatz'ı Yaz ve k² = k(k−1) + k Parçalamasını Uygula">
      <p>Beispiel 9.28'den (Poisson dağılımında beklenen değer: \(\mathbb{E}(X) = \lambda\)) \(\mathbb{E}(X) = \lambda\) bulduk. Verschiebungssatz: \(\operatorname{Var}(X) = \mathbb{E}(X^2) - \lambda^2\).</p>
      \[ \operatorname{Var}(X) = \sum_{k=0}^{\infty} k^2 \frac{\lambda^k}{k!} e^{-\lambda} - \lambda^2. \]
      <p><strong>Altın Cebirsel Hile:</strong> \(k^2\)'yi doğrudan \(k!\) ile sadeleştirirsek payda \((k-1)!\) olur ama payda bir \(k\) daha kalır! Bunun yerine \(k\) çıkarıp ekleyelim: \(k^2 = (k^2 - k) + k = k(k - 1) + k\) (kontrol: \(k(k-1) + k = k^2 - k + k = k^2\) ✓!):</p>
      \[ \operatorname{Var}(X) = -\lambda^2 + e^{-\lambda} \sum_{k=0}^{\infty} \bigl(k(k - 1) + k\bigr)\frac{\lambda^k}{k!}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(k(k-1)\) çarpımı \(k! = k(k-1)(k-2)!\) ile doğrudan iki basamak sadeleşir; kalan \(+k\) terimi ise Bsp. 9.28'de (Poisson dağılımında beklenen değer: \(\mathbb{E}(X) = \lambda\)) hesapladığımız toplama eşittir!</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: İki Toplamı Ayır, Sıfır Terimleri At ve İndeks Kaydır (j = k − 2)">
      <p>Toplamı ikiye bölelim. İlk toplamda \(k = 0 \implies 0\cdot(-1) = 0\) ve \(k = 1 \implies 1\cdot 0 = 0\) olduğundan toplam \(k = 2\)'den başlar (ve \(k \ge 2\) için \(\frac{k(k-1)}{k!} = \frac{\cancel{k(k-1)}}{\cancel{k(k-1)}(k-2)!} = \frac{1}{(k-2)!}\)). İkinci toplamda \(k = 0\) sıfırdır, \(k = 1\)'den başlar:</p>
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= -\lambda^2 + e^{-\lambda} \sum_{k=2}^{\infty} \frac{\cancel{k(k-1)}\,\lambda^2 \cdot \lambda^{k-2}}{\cancel{k(k-1)}(k-2)!} + e^{-\lambda} \sum_{k=1}^{\infty} \frac{\cancel{k}\,\lambda \cdot \lambda^{k-1}}{\cancel{k}(k-1)!} \\
          &= -\lambda^2 + \lambda^2 e^{-\lambda} \sum_{k=2}^{\infty} \frac{\lambda^{k-2}}{(k-2)!} + \lambda e^{-\lambda} \sum_{k=1}^{\infty} \frac{\lambda^{k-1}}{(k-1)!}.
        \end{aligned}
      \]
      <p>Şimdi ilk toplamda \(j := k - 2\) (\(k = 2 \implies j = 0\)) ve ikinci toplamda \(r := k - 1\) (\(k = 1 \implies r = 0\)) indeks kaydırmalarını yapıp \(\sum_{m=0}^\infty \frac{\lambda^m}{m!} = e^\lambda\) üstel serisini yerine koyalım:</p>
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= -\lambda^2 + \lambda^2 e^{-\lambda} \sum_{j=0}^{\infty} \frac{\lambda^j}{j!} + \lambda e^{-\lambda} \sum_{r=0}^{\infty} \frac{\lambda^r}{r!} \\
          &= -\lambda^2 + \lambda^2 e^{-\lambda} \cdot e^{\lambda} + \lambda e^{-\lambda} \cdot e^{\lambda} \\
          &= -\lambda^2 + \lambda^2 \cdot 1 + \lambda \cdot 1 = \boxed{\lambda.}
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(-\lambda^2 + \lambda^2 = 0\) sadeleşmesiyle Poisson dağılımının muhteşem özelliği ortaya çıktı: Hem beklenen değeri hem varyansı tam olarak \(\lambda\)'dır (\(\mathbb{E}(X) = \operatorname{Var}(X) = \lambda\))!</div>
    </div>
  </div>

  <h4>Beispiel 9.34 — Normal Dağılımda \(\operatorname{Var}(X) = \sigma^2\) (Kısmi İntegrasyon, Skript S. 95)</h4>
  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: x² − μ² Farkını (x − μ) Cinsinden Merkezle">
      <p>\(X \sim \mathcal{N}(\mu, \sigma^2)\) için \(\mathbb{E}(X) = \mu\). Verschiebungssatz ile \(\operatorname{Var}(X) = \mathbb{E}(X^2) - \mu^2\). Dışarıdaki \(-\mu^2\) sabitini integralin içine almak için \(\int_{\mathbb{R}} f_X(x)\,dx = 1\) normalizasyonunu kullanırız: \(\mu^2 = \mu^2 \cdot \int_{\mathbb{R}} f_X(x)\,dx = \int_{\mathbb{R}} \mu^2 f_X(x)\,dx\). Cebirsel özdeşlik olarak \(x^2 - \mu^2 = (x - \mu)^2 + 2\mu(x - \mu)\) yazabiliriz (sağı açıkça kontrol edelim: \((x^2 - 2\mu x + \mu^2) + (2\mu x - 2\mu^2) = x^2 - \mu^2\) ✓!):</p>
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= \int_{-\infty}^{\infty} x^2 f_X(x)\,dx - \mu^2 \int_{-\infty}^{\infty} f_X(x)\,dx \\
          &= \int_{-\infty}^{\infty} (x^2 - \mu^2)\, f_X(x)\,dx \\
          &= \frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} \bigl[(x - \mu)^2 + 2\mu(x - \mu)\bigr] e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx.
        \end{aligned}
      \]
      <p>Ortadaki \(2\mu(x-\mu)\) teriminin integrali, Bsp. 9.29'da (Normal dağılımda beklenen değer: \(\mathbb{E}(X) = \mu\)) kanıtladığımız nokta simetrisi yüzünden \(0\)'dır! Geriye kalır:</p>
      \[ \operatorname{Var}(X) = \frac{1}{\sigma\sqrt{2\pi}} \int_{-\infty}^{\infty} (x - \mu)^2 e^{-\frac{1}{2}\left(\frac{x-\mu}{\sigma}\right)^2}\,dx. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Skript'in ilk 3 satırını tek tek açarak \(-\mu^2\)'nin integral içine nasıl girdiğini ve \(\operatorname{Var}(X) = \mathbb{E}((X-\mu)^2)\) formuna nasıl geçildiğini gösterdik.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: t = (x − μ)/σ Değişken Dönüşümü">
      <p>Standartlaştırma dönüşümünü yapalım: \(t := \frac{x - \mu}{\sigma} \iff x - \mu = \sigma t \iff x = \mu + \sigma t\). Buradan \((x-\mu)^2 = \sigma^2 t^2\) ve \(\frac{dx}{dt} = \sigma \implies dx = \sigma\,dt\). \(\sigma > 0\) olduğundan sınırlar \((-\infty, +\infty)\) korunur:</p>
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= \frac{1}{\cancel{\sigma}\sqrt{2\pi}} \int_{-\infty}^{\infty} (\sigma^2 t^2)\, e^{-\frac{1}{2}t^2}\,(\cancel{\sigma}\,dt) \\
          &= \frac{\sigma^2}{\sqrt{2\pi}} \int_{-\infty}^{\infty} t^2 e^{-\frac{1}{2}t^2}\,dt.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Tüm \(\mu\) ve \(\sigma\) parametrelerini integralin dışına \(\sigma^2\) olarak çıkarıp parametresiz standart bir integrale indirdik!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: Kısmi İntegrasyon (u = t, v' = t·e⁻ᵗ²/²) ve Sınır Limitleri">
      <p>\(t^2 e^{-t^2/2}\) ifadesini \(t \cdot \bigl(t e^{-t^2/2}\bigr)\) biçiminde iki parçaya ayırıp <strong>kısmi integrasyon</strong> (\(\int u\,v'\,dt = [u\,v] - \int u'\,v\,dt\)) uygulayalım:</p>
      <ul>
        <li>\(u(t) = t \implies u'(t) = 1\),</li>
        <li>\(v'(t) = t\,e^{-\frac{1}{2}t^2} \implies v(t) = -e^{-\frac{1}{2}t^2}\) (türevle doğrula: \(\frac{d}{dt}\bigl(-e^{-t^2/2}\bigr) = -(-t)e^{-t^2/2} = +t e^{-t^2/2} = v'(t)\) ✓!).</li>
      </ul>
      <p>Formülde yerine koyup çift eksi işaretini (\(-\int (-e^{-t^2/2}) = +\int e^{-t^2/2}\)) açıkça düzenleyelim:</p>
      \[
        \begin{aligned}
          \operatorname{Var}(X)
          &= \frac{\sigma^2}{\sqrt{2\pi}} \left( \Bigl[-t\,e^{-\frac{1}{2}t^2}\Bigr]_{-\infty}^{\infty} \;-\; \int_{-\infty}^{\infty} 1 \cdot \left(-e^{-\frac{1}{2}t^2}\right) dt \right) \\
          &= \frac{\sigma^2}{\sqrt{2\pi}} \left( 0 + \int_{-\infty}^{\infty} e^{-\frac{1}{2}t^2}\,dt \right) \\
          &= \sigma^2 \cdot \underbrace{\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}t^2}\,dt}_{=\, 1 \text{ (Bsp. 9.8)}}
          = \boxed{\sigma^2.}
        \end{aligned}
      \]
      <p><strong>Sınır terimi neden tam olarak \(0\)?</strong> Has olmayan integral tanımıyla iki ucu ayrı limit olarak açarız ve L'Hôpital uygularız:</p>
      \[ \lim_{t \to \pm\infty} \left(-t\,e^{-\frac{1}{2}t^2}\right) = -\lim_{t \to \pm\infty} \frac{t}{e^{\frac{1}{2}t^2}} \stackrel{\text{L'H}}{=} -\lim_{t \to \pm\infty} \frac{1}{t\,e^{\frac{1}{2}t^2}} = 0 \implies \Bigl[-t\,e^{-\frac{1}{2}t^2}\Bigr]_{-\infty}^{\infty} = 0 - 0 = 0. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(e^{-t^2/2}\)'nin ilkel fonksiyonu elemanter olmadığı için \(t\)'lerden birini \(v' = t e^{-t^2/2}\) içine katarak \(v = -e^{-t^2/2}\) ilkelini zahmetsizce elde ettik ve sınır teriminin L'Hôpital ile sıfıra gittiğini kanıtladık!</div>
    </div>
  </div>

  <h3>2.2 Lemma 9.35 &amp; Bemerkung 9.36 — Varyans Kuralları ve Kovaryans (Skript S. 95)</h3>
  <div class="formula-card">
    <h4>Lemma 9.35 &amp; Bemerkung 9.36 (Karesel Ölçekleme &amp; Kovaryans)</h4>
    <p>Aynı olasılık uzayında \(\mathbb{E}(X^2), \mathbb{E}(Y^2)\) mevcut olan \(X, Y\) ve \(c \in \mathbb{R}\) için:</p>
    \[
      \begin{aligned}
        \operatorname{Var}(cX) &= c^2 \operatorname{Var}(X), \qquad \bigl(\text{ayrıca } \operatorname{Var}(X + b) = \operatorname{Var}(X)\bigr), \\
        \operatorname{Var}(X + Y) &= \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y),
      \end{aligned}
    \]
    <p>burada <span class="de-term" data-tr="Kovaryans — X ve Y'nin kendi ortalamalarından sapmalarının çarpımının beklenen değeri.">Kovarianz</span> şöyle tanımlanır ve Bem. 9.36 (kovaryans tanımı ve kaydırma formülü: \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\)) ile sadeleşir:</p>
    \[ \operatorname{Cov}(X, Y) := \mathbb{E}\Bigl[\bigl(X - \mathbb{E}(X)\bigr)\bigl(Y - \mathbb{E}(Y)\bigr)\Bigr] = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y). \]
  </div>

  <p><strong>Lemma 9.35 (varyans kuralları: \(\operatorname{Var}(cX+b) = c^2\operatorname{Var}(X)\) ve \(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X,Y)\)) &amp; Bem. 9.36'nın (kovaryans tanımı ve kaydırma formülü: \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\)) Tam Doğrulaması:</strong></p>
  <ul>
    <li><strong>Ölçekleme ve öteleme (\(\operatorname{Var}(cX + b) = c^2\operatorname{Var}(X)\)):</strong> Önce \(\mathbb{E}(cX + b) = c\mathbb{E}(X) + b\) (Lemma 9.30 — beklenen değerin lineerliği \(\mathbb{E}(X+cY) = \mathbb{E}(X)+c\mathbb{E}(Y)\) ve monotonluğu \(X\le Y \implies \mathbb{E}(X)\le\mathbb{E}(Y)\) — lineerlik) yazıp \(+b\)'lerin nasıl götürdüğünü görelim:
      \[
        \begin{aligned}
          \operatorname{Var}(cX + b)
          &= \mathbb{E}\Bigl(\bigl((cX + b) - (c\mathbb{E}(X) + b)\bigr)^2\Bigr) \\
          &= \mathbb{E}\Bigl(\bigl(cX + \cancel{b} - c\mathbb{E}(X) - \cancel{b}\bigr)^2\Bigr)
          = \mathbb{E}\Bigl(c^2\bigl(X - \mathbb{E}(X)\bigr)^2\Bigr) \\
          &= c^2\,\mathbb{E}\Bigl(\bigl(X - \mathbb{E}(X)\bigr)^2\Bigr) = c^2\operatorname{Var}(X).
        \end{aligned}
      \]
      <em>(Özel durumlar: \(b = 0 \implies \operatorname{Var}(cX) = c^2\operatorname{Var}(X)\); \(c = 1 \implies \operatorname{Var}(X+b) = \operatorname{Var}(X)\).)</em>
    </li>
    <li><strong>Toplamın varyansı (\(\operatorname{Var}(X + Y)\)):</strong> \(U := X - \mathbb{E}(X)\) ve \(V := Y - \mathbb{E}(Y)\) kısaltmalarını kullanalım. Lineerlik gereği \(\mathbb{E}(X+Y) = \mathbb{E}(X) + \mathbb{E}(Y)\) olduğundan \((X+Y) - \mathbb{E}(X+Y) = (X - \mathbb{E}(X)) + (Y - \mathbb{E}(Y)) = U + V\):
      \[
        \begin{aligned}
          \operatorname{Var}(X + Y)
          &= \mathbb{E}\bigl((U + V)^2\bigr)
          = \mathbb{E}\bigl(U^2 + 2UV + V^2\bigr) \\
          &= \mathbb{E}(U^2) + \mathbb{E}(V^2) + 2\,\mathbb{E}(UV) \\
          &= \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y).
        \end{aligned}
      \]
    </li>
    <li><strong>Bem. 9.36 — Kovaryans kaydırma formülü:</strong> Sabitler \(\mu_X := \mathbb{E}(X)\), \(\mu_Y := \mathbb{E}(Y)\) ile çarpımı terim terim açıp lineerlik uygulayalım:
      \[
        \begin{aligned}
          \operatorname{Cov}(X, Y)
          &= \mathbb{E}\bigl[(X - \mu_X)(Y - \mu_Y)\bigr] \\
          &= \mathbb{E}\bigl[XY - \mu_Y X - \mu_X Y + \mu_X\mu_Y\bigr] \\
          &= \mathbb{E}(XY) - \mu_Y\,\mathbb{E}(X) - \mu_X\,\mathbb{E}(Y) + \mu_X\mu_Y \\
          &= \mathbb{E}(XY) - \mu_Y\mu_X - \mu_X\mu_Y + \mu_X\mu_Y \\
          &= \mathbb{E}(XY) - \mu_X\mu_Y = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y).
        \end{aligned}
      \]
    </li>
  </ul>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: Varyans Lineer DEĞİLDİR — Sabitler Karesiyle Çıkar, Eksiler Artı Olur!</div>
    <ul>
      <li>\(\operatorname{Var}(3X + 5) = 3^2 \operatorname{Var}(X) = 9\operatorname{Var}(X)\) (asla \(3\operatorname{Var}(X) + 5\) değil! Sabit \(+5\) tüm dağılımı kaydırır ama yayılımı hiç değiştirmez).</li>
      <li>\(\operatorname{Var}(X - Y) = \operatorname{Var}(X + (-1)Y) = \operatorname{Var}(X) + (-1)^2\operatorname{Var}(Y) + 2\operatorname{Cov}(X, -Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) - 2\operatorname{Cov}(X,Y)\). Özellikle \(X\) ve \(Y\) bağımsızsa \(\operatorname{Var}(X - Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)\) olur — <strong>farkın varyansı da toplanır!</strong></li>
    </ul>
  </div>
</div>

<!-- ==================== 3. TSCHEBYSCHEW-UNGLEICHUNG ==================== -->
<div class="card" id="k9-4-cheb">
  <div class="card-header">
    <div>
      <div class="card-title">3. Çebişev Eşitsizliği (Die Tschebyschew-Ungleichung)</div>
    </div>
    <span class="slide-badge">Skript S. 95–96 (PDF s. 97–98) • Satz 9.37 &amp; Bem. 9.38</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Bir dağılımın çan şeklinde mi, çift tepeli mi, kesikli mi olduğunu <strong>hiç bilmediğini</strong> düşün — elinde yalnızca ortalaması \(\mu\) ve varyansı \(\sigma^2\) var! <span class="de-term" data-tr="Çebişev eşitsizliği — dağılımın şeklinden tamamen bağımsız olarak, μ'den en az λ kadar sapma olasılığına σ²/λ² üst sınırını koyan evrensel eşitsizlik.">Tschebyschew-Ungleichung</span>, dağılım ne kadar garip olursa olsun \(\mu\)'den en az \(\lambda\) kadar uzağa düşme ihtimalinin \(\frac{\sigma^2}{\lambda^2}\)'yi <em>asla aşamayacağını</em> garanti eder!</p>
  </div>

  <div class="formula-card">
    <h4>Satz 9.37 (Tschebyschew-Ungleichung) &amp; Bemerkung 9.38</h4>
    <p>\(X\) rassal değişkeni \(\mathbb{E}(X) = \mu\) ve \(\operatorname{Var}(X) = \sigma^2\) değerlerine sahip olsun. O hâlde her \(\lambda > 0\) için:</p>
    \[ \mathbb{P}\bigl(|X - \mu| \ge \lambda\bigr) \le \frac{\sigma^2}{\lambda^2} \qquad \Bigl(\text{eşdeğer olarak: } \mathbb{P}\bigl(|X - \mu| < \lambda\bigr) \ge 1 - \frac{\sigma^2}{\lambda^2}\Bigr). \]
    <p><strong>Bemerkung 9.38 (Neden \(\lambda > \sigma\) Gerekir?):</strong></p>
    <ul>
      <li>\(\lambda \to \infty\) iken büyük sapmaların olasılığı <strong>karesel hızda</strong> (\(1/\lambda^2\)) sıfıra düşer.</li>
      <li><strong>Önemsiz bölge (\(\lambda \le \sigma\)):</strong> Eğer \(\lambda \le \sigma\) ise \(\lambda^2 \le \sigma^2 \implies \frac{\sigma^2}{\lambda^2} \ge 1\) çıkar! Her olay için \(\mathbb{P}(A) \le 1\) olasılık aksiyomlarından ötürü her zaman doğru olduğundan, \(\lambda \le \sigma\) için eşitsizlik hiçbir ek bilgi vermez! Anlamlı sınır tam \(\lambda = \sigma\) (bir standart sapma) noktasından itibaren başlar.</li>
    </ul>
  </div>

  <p>Skript'te verilen <strong>hem kesikli hem de mutlak sürekli kanıtı</strong> tek bir adım atlamadan inceleyelim:</p>
  <div class="stepper">
    <div class="step-item" data-step-title="İspat 1 — Kesikli Rassal Değişken Durumu (Skript S. 95)">
      <p>Sabit \(\lambda > 0\) alalım. Tüm indeksleri iki ayrık gruba böleriz: \(|x_i - \mu| < \lambda\) olanlar ve \(|x_i - \mu| \ge \lambda\) olanlar. Her terimde \((x_i - \mu)^2 \ge 0\) ve \(\mathbb{P}(X = x_i) \ge 0\) olduğundan ilk grubu atmak toplamı küçültür (veya eşit bırakır). Kalan her terimde \(|x_i - \mu| \ge \lambda \implies (x_i - \mu)^2 \ge \lambda^2\) yazıp \(\lambda^2\) sabitini toplam dışına çıkaralım:</p>
      \[
        \begin{aligned}
          \sigma^2 = \operatorname{Var}(X)
          &= \sum_i (x_i - \mu)^2\,\mathbb{P}(X = x_i) \\
          &= \underbrace{\sum_{|x_i - \mu| < \lambda} (x_i - \mu)^2\,\mathbb{P}(X = x_i)}_{\ge\, 0} + \sum_{|x_i - \mu| \ge \lambda} (x_i - \mu)^2\,\mathbb{P}(X = x_i) \\
          &\ge \sum_{|x_i - \mu| \ge \lambda} (x_i - \mu)^2\,\mathbb{P}(X = x_i) \\
          &\ge \sum_{|x_i - \mu| \ge \lambda} \lambda^2\,\mathbb{P}(X = x_i)
          = \lambda^2 \sum_{|x_i - \mu| \ge \lambda} \mathbb{P}(X = x_i)
          = \lambda^2\,\mathbb{P}\bigl(|X - \mu| \ge \lambda\bigr).
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İlk "\(\ge\)" işareti negatif olmayan merkez toplamını attığımız için, ikinci "\(\ge\)" işareti ise kalan kuyruk bölgesindeki her terimde \((x_i - \mu)^2 \ge \lambda^2\) olduğundan kesinlikle doğrudur!</div>
    </div>
    <div class="step-item" data-step-title="İspat 2 — Mutlak Sürekli Rassal Değişken Durumu (Skript S. 96)">
      <p>Yoğunluğu \(f(x) \ge 0\) olan mutlak sürekli \(X\) için \(\mathbb{R}\)'yi \(\{|x - \mu| < \lambda\}\) ve \(\{|x - \mu| \ge \lambda\}\) şeklinde ikiye böleriz. İntegrand \((x - \mu)^2 f(x) \ge 0\) olduğundan merkez integralini atabiliriz; kuyruk bölgesinde ise \((x - \mu)^2 \ge \lambda^2\):</p>
      \[
        \begin{aligned}
          \sigma^2 = \operatorname{Var}(X)
          &= \int_{\mathbb{R}} (x - \mu)^2 f(x)\,dx \\
          &= \underbrace{\int_{|x - \mu| < \lambda} (x - \mu)^2 f(x)\,dx}_{\ge\, 0} + \int_{|x - \mu| \ge \lambda} (x - \mu)^2 f(x)\,dx \\
          &\ge \int_{|x - \mu| \ge \lambda} (x - \mu)^2 f(x)\,dx \\
          &\ge \int_{|x - \mu| \ge \lambda} \lambda^2 f(x)\,dx
          = \lambda^2 \int_{|x - \mu| \ge \lambda} f(x)\,dx
          = \lambda^2\,\mathbb{P}\bigl(|X - \mu| \ge \lambda\bigr).
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Kesikli toplamdaki mantığın birebir sürekli integral karşılığını kurduk: \((x-\mu)^2 f(x) \ge 0\) olduğundan merkez bölgesini atmak değeri azaltır, sonra \((x-\mu)^2 \ge \lambda^2\) ile alt sınır koyup \(\lambda^2\)'yi dışarı aldık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: λ² >0 ile Bölerek Eşitsizliği Tamamla">
      <p>Her iki durumda da \(\sigma^2 \ge \lambda^2\,\mathbb{P}(|X - \mu| \ge \lambda)\) elde ettik. \(\lambda > 0 \implies \lambda^2 > 0\) olduğu için eşitsizliğin iki tarafını \(\lambda^2\)'ye bölerken yön değişmez:</p>
      \[ \mathbb{P}\bigl(|X - \mu| \ge \lambda\bigr) \le \frac{\sigma^2}{\lambda^2}. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Örneğin \(\lambda = 2\sigma\) için kuyruk olasılığı en fazla \(\frac{\sigma^2}{4\sigma^2} = \frac{1}{4} = 25\%\), \(\lambda = 3\sigma\) için en fazla \(\frac{1}{9} \approx 11{,}1\%\) olur — dağılım ne olursa olsun!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 210" width="720" height="210" role="img" aria-label="Çebişev eşitsizliği kuyruk bölgeleri ve σ²/λ² sınırı grafiği">
      <defs>
        <marker id="k9-m-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text)" />
        </marker>
      </defs>
      <!-- Left: Tail regions |x - mu| >= lambda -->
      <text x="175" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--rwth-blue)">Kuyruk Olasılığı: P(|X − μ| ≥ λ)</text>
      <line x1="25" y1="168" x2="325" y2="168" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-m-ax)" />
      <line x1="175" y1="178" x2="175" y2="38" stroke="var(--border)" stroke-width="1.4" stroke-dasharray="4,3" />
      <!-- Left shaded tail x <= 105 -->
      <path d="M 35,168 C 55,167 78,162 95,146 L 105,134 L 105,168 Z" fill="var(--accent-red)" fill-opacity="0.32" />
      <!-- Right shaded tail x >= 245 -->
      <path d="M 245,168 L 245,134 L 255,146 C 272,162 295,167 315,168 Z" fill="var(--accent-red)" fill-opacity="0.32" />
      <!-- Bell curve -->
      <path d="M 35,167 C 65,165 88,155 112,124 C 132,96 152,52 175,52 C 198,52 218,96 238,124 C 262,155 285,165 315,167" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6" />
      <line x1="105" y1="128" x2="105" y2="168" stroke="var(--accent-red)" stroke-width="1.8" />
      <line x1="245" y1="128" x2="245" y2="168" stroke="var(--accent-red)" stroke-width="1.8" />
      <text x="175" y="185" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">μ</text>
      <text x="105" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">μ − λ</text>
      <text x="245" y="185" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">μ + λ</text>
      <text x="72" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">Kuyruk</text>
      <text x="278" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">Kuyruk</text>
      <text x="175" y="203" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">Kırmızı iki kuyruk alanı toplamı ≤ σ² / λ²</text>

      <!-- Divider -->
      <line x1="355" y1="15" x2="355" y2="200" stroke="var(--border)" stroke-dasharray="5,4" />

      <!-- Right: Chebyshev bound sigma^2/lambda^2 vs lambda/sigma -->
      <text x="538" y="20" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-amber)">Çebişev Üst Sınırı σ²/λ² (Bem. 9.38)</text>
      <!-- Axes: origin at (405, 168), x goes to 690 (scale 65px per sigma), y=1 at 68 (height 100px) -->
      <rect x="405" y="42" width="65" height="126" fill="var(--accent-red)" fill-opacity="0.10" />
      <text x="437" y="57" text-anchor="middle" font-size="9.5" font-weight="800" fill="var(--accent-red)">λ ≤ σ</text>
      <text x="437" y="118" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">Trivial</text>
      <text x="437" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--accent-red)">(≥ 1)</text>
      <line x1="395" y1="168" x2="695" y2="168" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-m-ax)" />
      <line x1="405" y1="178" x2="405" y2="35" stroke="var(--text)" stroke-width="1.5" marker-end="url(#k9-m-ax)" />
      <!-- P = 1 horizontal guide -->
      <line x1="405" y1="68" x2="685" y2="68" stroke="var(--border)" stroke-width="1.3" stroke-dasharray="4,4" />
      <text x="398" y="72" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">1</text>
      <!-- Chebyshev curve 1/k^2: k=1(470,68), k=1.5(502.5,123.6), k=2(535,143), k=2.5(567.5,152), k=3(600,156.9), k=4(665,161.8) -->
      <polyline points="454,42 470,68 486,104 503,123.6 535,143 568,152 600,156.9 665,161.8" fill="none" stroke="var(--accent-amber)" stroke-width="2.8" />
      <!-- Exact Normal tail curve: k=1(470,136.3), k=1.5(503,154.6), k=2(535,163.4), k=3(600,167.7) -->
      <polyline points="405,68 437,106.3 470,136.3 503,154.6 535,163.4 600,167.7 665,168" fill="none" stroke="var(--accent-cyan)" stroke-width="2.4" stroke-dasharray="5,3" />
      <circle cx="470" cy="68" r="4" fill="var(--accent-amber)" />
      <circle cx="535" cy="143" r="3.5" fill="var(--accent-amber)" />
      <circle cx="600" cy="156.9" r="3.5" fill="var(--accent-amber)" />
      <!-- X ticks -->
      <text x="470" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">σ</text>
      <text x="535" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">2σ</text>
      <text x="600" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">3σ</text>
      <text x="665" y="185" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--text)">4σ</text>
      <text x="690" y="185" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">λ</text>
      <!-- Legend -->
      <text x="560" y="90" font-size="10.5" font-weight="800" fill="var(--accent-amber)">── Çebişev: σ²/λ² (2σ → 0,25)</text>
      <text x="560" y="106" font-size="10.5" font-weight="800" fill="var(--accent-cyan)">- - Normal tam kuyruk (2σ → 0,046)</text>
    </svg>
    <div class="diagram-caption">Çebişev sınırı muhafazakârdır ama her dağılımda %100 garantilidir! \(\lambda \le \sigma\) bölgesinde \(\sigma^2/\lambda^2 \ge 1\) olduğu için bilgi vermez.</div>
  </div>
</div>

<!-- ==================== 4. KAP 9.5 UNABHÄNGIGKEIT VON ZV & BSP 9.42 ==================== -->
<div class="card" id="k9-5-unabh">
  <div class="card-header">
    <div>
      <div class="card-title">4. Kap. 9.5 — Rassal Değişkenlerin Bağımsızlığı &amp; Korelasyonsuzluk</div>
    </div>
    <span class="slide-badge">Skript S. 96–98 (PDF s. 98–100) • Bsp. 9.39 – Satz 9.43</span>
  </div>

  <div class="intuition-box">
    <div class="intuition-title">10 Saniyede Sezgi</div>
    <p>Kap. 9.2'de iki olay için tanımladığımız bağımsızlık kuralı şuydu: \(\mathbb{P}(A \cap B) = \mathbb{P}(A)\mathbb{P}(B)\). İki rassal değişken \(X, Y\)'nin bağımsızlığı ise, <em>hangi eşik değerleri \((x,y)\) seçersek seçelim</em> \(\{X \le x\}\) ve \(\{Y \le y\}\) olaylarının hep bağımsız olmasıdır! Yani <strong>ortak dağılım fonksiyonu çarpım şeklinde ayrışır</strong>: \(F_{X,Y}(x,y) = F_X(x)\,F_Y(y)\).</p>
  </div>

  <div class="formula-card">
    <h4>Ortak Dağılım Fonksiyonu &amp; Stokastik Bağımsızlık (Skript S. 96)</h4>
    <p>Aynı \((\Omega, \mathcal{E}, \mathbb{P})\) üzerinde tanımlı \(X, Y\) rassal değişkenlerinin oluşturduğu <span class="de-term" data-tr="Rassal vektör — iki veya daha fazla rassal değişkenin sıralı ikilisi/demeti X = (X, Y).">Zufallsvektor</span> \(\mathbf{X} = (X, Y)\)'nin ortak dağılım fonksiyonu (<span class="de-term" data-tr="Ortak dağılım fonksiyonu — hem X ≤ x hem de Y ≤ y olaylarının birlikte gerçekleşme olasılığı F_{X,Y}(x,y).">gemeinsame Verteilungsfunktion</span>):</p>
    \[ F_{X,Y}(x, y) := \mathbb{P}(X \le x,\, Y \le y) = \mathbb{P}\bigl(\{\omega \in \Omega : X(\omega) \le x \text{ ve } Y(\omega) \le y\}\bigr). \]
    <p>\(X\) ve \(Y\) ancak ve ancak her \((x, y) \in \mathbb{R}^2\) için aşağıdaki eşitlik sağlanırsa <strong>stochastisch unabhängig</strong> (stokastik bağımsız) olur:</p>
    \[ F_{X,Y}(x, y) = F_X(x)\,F_Y(y) \qquad \forall (x, y) \in \mathbb{R}^2. \]
  </div>

  <h4>Beispiel 9.39 (\(\Omega = [0,1]^2\)) &amp; Çarpım Özelliği (Skript S. 97)</h4>
  <p>\(\Omega = [0,1]^2\) üzerinde alan ölçüsü \(\mathbb{P}(d\omega) = ds\,dt\) (Lebesgue ölçüsü, vgl. Bsp. 9.12: \(\Omega = [0,1]^2\) birim karesinde alan ölçüsüyle geometrik bağımsızlık örneği) ve \([0,1]\) üzerinde sürekli \(g, h\) fonksiyonlarıyla \(X(s,t) = g(s)\), \(Y(s,t) = h(t)\) tanımlayalım. \(\{X \le x\}\) yalnızca \(s\)'ye bağlı <strong>dikey şeritlerden</strong>, \(\{Y \le y\}\) ise yalnızca \(t\)'ye bağlı <strong>yatay şeritlerden</strong> oluşur; dikey ve yatay şeritlerin kesişim alanı kenar uzunluklarının çarpımı olduğundan \(X\) ve \(Y\) bağımsızdır! Ayrıca Fubini ile:</p>
  \[ \mathbb{E}(X) = \int_0^1 g(s)\,ds, \qquad \mathbb{E}(Y) = \int_0^1 h(t)\,dt, \qquad \mathbb{E}(XY) = \int_0^1\int_0^1 g(s)h(t)\,ds\,dt = \left(\int_0^1 g(s)\,ds\right)\left(\int_0^1 h(t)\,dt\right) = \mathbb{E}(X)\,\mathbb{E}(Y). \]

  <div class="formula-card">
    <h4>Bağımsız ZV'lerin Altın Sonuçları, Def. 9.40 &amp; Lemma 9.41 (Skript S. 97–98)</h4>
    <p>\(X\) ve \(Y\) stokastik bağımsız ise (genel olarak doğru olmayan!) şu üç anahtar özellik sağlanır:</p>
    <ol>
      <li><strong>Çarpım özelliği (Produkteigenschaft):</strong> \(\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)\).</li>
      <li><strong>Kovaryans sıfırlanır:</strong> \(\operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y) = 0\).</li>
      <li><strong>Varyans toplamsallığı (Lemma 9.35 — varyans kuralları: \(\operatorname{Var}(cX+b) = c^2\operatorname{Var}(X)\) ve \(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X,Y)\)):</strong> \(\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)\).</li>
    </ol>
    <p><strong>Definition 9.40:</strong> \(\operatorname{Cov}(X, Y) = 0\) sağlayan \(X, Y\) rassal değişkenlerine <span class="de-term" data-tr="Korelasyonsuz — kovaryansı sıfır olan (Cov(X,Y) = 0) iki rassal değişken; doğrusal bağımlılık yoktur ama doğrusal olmayan bağımlılık olabilir!">unkorreliert</span> (korelasyonsuz) denir.</p>
    <p><strong>Lemma 9.41:</strong> <strong>Bağımsızlık \(\implies\) Unkorreliertheit.</strong> Ancak tersi (<span class="de-term" data-tr="Tersi / karşıt önerme — Unkorreliertheit ⇒ Bağımsızlık önermesi GENELDE YANLIŞTIR!">Umkehrung</span>) <strong>GEÇERLİ DEĞİLDİR!</strong></p>
  </div>

  <h4>Beispiel 9.42 — Ünlü Karşı-Örnek: \(\Omega = \{1, 2, 3\}\) (Korelasyonsuz ama Bağımlı! Skript S. 98)</h4>
  <p>Laplace olasılık uzayı \(\Omega = \{1, 2, 3\}\) (\(\mathbb{P}(\{1\}) = \mathbb{P}(\{2\}) = \mathbb{P}(\{3\}) = \frac{1}{3}\)) üzerinde \(X\) ve \(Y\)'yi şöyle tanımlayalım:</p>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>\(\omega \in \Omega\)</th><th>\(\mathbb{P}(\{\omega\})\)</th><th>\(X(\omega)\)</th><th>\(Y(\omega)\)</th><th>\(X(\omega) \cdot Y(\omega)\)</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\omega = 1\)</td><td>\(1/3\)</td><td>\(+1\)</td><td>\(0\)</td><td>\(1 \cdot 0 = 0\)</td></tr>
        <tr><td>\(\omega = 2\)</td><td>\(1/3\)</td><td>\(0\)</td><td>\(-1\)</td><td>\(0 \cdot (-1) = 0\)</td></tr>
        <tr><td>\(\omega = 3\)</td><td>\(1/3\)</td><td>\(-1\)</td><td>\(0\)</td><td>\((-1) \cdot 0 = 0\)</td></tr>
      </tbody>
    </table>
  </div>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Korelasyonsuz Olduklarını (Cov(X,Y) = 0) Göster">
      <p>Her \(\omega \in \{1, 2, 3\}\) temel olayının olasılığı \(\frac{1}{3}\) olduğundan tüm beklenen değerleri terim terim yazıp toplayalım:</p>
      \[
        \begin{aligned}
          \mathbb{E}(X) &= \sum_{\omega=1}^3 X(\omega)\,\mathbb{P}(\{\omega\}) = (+1)\cdot\frac{1}{3} + 0\cdot\frac{1}{3} + (-1)\cdot\frac{1}{3} = \frac{1 + 0 - 1}{3} = 0, \\
          \mathbb{E}(Y) &= \sum_{\omega=1}^3 Y(\omega)\,\mathbb{P}(\{\omega\}) = 0\cdot\frac{1}{3} + (-1)\cdot\frac{1}{3} + 0\cdot\frac{1}{3} = -\frac{1}{3}, \\
          \mathbb{E}(XY) &= \sum_{\omega=1}^3 X(\omega)Y(\omega)\,\mathbb{P}(\{\omega\}) = 0\cdot\frac{1}{3} + 0\cdot\frac{1}{3} + 0\cdot\frac{1}{3} = 0.
        \end{aligned}
      \]
      <p>Dolayısıyla Bem. 9.36 (kovaryans tanımı ve kaydırma formülü: \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\)) ile kovaryans:</p>
      \[ \operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y) = 0 - 0 \cdot \left(-\frac{1}{3}\right) = 0 - 0 = 0. \]
      <p>Yani \(X\) ve \(Y\) <strong>unkorreliert</strong> (korelasyonsuzdur)!</p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> \(\mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)\) eşitliğinin sıfıra eşit olarak sağlandığını her temel olayı tek tek yerine koyarak kanıtladık.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Bağımsız OLMADIKLARINI Tek Bir Noktada Çürüt">
      <p>\((x, y) = (-1, -1)\) noktasında her bir olayı \(\Omega = \{1, 2, 3\}\) içindeki elemanlarına bakarak tek tek belirleyelim:</p>
      <ul>
        <li>\(X(1) = +1 > -1,\; X(2) = 0 > -1,\; X(3) = -1 \le -1 \implies \{X \le -1\} = \{3\} \implies F_X(-1) = \mathbb{P}(\{3\}) = \frac{1}{3}\).</li>
        <li>\(Y(1) = 0 > -1,\; Y(2) = -1 \le -1,\; Y(3) = 0 > -1 \implies \{Y \le -1\} = \{2\} \implies F_Y(-1) = \mathbb{P}(\{2\}) = \frac{1}{3}\).</li>
        <li>Kenar dağılımların çarpımı: \(F_X(-1)\,F_Y(-1) = \frac{1}{3} \cdot \frac{1}{3} = \frac{1}{9}\).</li>
        <li>Ortak olay: \(\{X \le -1 \text{ ve } Y \le -1\} = \{X \le -1\} \cap \{Y \le -1\} = \{3\} \cap \{2\} = \emptyset \implies F_{X,Y}(-1, -1) = \mathbb{P}(\emptyset) = 0\)!</li>
      </ul>
      \[ F_{X,Y}(-1, -1) = 0 \neq \frac{1}{9} = F_X(-1)\,F_Y(-1) \implies \textbf{X ve Y bağımsız DEĞİLDİR!} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Bağımsızlık <em>tüm</em> \((x,y)\in\mathbb{R}^2\) için sağlanmak zorundadır; tek bir \((x,y)\) noktasında eşitliğin bozulması bağımsızlığı çürütmeye yeter! (Sezgisel olarak: \(Y=-1\) olduğunu biliyorsan \(\omega=2\) demektir, yani \(X\)'in kesinlikle \(0\) olduğunu bilirsin — tam bağımlılık!)</div>
    </div>
  </div>

  <div class="formula-card">
    <h4>Satz 9.43 — Kesikli Durumda Bağımsızlık Kriteri (Skript S. 98)</h4>
    <p>Değer kümeleri \(\{x_0, x_1, \dots\}\) ve \(\{y_0, y_1, \dots\}\) olan kesikli \(X, Y\) rassal değişkenleri ancak ve ancak tüm \(k, \ell = 0, 1, \dots\) için aşağıdaki eşitlik sağlanırsa stokastik bağımsızdır:</p>
    \[ \mathbb{P}(X = x_k,\; Y = y_\ell) = \mathbb{P}(X = x_k)\,\mathbb{P}(Y = y_\ell). \]
    <p>Çarpımın beklenen değeri \(\mathbb{E}(XY) = \sum_{k, \ell} x_k y_\ell \mathbb{P}(X = x_k, Y = y_\ell)\) olduğundan, bağımsızlık hâlinde çift toplam iki ayrı toplamın çarpımına ayrışır:</p>
    \[ \mathbb{E}(XY) = \sum_{k, \ell} x_k y_\ell \mathbb{P}(X = x_k)\mathbb{P}(Y = y_\ell) = \left(\sum_k x_k \mathbb{P}(X = x_k)\right)\left(\sum_\ell y_\ell \mathbb{P}(Y = y_\ell)\right) = \mathbb{E}(X)\,\mathbb{E}(Y). \]
  </div>
</div>

<!-- ==================== 5. ABSOLUT-STETIGE ZUFALLSVEKTOREN, RANDDICHTEN & BSP 9.48 ==================== -->
<div class="card" id="k9-5-2d">
  <div class="card-header">
    <div>
      <div class="card-title">5. Mutlak Sürekli Rassal Vektörler, Randdichten &amp; 2B Normal Dağılım</div>
    </div>
    <span class="slide-badge">Skript S. 98–100 (PDF s. 100–102) • Def. 9.44 – Bsp. 9.48</span>
  </div>

  <div class="formula-card">
    <h4>Definition 9.44, Satz 9.45 &amp; Bemerkung 9.46 (Skript S. 98–99)</h4>
    <p><strong>Definition 9.44:</strong> Bir \((X, Y)\) rassal vektörü, negatif olmayan integrallenebilir bir <strong>ortak yoğunluk</strong> \(f_{X,Y}: \mathbb{R}^2 \to [0, \infty)\) ile</p>
    \[ F_{X,Y}(x, y) = \int_{-\infty}^{x} \int_{-\infty}^{y} f_{X,Y}(s, t)\,ds\,dt \qquad \text{ve zorunlu normalizasyon} \qquad \int_{\mathbb{R}^2} f_{X,Y}(x, y)\,dx\,dy = 1 \]
    <p>koşulunu sağlıyorsa <strong>absolut-stetig</strong> (mutlak sürekli) adını alır.</p>
    <p><strong>Satz 9.45:</strong> \((X, Y)\) ortak yoğunluğu \(f = f_{X,Y}\)'ye sahipse:</p>
    <ol>
      <li><strong><span class="de-term" data-tr="Kenar (marjinal) yoğunluklar — ortak 2B yoğunluğu diğer değişken üzerinden (-∞, +∞) integre ederek elde edilen tek değişkenli yoğunluklar f_X ve f_Y.">Randdichten</span>:</strong> \(X\) ve \(Y\) de mutlak süreklidir ve yoğunlukları diğer değişkeni tüm \(\mathbb{R}\) boyunca "integre edip yok ederek" bulunur:
        \[ f_X(x) := \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dy, \qquad f_Y(y) := \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dx. \]
        <em>(Kanıt: \(F_X(x) = \mathbb{P}(X \le x, Y < \infty) = \int_{-\infty}^x \bigl(\int_{-\infty}^\infty f_{X,Y}(s,t)\,dt\bigr)\,ds = \int_{-\infty}^x f_X(s)\,ds\).)</em>
      </li>
      <li><strong>Sürekli Bağımsızlık Kriteri:</strong> \(X\) ve \(Y\) ancak ve ancak tüm \(x, y \in \mathbb{R}\) için:
        \[ f_{X,Y}(x, y) = f_X(x)\,f_Y(y) \]
        sağlanırsa stokastik bağımsızdır! <em>(Geri yön: iki taraflı integral al \(\implies F_{X,Y}=F_X F_Y\); ileri yön: \(F_{X,Y} \in C^2\) ise \(x\) ve \(y\)'ye göre kısmi türev \(\partial_x \partial_y F_{X,Y} = f_{X,Y} = F_X'(x) F_Y'(y) = f_X(x) f_Y(y)\).)</em>
      </li>
    </ol>
    <p><strong>Bemerkung 9.46:</strong> Bağımsız ve yoğunluklu \(X, Y\)'nin oluşturduğu \((X,Y)\) daima \(f_{X,Y} = f_X f_Y\) ortak yoğunluğuna sahiptir. <em>Ancak</em> \(X\) ve \(Y\) ayrı ayrı mutlak sürekli olup <strong>bağımsız değillerse</strong>, \((X,Y)\)'nin 2B yoğunluğu olmak zorunda değildir! (Örnek: \(X \sim \mathcal{N}(0,1)\) ve \(Y = X\) alırsak tüm olasılık 2B düzlemde alanı \(0\) olan \(y = x\) doğrusunda yoğunlaşır; 2B yoğunluk yoktur.) Ayrıca ortak yoğunluk varsa:</p>
    \[ \mathbb{E}(XY) = \int_{-\infty}^{\infty} \int_{-\infty}^{\infty} x y\, f_{X,Y}(x, y)\,dx\,dy. \]
  </div>

  <h4>Beispiel 9.47 — Bağımsız 2B Standart Normal Dağılım (Skript S. 99)</h4>
  <p>\(X, Y \sim \mathcal{N}(0,1)\) bağımsız ise Satz 9.45(ii) (sürekli bağımsızlık kriteri: \(X, Y\text{ bağımsız} \iff f_{X,Y}(x,y) = f_X(x)\,f_Y(y)\)) / Bem. 9.46 (bağımsız yoğunluklu \(X,Y\) için \(f_{X,Y}=f_X f_Y\) daima vardır; bağımlıysa ortak yoğunluk olmayabilir (ör. \(Y=X\))) ile ortak yoğunluk:</p>
  \[ f_{X,Y}(x, y) = f_X(x)\,f_Y(y) = \left(\frac{1}{\sqrt{2\pi}} e^{-\frac{x^2}{2}}\right)\left(\frac{1}{\sqrt{2\pi}} e^{-\frac{y^2}{2}}\right) = \frac{1}{2\pi} \exp\!\left(-\frac{x^2 + y^2}{2}\right). \]
  <p>Üstteki \(x^2 + y^2\) yalnızca orijine uzaklığın karesine bağlıdır \(\implies\) eş-yoğunluk eğrileri <strong>tam dairelerdir</strong>!</p>

  <h4>Beispiel 9.48 — Korelasyonlu 2B Normal Dağılım (\(0 \le \rho < 1\), Skript S. 100)</h4>
  <p>RWTH Klausur'larının yıldız sorusuna geldik! \(0 \le \rho < 1\) sabit parametresi için \((X, Y)\) rassal vektörü şu 2B ortak yoğunluğa sahip olsun:</p>
  <div class="formula-card">
    \[ f_{X,Y}(x, y) = \frac{1}{2\pi\sqrt{1 - \rho^2}} \exp\!\left(-\frac{x^2 - 2\rho x y + y^2}{2(1 - \rho^2)}\right) \qquad \forall (x, y) \in \mathbb{R}^2. \]
  </div>
  <p>Hedefimiz: <strong>(1)</strong> Kenar yoğunluklar \(f_X(x)\) ve \(f_Y(y)\)'nin her \(0 \le \rho < 1\) için standart normal \(\mathcal{N}(0,1)\) olduğunu tam kareye tamamlamayla (<span class="de-term" data-tr="Tam kareye tamamlama — bir ifadeyi (y − ρx)² + kalan biçimine dönüştürme cebirsel tekniği.">quadratische Ergänzung</span>) kanıtlamak; <strong>(2)</strong> \(X\) ve \(Y\)'nin yalnızca \(\rho = 0\) iken bağımsız olduğunu göstermek; <strong>(3)</strong> \(\mathbb{E}(XY) = \operatorname{Cov}(X,Y) = \rho\) eşitliğini adım adım hesaplamak!</p>

  <div class="stepper">
    <div class="step-item" data-step-title="Adım 1: Randdichte fₓ(x) İntegralini Yaz">
      <p>Satz 9.45(i) (kenar yoğunluklar: \(f_X(x) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dy\) ve \(f_Y(y) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dx\)) gereği \(f_X(x)\)'i bulmak için \(y\) değişkenini \(-\infty\)'dan \(+\infty\)'a integre ederiz (bu integral sırasında \(x\) bir <strong>sabit</strong> gibi davranır!):</p>
      \[ f_X(x) = \int_{-\infty}^{\infty} f_{X,Y}(x, y)\,dy = \frac{1}{2\pi\sqrt{1 - \rho^2}} \int_{-\infty}^{\infty} \exp\!\left(-\frac{x^2 - 2\rho x y + y^2}{2(1 - \rho^2)}\right) dy. \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegrasyon değişkeni \(y\) olduğu için, üssün payındaki ifadeyi \(y\)'ye bağlı bir tam kare + yalnızca \(x\)'e bağlı bir sabit biçimine dönüştürmemiz gerekiyor.</div>
    </div>
    <div class="step-item" data-step-title="Adım 2: Payı y'ye Göre Tam Kareye Tamamla (Quadratische Ergänzung)">
      <p>Üssün payındaki \(y^2 - 2\rho x y + x^2\) ifadesini \(y\) cinsinden tam kareye tamamlayalım: \(y\)'nin katsayısı \(-2\rho x\)'tir; bunun yarısı \(-\rho x\) ve karesi \((-\rho x)^2 = \rho^2 x^2\) olur. Dolayısıyla ifadeye \(\rho^2 x^2\) ekleyip çıkararak \((y - \rho x)^2 = y^2 - 2\rho x y + \rho^2 x^2\) karesini kurar, kalan \(x^2 - \rho^2 x^2\) terimlerini \(x^2\) ortak parantezine alırız:</p>
      \[
        \begin{aligned}
          x^2 - 2\rho x y + y^2
          &= y^2 - 2\rho x y + \underbrace{\rho^2 x^2 - \rho^2 x^2}_{=\, 0} + x^2 \\
          &= \bigl(y^2 - 2\rho x y + \rho^2 x^2\bigr) + \bigl(x^2 - \rho^2 x^2\bigr) \\
          &= (y - \rho x)^2 + (1 - \rho^2)x^2.
        \end{aligned}
      \]
      <p>Şimdi bu ifadeyi paydadaki \(2(1 - \rho^2)\) ile bölüp kesri iki parçaya ayıralım (önündeki eksi işaretini her iki kesre dağıtıyoruz!):</p>
      \[
        \begin{aligned}
          -\frac{x^2 - 2\rho x y + y^2}{2(1 - \rho^2)}
          &= -\frac{(y - \rho x)^2 + (1 - \rho^2)x^2}{2(1 - \rho^2)} \\
          &= -\frac{(y - \rho x)^2}{2(1 - \rho^2)} - \frac{\cancel{(1 - \rho^2)}\,x^2}{2\cancel{(1 - \rho^2)}}
          = -\frac{1}{2}x^2 - \frac{(y - \rho x)^2}{2(1 - \rho^2)}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Mucizevi sadeleşme tam burada gerçekleşti! \((1 - \rho^2)\) çarpanı \(x^2\)'nin önünden tamamen sadeleşti ve \(y\)'den bağımsız saf \(-\frac{1}{2}x^2\) terimi ortaya çıktı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 3: e⁻ˣ²/² Çarpanını y-İntegralinin Dışına Çıkar">
      <p>Üstel kural \(\exp(A + B) = \exp(A)\cdot\exp(B)\) ile üsteli iki çarpana bölelim: \(\exp\!\left(-\frac{1}{2}x^2 - \frac{(y-\rho x)^2}{2(1-\rho^2)}\right) = e^{-\frac{1}{2}x^2} \cdot \exp\!\left(-\frac{(y-\rho x)^2}{2(1-\rho^2)}\right)\). \(e^{-x^2/2}\) terimi \(y\)'ye bağlı olmadığı için \(y\)-integralinin dışına çıkar! Ön katsayıyı da \(\frac{1}{2\pi} = \frac{1}{\sqrt{2\pi}}\cdot\frac{1}{\sqrt{2\pi}}\) diye paylaştıralım:</p>
      \[
        \begin{aligned}
          f_X(x)
          &= \frac{1}{2\pi\sqrt{1 - \rho^2}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}x^2} \cdot \exp\!\left(-\frac{(y - \rho x)^2}{2(1 - \rho^2)}\right) dy \\
          &= \frac{1}{\sqrt{2\pi}} e^{-\frac{1}{2}x^2} \cdot \underbrace{\frac{1}{\sqrt{2\pi}\sqrt{1 - \rho^2}} \int_{-\infty}^{\infty} \exp\!\left(-\frac{(y - \rho x)^2}{2(1 - \rho^2)}\right) dy}_{I(x)}.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İntegralin içindeki fonksiyonu tanımaya başladık: bu, ortalaması \(\mu = \rho x\) ve standart sapması \(\sigma = \sqrt{1 - \rho^2}\) olan bir Normal yoğunluktur!</div>
    </div>
    <div class="step-item" data-step-title="Adım 4: u = (y − ρx)/√(1−ρ²) Substitüsyonu ile I(x) = 1 Kanıtı">
      <p>\(0 \le \rho < 1\) olduğundan \(1 - \rho^2 > 0\) ve \(\sqrt{1 - \rho^2} > 0\)'dır. \(x\) sabitken şu doğrusal değişken dönüşümünü yapalım:</p>
      \[ u := \frac{y - \rho x}{\sqrt{1 - \rho^2}} \iff y = \rho x + \sqrt{1 - \rho^2}\,u \implies \frac{dy}{du} = \sqrt{1 - \rho^2} \implies dy = \sqrt{1 - \rho^2}\,du. \]
      <p>Ayrıca \(\frac{(y - \rho x)^2}{2(1 - \rho^2)} = \frac{1}{2}\left(\frac{y - \rho x}{\sqrt{1 - \rho^2}}\right)^2 = \frac{1}{2}u^2\) ve \(\sqrt{1 - \rho^2} > 0\) olduğundan \(y \to \pm\infty \implies u \to \pm\infty\) (sınırlar değişmez). \(I(x)\) integraline yerleştirelim:</p>
      \[
        \begin{aligned}
          I(x)
          &= \frac{1}{\sqrt{2\pi}\cancel{\sqrt{1 - \rho^2}}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}u^2}\,\cancel{\sqrt{1 - \rho^2}}\,du \\
          &= \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} e^{-\frac{1}{2}u^2}\,du = 1.
        \end{aligned}
      \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Substitüsyon Jacobian'ı \(\sqrt{1 - \rho^2}\) paydadaki kök ifadesini tam götürdü ve geriye değeri \(1\) olan standart Gauß integrali kaldı!</div>
    </div>
    <div class="step-item" data-step-title="Adım 5: Sonuç — Her ρ İçin N(0,1) Kenarlar, Yalnızca ρ = 0 İçin Bağımsızlık!">
      <p>\(I(x) = 1\) olduğundan \(f_X(x)\) şöyle elde edilir; ortak yoğunluk \(x\) ve \(y\)'ye göre tamamen simetrik olduğundan (\(x\) ile \(y\)'nin yerini değiştirince \(f_{X,Y}\) değişmez!) \(f_Y(y)\) de aynı formüldür:</p>
      \[ f_X(x) = \frac{1}{\sqrt{2\pi}} e^{-\frac{1}{2}x^2}, \qquad f_Y(y) = \frac{1}{\sqrt{2\pi}} e^{-\frac{1}{2}y^2} \implies X, Y \sim \mathcal{N}(0, 1). \]
      <p>Şimdi Satz 9.45(ii) (sürekli bağımsızlık kriteri: \(X, Y\text{ bağımsız} \iff f_{X,Y}(x,y) = f_X(x)\,f_Y(y)\)) bağımsızlık koşulunu kontrol edelim: \(f_X(x)f_Y(y) = \frac{1}{2\pi}\exp\left(-\frac{x^2+y^2}{2}\right)\). Bu çarpımın \(f_{X,Y}(x,y)\)'ye her \((x,y)\)'de eşit olması gerekir; özellikle \((x, y) = (0, 0)\) koyalım:</p>
      \[ f_{X,Y}(0, 0) = f_X(0)\,f_Y(0) \iff \frac{1}{2\pi\sqrt{1 - \rho^2}} = \frac{1}{2\pi} \iff \sqrt{1 - \rho^2} = 1 \iff 1 - \rho^2 = 1 \iff \boxed{\rho = 0.} \]
      <p>Tersine \(\rho = 0\) iken \(f_{X,Y}(x,y) = \frac{1}{2\pi}\exp(-\frac{x^2+y^2}{2}) = f_X(x)f_Y(y)\) her \((x,y)\)'de sağlanır! Sonuç: <strong>\(X\) ve \(Y\) ancak ve ancak \(\rho = 0\) iken bağımsızdır!</strong></p>
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> İki değişkenin kenar yoğunlukları aynı \(\mathcal{N}(0,1)\) olsa bile ortak dağılımları \(\rho\)'ya göre bambaşka (bağımlı) olabilir; bu yüzden marjinal dağılımlar ortak dağılımı tek başına belirlemez!</div>
    </div>
    <div class="step-item" data-step-title="Adım 6: E(XY) = ρ ve Cov(X,Y) = ρ Hesabı (Adım Adım)">
      <p>Bem. 9.46 (bağımsız yoğunluklu \(X,Y\) için \(f_{X,Y}=f_X f_Y\) daima vardır; bağımlıysa ortak yoğunluk olmayabilir (ör. \(Y=X\))) gereği \(\mathbb{E}(XY) = \int_{-\infty}^\infty \int_{-\infty}^\infty x y\, f_{X,Y}(x,y)\,dy\,dx\). Adım 2–3'te bulduğumuz tam kare ayrışımını \(f_{X,Y}(x,y) = f_X(x)\cdot\frac{1}{\sqrt{2\pi}\sqrt{1-\rho^2}}\exp\!\left(-\frac{(y-\rho x)^2}{2(1-\rho^2)}\right)\) yerine koyup, içteki \(y\)-integralinde yine \(u = \frac{y-\rho x}{\sqrt{1-\rho^2}}\) (\(y = \rho x + \sqrt{1-\rho^2}\,u\), \(dy = \sqrt{1-\rho^2}\,du\)) dönüşümünü yapalım:</p>
      \[
        \begin{aligned}
          \mathbb{E}(XY)
          &= \int_{-\infty}^{\infty} x\, f_X(x) \left(\frac{1}{\sqrt{2\pi}\sqrt{1 - \rho^2}} \int_{-\infty}^{\infty} y\,\exp\!\left(-\frac{(y - \rho x)^2}{2(1 - \rho^2)}\right) dy\right) dx \\
          &= \int_{-\infty}^{\infty} x\, f_X(x) \left(\frac{1}{\sqrt{2\pi}\cancel{\sqrt{1 - \rho^2}}} \int_{-\infty}^{\infty} \bigl(\rho x + \sqrt{1 - \rho^2}\,u\bigr)\,e^{-\frac{1}{2}u^2}\,\cancel{\sqrt{1 - \rho^2}}\,du\right) dx \\
          &= \int_{-\infty}^{\infty} x\, f_X(x) \Biggl(\rho x \underbrace{\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} e^{-\frac{1}{2}u^2}\,du}_{=\, 1} + \sqrt{1 - \rho^2}\underbrace{\frac{1}{\sqrt{2\pi}}\int_{-\infty}^{\infty} u\,e^{-\frac{1}{2}u^2}\,du}_{=\, 0 \text{ (tek fonksiyon!)}}\Biggr) dx \\
          &= \int_{-\infty}^{\infty} x\, f_X(x) \cdot (\rho x)\,dx
          = \rho \int_{-\infty}^{\infty} x^2 f_X(x)\,dx
          = \rho\,\mathbb{E}(X^2).
        \end{aligned}
      \]
      <p>Adım 5'ten \(X \sim \mathcal{N}(0, 1)\) olduğu için \(\mathbb{E}(X) = 0\) ve \(\operatorname{Var}(X) = 1\), dolayısıyla \(\mathbb{E}(X^2) = \operatorname{Var}(X) + \mathbb{E}(X)^2 = 1 + 0^2 = 1\) (ve \(Y \sim \mathcal{N}(0,1) \implies \mathbb{E}(Y) = 0\)). Sonuç olarak:</p>
      \[ \mathbb{E}(XY) = \rho \cdot 1 = \boxed{\rho} \qquad \text{ve} \qquad \operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y) = \rho - 0 \cdot 0 = \boxed{\rho.} \]
      <div class="why-note"><strong>Bu adımda ne yaptık ve neden?</strong> Aynı tam kareye tamamlama ve \(u = (y-\rho x)/\sqrt{1-\rho^2}\) dönüşümünü \(\mathbb{E}(XY)\) integraline de uygulayarak \(\rho\) parametresinin tam olarak \(X\) ile \(Y\)'nin kovaryansı (ve standart sapmalar \(1\) olduğundan korelasyonu) olduğunu sıfırdan kanıtladık!</div>
    </div>
  </div>

  <div class="diagram-box">
    <svg viewBox="0 0 720 235" width="720" height="235" role="img" aria-label="Bsp 9.48 2D Normal dağılım eş-yoğunluk eğrileri rho=0 dairesel vs rho=0.8 eliptik ve özdeş N(0,1) kenar yoğunlukları">
      <defs>
        <marker id="k9-n-ax" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
          <path d="M0,0.5 L6,3.5 L0,6.5 Z" fill="var(--text-muted)" />
        </marker>
      </defs>
      <!-- Left panel: rho = 0 (Independent) -->
      <text x="175" y="19" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-green)">ρ = 0 (Bağımsız: Daireler)</text>
      <!-- Axes center (165, 115) -->
      <line x1="70" y1="115" x2="265" y2="115" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k9-n-ax)" />
      <line x1="165" y1="190" x2="165" y2="34" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k9-n-ax)" />
      <text x="262" y="129" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">x</text>
      <text x="174" y="42" font-size="11" font-weight="700" fill="var(--text)">y</text>
      <!-- Concentric circles -->
      <circle cx="165" cy="115" r="56" fill="var(--accent-green)" fill-opacity="0.08" stroke="var(--accent-green)" stroke-width="1.4" stroke-dasharray="4,3" />
      <circle cx="165" cy="115" r="37" fill="var(--accent-green)" fill-opacity="0.14" stroke="var(--accent-green)" stroke-width="1.8" />
      <circle cx="165" cy="115" r="18" fill="var(--accent-green)" fill-opacity="0.24" stroke="var(--accent-green)" stroke-width="2.2" />
      <!-- Bottom marginal f_X ~ N(0,1) -->
      <path d="M 95,212 C 115,211 130,206 142,193 C 150,184 157,177 165,177 C 173,177 180,184 188,193 C 200,206 215,211 235,212" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="242" y="212" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">fₓ ~ N(0,1)</text>
      <!-- Left marginal f_Y ~ N(0,1) -->
      <path d="M 62,172 C 61,154 56,141 44,132 C 36,125 30,120 30,115 C 30,110 36,105 44,98 C 56,89 61,76 62,58" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="46" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">f_Y ~ N(0,1)</text>
      <text x="175" y="229" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-green)">f_{X,Y} = fₓ · f_Y ✓</text>

      <!-- Divider -->
      <line x1="360" y1="14" x2="360" y2="225" stroke="var(--border)" stroke-dasharray="5,4" />

      <!-- Right panel: rho = 0.8 (Correlated, NOT independent!) -->
      <text x="545" y="19" text-anchor="middle" font-size="12.5" font-weight="800" fill="var(--accent-purple)">ρ = 0,8 (Bağımlı: Eğik Elipsler)</text>
      <!-- Axes center (535, 115) -->
      <line x1="440" y1="115" x2="635" y2="115" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k9-n-ax)" />
      <line x1="535" y1="190" x2="535" y2="34" stroke="var(--text-muted)" stroke-width="1.3" marker-end="url(#k9-n-ax)" />
      <text x="632" y="129" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">x</text>
      <text x="544" y="42" font-size="11" font-weight="700" fill="var(--text)">y</text>
      <!-- Tilted ellipses at -45 deg (y=x axis in SVG has -45 deg!) -->
      <g transform="translate(535,115) rotate(-45)">
        <ellipse cx="0" cy="0" rx="70" ry="26" fill="var(--accent-purple)" fill-opacity="0.09" stroke="var(--accent-purple)" stroke-width="1.5" stroke-dasharray="4,3" />
        <ellipse cx="0" cy="0" rx="47" ry="17" fill="var(--accent-purple)" fill-opacity="0.16" stroke="var(--accent-purple)" stroke-width="1.9" />
        <ellipse cx="0" cy="0" rx="23" ry="8.5" fill="var(--accent-purple)" fill-opacity="0.28" stroke="var(--accent-purple)" stroke-width="2.2" />
      </g>
      <!-- Identical bottom marginal f_X ~ N(0,1) -->
      <path d="M 465,212 C 485,211 500,206 512,193 C 520,184 527,177 535,177 C 543,177 550,184 558,193 C 570,206 585,211 605,212" fill="none" stroke="var(--rwth-blue)" stroke-width="2.2" />
      <text x="612" y="212" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">Aynı fₓ ~ N(0,1)!</text>
      <!-- Identical left marginal f_Y ~ N(0,1) -->
      <path d="M 432,172 C 431,154 426,141 414,132 C 406,125 400,120 400,115 C 400,110 406,105 414,98 C 426,89 431,76 432,58" fill="none" stroke="var(--accent-cyan)" stroke-width="2.2" />
      <text x="416" y="49" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-cyan)">Aynı f_Y!</text>
      <text x="545" y="229" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">f_{X,Y} ≠ fₓ · f_Y (Bağımsız DEĞİL ✗)</text>
    </svg>
    <div class="diagram-caption">Beispiel 9.48 (korelasyonlu 2B normal dağılım: kenarları \(\mathcal{N}(0,1)\), \(\operatorname{Cov}(X,Y) = \rho\), bağımsızlık \(\iff \rho = 0\)) görselleştirmesi: \(\rho = 0\)'dan \(\rho = 0{,}8\)'e geçince eş-yoğunluk eğrileri \(y = x\) ekseni boyunca sıkışıp elipse dönüşür, ama \(x\) ve \(y\) eksenlerine düşen gölgeler (Randdichten \(f_X, f_Y\)) birebir aynı \(\mathcal{N}(0,1)\) olarak kalır!</div>
  </div>

  <div class="trap-box">
    <div class="trap-title">Klausur Tuzağı: Kenar Dağılımlar Ortak Dağılımı Belirlemez &amp; Destek Bölgesi Kontrolü!</div>
    <ul>
      <li><strong>Aynı kenarlar \(\neq\) bağımsızlık:</strong> Bsp. 9.48 (korelasyonlu 2B normal dağılım: kenarları \(\mathcal{N}(0,1)\), \(\operatorname{Cov}(X,Y) = \rho\), bağımsızlık \(\iff \rho = 0\)) bunun en çarpıcı kanıtıdır — hem \(\rho = 0\) hem \(\rho = 0{,}9\) için \(X, Y \sim \mathcal{N}(0,1)\), ama bağımsızlık yalnızca \(\rho = 0\)'da vardır!</li>
      <li><strong>Dikdörtgen olmayan destek \(\implies\) anında bağımlı:</strong> Bir 2B yoğunluğun sıfırdan farklı olduğu bölge eksenlere paralel bir dikdörtgen değilse (ör. üçgen \(0 \le y \le x \le 1\) veya disk \(x^2 + y^2 \le 1\)), \(X\) ve \(Y\) <em>asla</em> bağımsız olamaz!</li>
      <li><strong>Korelasyonsuz \(\neq\) Bağımsız:</strong> \(\operatorname{Cov}(X,Y) = 0\) bulduğun anda "bağımsızdır" deme (Bsp. 9.42 — \(\Omega=\{1,2,3\}\) karşı-örneği: \(\operatorname{Cov}(X,Y)=0\) (korelasyonsuz) ama bağımlı! — karşı-örneği!); bağımsızlık için mutlaka \(F_{X,Y} = F_X F_Y\) (veya \(f_{X,Y} = f_X f_Y\)) kanıtlanmalıdır!</li>
    </ul>
  </div>

  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>Özellik / Kavram</th><th>Kesikli Durum</th><th>Mutlak Sürekli Durum</th><th>Bağımsızlık Hâlinde</th></tr>
      </thead>
      <tbody>
        <tr><td>\(\mathbb{E}(X)\)</td><td>\(\sum_k x_k \mathbb{P}(X = x_k)\)</td><td>\(\int_{\mathbb{R}} x f_X(x)\,dx\)</td><td>Daima lineer: \(\mathbb{E}(X+cY)=\mathbb{E}(X)+c\mathbb{E}(Y)\)</td></tr>
        <tr><td>\(\operatorname{Var}(X)\)</td><td>\(\sum_k x_k^2 p_k - \mathbb{E}(X)^2\)</td><td>\(\int_{\mathbb{R}} x^2 f_X(x)\,dx - \mathbb{E}(X)^2\)</td><td>\(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)\)</td></tr>
        <tr><td>\(\mathbb{E}(XY)\)</td><td>\(\sum_{k,\ell} x_k y_\ell \mathbb{P}(X=x_k, Y=y_\ell)\)</td><td>\(\iint_{\mathbb{R}^2} xy\, f_{X,Y}(x,y)\,dx\,dy\)</td><td>\(\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)\) (\(\operatorname{Cov}=0\))</td></tr>
        <tr><td>Bağımsızlık testi</td><td>\(\mathbb{P}(X=x_k, Y=y_\ell) = p_X(x_k)p_Y(y_\ell)\)</td><td>\(f_{X,Y}(x,y) = f_X(x)\,f_Y(y)\)</td><td>Daima \(\implies \operatorname{Cov}(X,Y) = 0\) (tersi yanlış!)</td></tr>
      </tbody>
    </table>
  </div>
</div>

<!-- ==================== LAB 8 MOUNT ==================== -->
<div class="card" id="k9-lab8">
  <div class="card-header">
    <div>
      <div class="card-title">İnteraktif Laboratuvar 8 — Çebişev Eşitsizliği &amp; 2B Korelasyonlu Normal Dağılım</div>
    </div>
    <span class="slide-badge">Canlı SVG Simülasyonu</span>
  </div>
  <p><strong>Sekme A:</strong> \(\sigma\) ve \(\lambda\) kaydırıcılarıyla Normal \(\mathcal{N}(0,\sigma^2)\) dağılımının gerçek kuyruk olasılığı \(\mathbb{P}(|X|\ge\lambda)\) ile Çebişev üst sınırı \(\sigma^2/\lambda^2\)'yi anlık karşılaştır. <strong>Sekme B:</strong> Bsp. 9.48'de (korelasyonlu 2B normal dağılım: kenarları \(\mathcal{N}(0,1)\), \(\operatorname{Cov}(X,Y) = \rho\), bağımsızlık \(\iff \rho = 0\)) \(\rho \in [0, 0{,}92]\) korelasyonunu artırırken eş-yoğunluk elipslerinin nasıl büküldüğünü ve kenar yoğunlukların \(f_X, f_Y \sim \mathcal{N}(0,1)\) nasıl sabit kaldığını canlı izle!</p>
  <div id="lab-hm3-cheb-2dnorm" class="lab-mount"></div>
</div>

<!-- ==================== SORU TİPLERİ & 1'E 1 PRATİKLER (KAP 9.4-9.5) ==================== -->
<div class="rezept-box" id="k9-m-st1">
  <div class="rezept-title">Soru Tipi 1 (\(\mathbb{E}(X)\), \(\operatorname{Var}(X)\) Verschiebungssatz, Lineer Dönüşüm &amp; Tschebyschew) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Bir yoğunluk/olasılık tablosu verilip \(\mathbb{E}(X)\), \(\operatorname{Var}(X)\), \(Y = aX + b\)'nin momentleri veya "bir sapmanın olasılığı için Çebişev üst sınırı / en az kaç örneklem gerekir?" sorulur.</p>
  <ol>
    <li><strong>Momentleri Verschiebungssatz ile Hesapla:</strong> Önce \(\mathbb{E}(X)\), sonra \(\mathbb{E}(X^2)\); ardından \(\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2\) (mutlaka \(\ge 0\) kontrolü yap!).</li>
    <li><strong>Lineer Dönüşüm \(Y = aX + b\):</strong> \(\mathbb{E}(Y) = a\mathbb{E}(X) + b\) ama \(\operatorname{Var}(Y) = a^2\operatorname{Var}(X)\) (\(b\) düşer, \(a\)'nın karesi alınır!).</li>
    <li><strong>Çebişev Eşitsizliği:</strong> Önce olayı \(\{|X - \mu| \ge \lambda\}\) (veya karşıtı \(\{|X - \mu| < \lambda\}\)) biçimine getir, \(\lambda\) mesafesini doğru oku ve \(\mathbb{P}(|X-\mu| \ge \lambda) \le \frac{\sigma^2}{\lambda^2}\) uygula (sonucun \(< 1\) çıktığını kontrol et!).</li>
  </ol>
</div>

<div class="practice-card" id="k9-m-p1">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 1 (ST 1) — Tekdüze Dağılım Momentleri, Lineer Dönüşüm &amp; Çebişev Sınırı</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>\(X\) rassal değişkeni \([0, 6]\) aralığında tekdüze dağılımlı (gleichverteilt) olsun: \(f_X(x) = \frac{1}{6}\) (\(x \in [0, 6]\)), aksi hâlde \(0\).</p>
  <ol>
    <li>\(\mathbb{E}(X)\), \(\mathbb{E}(X^2)\) ve \(\operatorname{Var}(X)\) değerlerini integral ve Verschiebungssatz kullanarak sıfırdan hesaplayınız.</li>
    <li>\(Y := 2X - 5\) tanımlansın. \(\mathbb{E}(Y)\) ve \(\operatorname{Var}(Y)\) değerlerini bulunuz.</li>
    <li>Çebişev eşitsizliğini kullanarak \(\mathbb{P}(|X - 3| \ge 3)\) için üst sınırı hesaplayınız ve bu üst sınırı gerçek olasılıkla karşılaştırınız!</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(\mathbb{E}(X) = \int_0^6 x \cdot \frac{1}{6}\,dx\) ve \(\mathbb{E}(X^2) = \int_0^6 x^2 \cdot \frac{1}{6}\,dx\) integrallerini al, sonra \(\operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2\) hesapla.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>2. şıkta Lemma 9.30 (beklenen değerin lineerliği \(\mathbb{E}(X+cY) = \mathbb{E}(X)+c\mathbb{E}(Y)\) ve monotonluğu \(X\le Y \implies \mathbb{E}(X)\le\mathbb{E}(Y)\)) ve Lemma 9.35: \(\mathbb{E}(2X - 5) = 2\mathbb{E}(X) - 5\), \(\operatorname{Var}(2X - 5) = 2^2\operatorname{Var}(X)\). 3. şıkta \(\mu = 3\), \(\lambda = 3\) koy: \(\frac{\sigma^2}{\lambda^2}\).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(\mathbb{E}(X) = 3\), \(\mathbb{E}(X^2) = 12\), \(\operatorname{Var}(X) = 3\) ve \(\operatorname{Var}(Y) = 12\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. \(\mathbb{E}(X)\), \(\mathbb{E}(X^2)\) ve \(\operatorname{Var}(X)\):</strong></p>
      \[
        \begin{aligned}
          \mathbb{E}(X) &= \int_0^6 x \cdot \frac{1}{6}\,dx = \frac{1}{6}\left[\frac{x^2}{2}\right]_0^6 = \frac{1}{6}\left(\frac{6^2}{2} - \frac{0^2}{2}\right) = \frac{1}{6} \cdot \frac{36}{2} = \frac{18}{6} = \boxed{3,} \\
          \mathbb{E}(X^2) &= \int_0^6 x^2 \cdot \frac{1}{6}\,dx = \frac{1}{6}\left[\frac{x^3}{3}\right]_0^6 = \frac{1}{6}\left(\frac{6^3}{3} - \frac{0^3}{3}\right) = \frac{1}{6} \cdot \frac{216}{3} = \frac{72}{6} = 12, \\
          \operatorname{Var}(X) &= \mathbb{E}(X^2) - \mathbb{E}(X)^2 = 12 - 3^2 = 12 - 9 = \boxed{3} \qquad (\sigma_X = \sqrt{3} \approx 1{,}732).
        \end{aligned}
      \]
      <p><strong>2. \(Y = 2X - 5\) momentleri (Lemma 9.30: beklenen değerin lineerliği \(\mathbb{E}(X+cY) = \mathbb{E}(X)+c\mathbb{E}(Y)\) ve monotonluğu \(X\le Y \implies \mathbb{E}(X)\le\mathbb{E}(Y)\) &amp; Lemma 9.35 — varyans kuralları: \(\operatorname{Var}(cX+b) = c^2\operatorname{Var}(X)\) ve \(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X,Y)\)):</strong></p>
      \[
        \begin{aligned}
          \mathbb{E}(Y) &= \mathbb{E}(2X - 5) = 2\mathbb{E}(X) - 5 = 2\cdot 3 - 5 = 6 - 5 = \boxed{1,} \\
          \operatorname{Var}(Y) &= \operatorname{Var}(2X - 5) = \operatorname{Var}(2X) = 2^2\operatorname{Var}(X) = 4 \cdot 3 = \boxed{12.}
        \end{aligned}
      \]
      <p><strong>3. Çebişev Eşitsizliği vs. Gerçek Olasılık:</strong> \(\mu = 3\), \(\sigma^2 = 3\), \(\lambda = 3 > \sqrt{3}\):</p>
      \[ \mathbb{P}\bigl(|X - 3| \ge 3\bigr) \le \frac{\sigma^2}{\lambda^2} = \frac{3}{3^2} = \frac{3}{9} = \boxed{\frac{1}{3}.} \]
      <p><strong>Gerçek olasılık:</strong> Mutlak değer eşitsizliğini açalım: \(|X - 3| \ge 3 \iff (X - 3 \ge 3 \text{ veya } X - 3 \le -3) \iff (X \ge 6 \text{ veya } X \le 0)\). \(X\) yalnızca \([0, 6]\) üzerinde mutlak sürekli dağıldığı için bu bölgede yalnızca iki tekil uç nokta \(\{0, 6\}\) kalır ve mutlak sürekli ZV için \(\mathbb{P}(X \in \{0, 6\}) = \mathbb{P}(X = 0) + \mathbb{P}(X = 6) = 0 + 0 = 0\)! Gerçekten \(0 \le \frac{1}{3}\) sağlanır (Çebişev eşitsizliğinin muhafazakâr doğasını canlı olarak gördük!).</p>
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung</div>
        <p>\([a, b]\) tekdüze dağılımının genel moment formülleri \(\mathbb{E}(X) = \frac{a+b}{2} = \frac{0+6}{2} = 3\) ve \(\operatorname{Var}(X) = \frac{(b-a)^2}{12} = \frac{36}{12} = 3\) — integral sonuçlarımızla birebir örtüşüyor!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k9-m-st2">
  <div class="rezept-title">Soru Tipi 2 (Kesikli Ortak Tablo: Randverteilungen, \(\operatorname{Cov}(X,Y)\), Korelasyonsuz vs. Bağımsız) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Kesikli \((X, Y)\) için ortak olasılık tablosu \(\mathbb{P}(X=x_k, Y=y_\ell)\) verilir; kenar dağılımları, \(\operatorname{Cov}(X,Y)\) hesaplanması ve "\(X, Y\) korelasyonsuz mu? Bağımsız mı?" sorularının cevaplanması istenir.</p>
  <ol>
    <li><strong>Kenar Toplamlarını Al:</strong> Satırları toplayarak \(\mathbb{P}(X = x_k)\), sütunları toplayarak \(\mathbb{P}(Y = y_\ell)\) çıkar (genel toplam \(= 1\) kontrolü!).</li>
    <li><strong>Bağımsızlık Testi (Satz 9.43 — kesikli bağımsızlık kriteri: tüm \((k,\ell)\) için \(\mathbb{P}(X=x_k, Y=y_\ell) = \mathbb{P}(X=x_k)\mathbb{P}(Y=y_\ell)\)):</strong> Her \((k, \ell)\) hücresinde \(\mathbb{P}(X=x_k, Y=y_\ell) \stackrel{?}{=} \mathbb{P}(X=x_k)\mathbb{P}(Y=y_\ell)\) kontrol et! Tek bir hücrede bile bozuluyorsa bağımsız DEĞİLDİR (özellikle tablo içinde bir hücre \(0\) iken kenar olasılıkları pozitifse anında bağımlı olduğunu yakalarsın!).</li>
    <li><strong>Kovaryans Hesabı (Bem. 9.36 — kovaryans tanımı ve kaydırma formülü: \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\)):</strong> \(\mathbb{E}(X)\), \(\mathbb{E}(Y)\) ve \(\mathbb{E}(XY) = \sum_{k,\ell} x_k y_\ell \mathbb{P}(X=x_k, Y=y_\ell)\) hesaplayıp \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\) bul! \(\operatorname{Cov}=0\) çıkması bağımsızlık demek değildir (Lemma 9.41: bağımsızlık \(\implies\) korelasyonsuzluk (\(\operatorname{Cov}(X,Y)=0\)), ancak tersi genel olarak geçerli değildir)!</li>
  </ol>
</div>

<div class="practice-card" id="k9-m-p2">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 2 (ST 2) — Ortak Dağılım Tablosunda Kovaryans &amp; Bağımsızlık Testi</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>İki kesikli rassal değişken \(X \in \{-1, 0, 1\}\) ve \(Y \in \{0, 2\}\) aşağıdaki ortak olasılık tablosuna sahiptir:</p>
  <div class="table-wrap">
    <table class="sym-table">
      <thead>
        <tr><th>\(\mathbb{P}(X = x,\, Y = y)\)</th><th>\(Y = 0\)</th><th>\(Y = 2\)</th></tr>
      </thead>
      <tbody>
        <tr><td><strong>\(X = -1\)</strong></td><td>\(1/4\)</td><td>\(0\)</td></tr>
        <tr><td><strong>\(X = 0\)</strong></td><td>\(0\)</td><td>\(1/2\)</td></tr>
        <tr><td><strong>\(X = +1\)</strong></td><td>\(1/4\)</td><td>\(0\)</td></tr>
      </tbody>
    </table>
  </div>
  <ol>
    <li>\(X\) ve \(Y\)'nin kenar dağılımlarını, \(\mathbb{E}(X)\), \(\mathbb{E}(Y)\) ve \(\operatorname{Cov}(X, Y)\)'yi hesaplayınız.</li>
    <li>\(X\) ve \(Y\) korelasyonsuz (unkorreliert) mudur? Stokastik bağımsız mıdır? Matematiksel olarak gerekçelendiriniz.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>Satır toplamları \(p_X(-1)=1/4,\; p_X(0)=1/2,\; p_X(1)=1/4\). Sütun toplamları \(p_Y(0)=1/2,\; p_Y(2)=1/2\). Toplamları \(1\) mi kontrol et!</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(\mathbb{E}(XY)\) hesaplarken sıfır olmayan olasılıklı 3 hücrede \(x \cdot y\) çarpımına bak! Bağımsızlık için \((X=0, Y=0)\) hücresini Satz 9.43 (kesikli bağımsızlık kriteri: tüm \((k,\ell)\) için \(\mathbb{P}(X=x_k, Y=y_\ell) = \mathbb{P}(X=x_k)\mathbb{P}(Y=y_\ell)\)) ile test et.</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: Her olasılığı pozitif hücrede \(x \cdot y = 0\) çıkıyor! Dolayısıyla \(\mathbb{E}(XY) = 0\), \(\mathbb{E}(X) = 0\), \(\mathbb{E}(Y) = 1\) ve \(\operatorname{Cov}(X,Y) = 0\)!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Kenar Dağılımları ve Momentler:</strong></p>
      <ul>
        <li>\(X\) kenar dağılımı (her satırdaki hücreleri toplayalım):
          \[
            \mathbb{P}(X = -1) = \frac{1}{4} + 0 = \frac{1}{4}, \qquad \mathbb{P}(X = 0) = 0 + \frac{1}{2} = \frac{1}{2}, \qquad \mathbb{P}(X = 1) = \frac{1}{4} + 0 = \frac{1}{4} \quad \left(\text{toplam: } \frac{1}{4}+\frac{1}{2}+\frac{1}{4}=1\right).
          \]
        </li>
        <li>\(Y\) kenar dağılımı (her sütundaki hücreleri toplayalım):
          \[
            \mathbb{P}(Y = 0) = \frac{1}{4} + 0 + \frac{1}{4} = \frac{2}{4} = \frac{1}{2}, \qquad \mathbb{P}(Y = 2) = 0 + \frac{1}{2} + 0 = \frac{1}{2} \quad \left(\text{toplam: } \frac{1}{2}+\frac{1}{2}=1\right).
          \]
        </li>
        <li>Beklenen değerler:
          \[
            \begin{aligned}
              \mathbb{E}(X) &= (-1)\cdot\frac{1}{4} + 0\cdot\frac{1}{2} + (+1)\cdot\frac{1}{4} = -\frac{1}{4} + 0 + \frac{1}{4} = 0, \\
              \mathbb{E}(Y) &= 0\cdot\frac{1}{2} + 2\cdot\frac{1}{2} = 0 + 1 = 1.
            \end{aligned}
          \]
        </li>
        <li>Çarpımın beklenen değeri \(\mathbb{E}(XY)\) (sıfır olmayan 3 hücrede de \(x \cdot y = 0\); diğer 3 hücrenin olasılığı \(0\)):
          \[
            \begin{aligned}
              \mathbb{E}(XY) &= \sum_{x \in \{-1,0,1\}} \sum_{y \in \{0,2\}} x\,y\,\mathbb{P}(X = x,\, Y = y) \\
              &= (-1)(0)\cdot\frac{1}{4} + (-1)(2)\cdot 0 + (0)(0)\cdot 0 + (0)(2)\cdot\frac{1}{2} + (1)(0)\cdot\frac{1}{4} + (1)(2)\cdot 0 \\
              &= 0 + 0 + 0 + 0 + 0 + 0 = 0.
            \end{aligned}
          \]
        </li>
        <li>Kovaryans (Bem. 9.36 — kovaryans tanımı ve kaydırma formülü: \(\operatorname{Cov}(X,Y) = \mathbb{E}(XY) - \mathbb{E}(X)\mathbb{E}(Y)\)):
          \[ \operatorname{Cov}(X, Y) = \mathbb{E}(XY) - \mathbb{E}(X)\,\mathbb{E}(Y) = 0 - 0 \cdot 1 = \boxed{0.} \]
        </li>
      </ul>
      <p><strong>2. Korelasyonsuzluk vs. Bağımsızlık:</strong></p>
      <ul>
        <li>\(\operatorname{Cov}(X, Y) = 0\) olduğundan \(X\) ve \(Y\) <strong>unkorreliert (korelasyonsuzdur)</strong> (Def. 9.40 — korelasyonsuzluk (unkorreliert): \(\operatorname{Cov}(X,Y) = 0 \iff \mathbb{E}(XY) = \mathbb{E}(X)\mathbb{E}(Y)\)).</li>
        <li>Bağımsızlık kontrolü (Satz 9.43 — kesikli bağımsızlık kriteri: tüm \((k,\ell)\) için \(\mathbb{P}(X=x_k, Y=y_\ell) = \mathbb{P}(X=x_k)\mathbb{P}(Y=y_\ell)\)): Örneğin \((x, y) = (0, 0)\) noktasında:
          \[ \mathbb{P}(X = 0,\, Y = 0) = 0 \neq \frac{1}{2} \cdot \frac{1}{2} = \frac{1}{4} = \mathbb{P}(X = 0)\,\mathbb{P}(Y = 0). \]
          Dolayısıyla \(X\) ve \(Y\) <strong>stokastik bağımsız DEĞİLDİR!</strong>
        </li>
      </ul>
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung</div>
        <p>Aslında \(Y = 2(1 - X^2)\) şeklinde tamamen deterministik (kuadratik!) bir bağ vardır! \(X\) simetrik olduğu için doğrusal ilişki (\(\operatorname{Cov}\)) sıfırlanır ama \(X\)'i bilince \(Y\)'yi %100 kesin bilirsin — Lemma 9.41'in (bağımsızlık \(\implies\) korelasyonsuzluk (\(\operatorname{Cov}(X,Y)=0\)), ancak tersi genel olarak geçerli değildir) kusursuz bir uygulaması!</p>
      </div>
    </div>
  </details>
</div>

<div class="rezept-box" id="k9-m-st3">
  <div class="rezept-title">Soru Tipi 3 (2B Sürekli Ortak Yoğunluk \(f_{X,Y}\): Normalizasyon, Randdichten \(f_X, f_Y\) &amp; Bağımsızlık) — Çözüm Tarifi (Rezept)</div>
  <p><strong>Sınavda nereden tanırsın?</strong> Bir dikdörtgen veya üçgen bölge üzerinde 2B yoğunluk \(f_{X,Y}(x,y)\) verilir; normalizasyon sabiti \(c\), kenar yoğunluklar \(f_X, f_Y\), bağımsızlık kontrolü ve \(\mathbb{E}(XY)\) sorulur.</p>
  <ol>
    <li><strong>Bölgeyi (Destek Kümesini) Çiz!</strong> Önce hızlı kontrol: Eğer destek bölgesi eksenlere paralel bir <em>dikdörtgen</em> \([a,b] \times [c,d]\) değilse (örneğin bir üçgen \(0 \le y \le x \le 1\) ise), kenar yoğunluklar pozitifken ortak yoğunluğun \(0\) olduğu noktalar çıkacağı için \(X\) ve \(Y\) <strong>anında bağımlıdır</strong>!</li>
    <li><strong>Sabiti Bul:</strong> \(\iint_{\mathbb{R}^2} f_{X,Y}(x,y)\,dx\,dy = 1\) (Kap. 3 Fubini / Normalbereich teknikleri!).</li>
    <li><strong>Randdichten (Satz 9.45(i) — kenar yoğunluklar: \(f_X(x) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dy\) ve \(f_Y(y) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dx\)):</strong> \(f_X(x)\) için \(x\)'i sabit tut, \(y\)'nin <em>o \(x\)'e ait sınırlarında</em> integre et! \(f_Y(y)\) için \(y\)'yi sabit tut, \(x\)'in sınırlarında integre et! (Her ikisinin de integrali \(1\) çıkmalı!)</li>
    <li><strong>Bağımsızlık (Satz 9.45(ii) — sürekli bağımsızlık kriteri: \(X, Y\text{ bağımsız} \iff f_{X,Y}(x,y) = f_X(x)\,f_Y(y)\)):</strong> Tüm \((x,y) \in \mathbb{R}^2\) için \(f_{X,Y}(x,y) = f_X(x) f_Y(y)\) mi kontrol et!</li>
  </ol>
</div>

<div class="practice-card" id="k9-m-p3">
  <div class="practice-head">
    <div class="practice-title">Özgün Alıştırma 3 (ST 3) — Üçgen Bölgede 2B Ortak Yoğunluk, Randdichten &amp; \(\mathbb{E}(XY)\)</div>
    <span class="badge purple">1'e 1 Pratik</span>
  </div>
  <p>Mutlak sürekli \((X, Y)\) rassal vektörünün ortak yoğunluğu, \(D = \{(x, y) \in \mathbb{R}^2 : 0 \le y \le x \le 1\}\) üçgeni üzerinde şöyle tanımlanmıştır:</p>
  \[ f_{X,Y}(x, y) = \begin{cases} c \cdot x & \text{eğer } 0 \le y \le x \le 1, \\ 0 & \text{aksi hâlde.} \end{cases} \]
  <ol>
    <li>Normalizasyon sabiti \(c\)'yi hesaplayınız.</li>
    <li>Kenar yoğunluklar \(f_X(x)\) ve \(f_Y(y)\)'yi (destek aralıklarını açıkça belirterek!) bulunuz.</li>
    <li>\(X\) ve \(Y\) stokastik bağımsız mıdır? \(\mathbb{E}(XY)\) değerini hesaplayınız.</li>
  </ol>
  <div class="hint-row">
    <button type="button" class="hint-btn" data-hint="1">İpucu 1: Nereden başlanır?</button>
    <button type="button" class="hint-btn" data-hint="2">İpucu 2: Hangi formül/yöntem?</button>
    <button type="button" class="hint-btn" data-hint="3">İpucu 3: Ara kontrol değeri</button>
  </div>
  <div class="hint-panel" data-hint-panel="1">
    <p>\(0 \le y \le x \le 1\) üçgeninde: \(x\) sabitken \(y \in [0, x]\); \(y\) sabitken \(x \in [y, 1]\)! İntegral sınırlarını karıştırmamak için mutlaka küçük bir \(y = x\) üçgeni çiz.</p>
  </div>
  <div class="hint-panel" data-hint-panel="2">
    <p>\(1 = \int_0^1 \int_0^x c x\,dy\,dx\). Ardından \(f_X(x) = \int_0^x c x\,dy\) (\(x \in [0,1]\)) ve \(f_Y(y) = \int_y^1 c x\,dx\) (\(y \in [0,1]\)).</p>
  </div>
  <div class="hint-panel" data-hint-panel="3">
    <p>Ara kontrol: \(c = 3\), \(f_X(x) = 3x^2\) (\(x \in [0,1]\)), \(f_Y(y) = \frac{3}{2}(1 - y^2)\) (\(y \in [0,1]\)) ve \(\mathbb{E}(XY) = \frac{3}{10}\) çıkmalıdır!</p>
  </div>
  <details class="sol-box">
    <summary>Adım Adım Tam Çözümü Göster</summary>
    <div class="sol-body">
      <p><strong>1. Sabit \(c\) (Def. 9.44 — ortak yoğunluk \(f_{X,Y}\): \(F_{X,Y}(x,y) = \int_{-\infty}^x\int_{-\infty}^y f_{X,Y}(s,t)\,ds\,dt\) ve \(\iint_{\mathbb{R}^2} f_{X,Y} = 1\)):</strong> İç integralde \(y\)'ye göre integre ederken \(x\) sabittir, bu yüzden \(c\,x\) iç integralin dışına çıkar:</p>
      \[
        \begin{aligned}
          1 &= \iint_{D} c\,x\,dy\,dx = \int_0^1 \left(\int_0^x c\,x\,dy\right) dx \\
          &= c \int_0^1 x \Bigl[y\Bigr]_0^x\,dx = c \int_0^1 x \cdot (x - 0)\,dx = c \int_0^1 x^2\,dx \\
          &= c \left[\frac{x^3}{3}\right]_0^1 = c\left(\frac{1^3}{3} - \frac{0^3}{3}\right) = \frac{c}{3} \implies \boxed{c = 3.}
        \end{aligned}
      \]
      <p><strong>2. Randdichten \(f_X(x)\) ve \(f_Y(y)\) (Satz 9.45(i) — kenar yoğunluklar: \(f_X(x) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dy\) ve \(f_Y(y) = \int_{-\infty}^\infty f_{X,Y}(x,y)\,dx\)):</strong></p>
      <ul>
        <li><strong>\(f_X(x)\):</strong> \(x \notin [0,1]\) için \(f_X(x) = 0\). \(x \in [0,1]\) sabitken \(0 \le y \le x\) koşulu gereği \(y\) yalnızca \([0, x]\) aralığında sıfırdan farklıdır:
          \[ f_X(x) = \int_0^x 3x\,dy = 3x \cdot \Bigl[y\Bigr]_0^x = 3x \cdot (x - 0) = \boxed{3x^2 \quad (x \in [0, 1]), \quad 0 \text{ aksi hâlde.}} \]
        </li>
        <li><strong>\(f_Y(y)\):</strong> \(y \notin [0,1]\) için \(f_Y(y) = 0\). \(y \in [0,1]\) sabitken \(y \le x \le 1\) koşuluyla \(x \in [y, 1]\):
          \[
            \begin{aligned}
              f_Y(y) &= \int_y^1 3x\,dx = 3\left[\frac{x^2}{2}\right]_y^1 = 3\left(\frac{1^2}{2} - \frac{y^2}{2}\right) \\
              &= \boxed{\frac{3}{2}(1 - y^2) \quad (y \in [0, 1]), \quad 0 \text{ aksi hâlde.}}
            \end{aligned}
          \]
        </li>
      </ul>
      <p><strong>3. Bağımsızlık Kontrolü ve \(\mathbb{E}(XY)\):</strong></p>
      <p>Örneğin \((x, y) = \bigl(\frac{1}{4}, \frac{1}{2}\bigr)\) noktasında \(y = \frac{1}{2} > \frac{1}{4} = x\) olduğundan nokta \(D\) üçgeninin dışındadır ve \(f_{X,Y}\bigl(\frac{1}{4}, \frac{1}{2}\bigr) = 0\). Oysa kenar yoğunlukların çarpımı:</p>
      \[
        \begin{aligned}
          f_X\!\left(\frac{1}{4}\right) &= 3\left(\frac{1}{4}\right)^2 = \frac{3}{16}, \qquad
          f_Y\!\left(\frac{1}{2}\right) = \frac{3}{2}\left(1 - \left(\frac{1}{2}\right)^2\right) = \frac{3}{2}\left(1 - \frac{1}{4}\right) = \frac{3}{2}\cdot\frac{3}{4} = \frac{9}{8}, \\
          f_X\!\left(\frac{1}{4}\right)\,f_Y\!\left(\frac{1}{2}\right) &= \frac{3}{16}\cdot\frac{9}{8} = \frac{27}{128} \neq 0 = f_{X,Y}\!\left(\frac{1}{4}, \frac{1}{2}\right).
        \end{aligned}
      \]
      <p>Satz 9.45(ii) (sürekli bağımsızlık kriteri: \(X, Y\text{ bağımsız} \iff f_{X,Y}(x,y) = f_X(x)\,f_Y(y)\)) uyarınca \(X\) ve \(Y\) <strong>bağımsız DEĞİLDİR!</strong></p>
      <p>Bem. 9.46 (bağımsız yoğunluklu \(X,Y\) için \(f_{X,Y}=f_X f_Y\) daima vardır; bağımlıysa ortak yoğunluk olmayabilir (ör. \(Y=X\))) ile \(\mathbb{E}(XY)\) hesabında içteki \(y\)-integralinde \(3x^2\) sabit olarak dışarı alınır:</p>
      \[
        \begin{aligned}
          \mathbb{E}(XY)
          &= \int_0^1 \left(\int_0^x x y \cdot (3x)\,dy\right) dx
          = \int_0^1 3x^2 \left(\int_0^x y\,dy\right) dx \\
          &= 3 \int_0^1 x^2 \left[\frac{y^2}{2}\right]_0^x dx
          = 3 \int_0^1 x^2 \cdot \frac{x^2}{2}\,dx
          = \frac{3}{2} \int_0^1 x^4\,dx \\
          &= \frac{3}{2}\left[\frac{x^5}{5}\right]_0^1
          = \frac{3}{2}\left(\frac{1^5}{5} - \frac{0^5}{5}\right)
          = \frac{3}{2}\cdot\frac{1}{5} = \boxed{\frac{3}{10} = 0{,}3.}
        \end{aligned}
      \]
      <div class="plaus-box">
        <div class="plaus-title">✓ Plausibilitätsprüfung</div>
        <p>Her iki kenar yoğunluğun normalizasyonunu kontrol edelim: \(\int_0^1 3x^2\,dx = [x^3]_0^1 = 1\) ✓ ve \(\int_0^1 \frac{3}{2}(1 - y^2)\,dy = \frac{3}{2}\left(1 - \frac{1}{3}\right) = \frac{3}{2}\cdot\frac{2}{3} = 1\) ✓! Ayrıca \(0 \le y \le x \le 1\) olduğu için \(\mathbb{E}(X) = \frac{3}{4} > \mathbb{E}(Y) = \frac{3}{8}\) ve \(\mathbb{E}(XY) = 0{,}3 \neq \frac{3}{4}\cdot\frac{3}{8} = 0{,}28125\) (pozitif korelasyon: \(X\) büyüdükçe \(Y\)'nin üst sınırı büyür!) — her şey mükemmel!</p>
      </div>
    </div>
  </details>
</div>

<!-- ==================== MINI QUIZZES (KAP 9.4-9.5) ==================== -->
<div class="card" id="k9-mq-2">
  <div class="card-header">
    <div>
      <div class="card-title">Anlama Kontrolü — Mini Quiz (Kap. 9.4–9.5)</div>
    </div>
    <span class="slide-badge">3 Hızlı Kavrama Sorusu</span>
  </div>

  <div class="mini-quiz" data-ans="3">
    <div class="mq-q">1. Bağımsız iki rassal değişken için \(\operatorname{Var}(X) = 4\) ve \(\operatorname{Var}(Y) = 9\) veriliyor. \(\operatorname{Var}(2X - Y + 7)\) değeri kaçtır?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(2(4) - 9 + 7 = 6\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(4(4) - 9 = 7\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(4(4) + 9 + 7 = 32\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(2^2(4) + (-1)^2(9) = 16 + 9 = 25\)</button>
    <div class="mq-fb" data-fb-correct="✓ Süper! Sabit +7 varyansı değiştirmez; bağımsız oldukları için Cov(X,Y)=0 ve katsayıların karesi alınır: 4·Var(X) + 1·Var(Y) = 16 + 9 = 25!" data-fb-wrong="✗ Varyans tuzağına dikkat! Sabit ekleme (+7) varyansı etkilemez ve (−1)² = +1 olduğu için bağımsız değişkenlerin farkında bile varyanslar TOPLANIR: 2²·4 + (−1)²·9 = 25."></div>
  </div>

  <div class="mini-quiz" data-ans="1">
    <div class="mq-q">2. \(\mathbb{E}(X) = 10\) ve \(\operatorname{Var}(X) = 4\) (yani \(\sigma = 2\)) olan keyfi bir \(X\) için Çebişev eşitsizliği \(\mathbb{P}(|X - 10| \ge \lambda) \le \frac{4}{\lambda^2}\) aşağıdaki hangi \(\lambda\) değerinde <strong>anlamlı (önemsiz olmayan, \(< 1\))</strong> bir üst sınır verir? (Bem. 9.38: λ > σ Koşulu)</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(\lambda = 1\)</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(\lambda = 4\)</button>
    <button type="button" class="mq-opt" data-idx="2">C) \(\lambda = 2\)</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(\lambda = \sqrt{2}\)</button>
    <div class="mq-fb" data-fb-correct="✓ Tam doğru! Anlamlı sınır için λ >σ = 2 gerekir; λ = 4 için σ²/λ² = 4/16 = 1/4 = 0,25 < 1 elde edilir!" data-fb-wrong="✗ Bemerkung 9.38'e (Çebişev sınırı σ²/λ² ancak λ > σ iken 1'den küçük ve anlamlı bilgi verir) bak: λ ≤ σ = 2 için σ²/λ² ≥ 1 çıkar ve P(A) ≤ 1 her olay için daima doğru olduğundan bilgi vermez! λ > 2 yani λ = 4 seçilmelidir (4/16 = 1/4)."></div>
  </div>

  <div class="mini-quiz" data-ans="0">
    <div class="mq-q">3. Bsp. 9.48'deki (2B Normal (ρ)) korelasyonlu 2B Normal dağılımda \(\rho = 0{,}6\) seçilirse, kenar yoğunluklar \(f_X, f_Y\) ve bağımsızlık hakkında ne söylenebilir?</div>
    <button type="button" class="mq-opt" data-idx="0">A) \(X \sim \mathcal{N}(0, 1)\) ve \(Y \sim \mathcal{N}(0, 1)\) olur, ancak \(X\) ve \(Y\) bağımsız DEĞİLDİR.</button>
    <button type="button" class="mq-opt" data-idx="1">B) \(X, Y \sim \mathcal{N}(0, 1 - \rho^2)\) olur ve bağımsızdırlar.</button>
    <button type="button" class="mq-opt" data-idx="2">C) Her ikisi de \(\mathcal{N}(0, 1)\) olduğundan \(f_{X,Y} = f_X f_Y\) otomatik sağlanır.</button>
    <button type="button" class="mq-opt" data-idx="3">D) \(X\) ve \(Y\) bağımsızdır ancak korelasyonludur.</button>
    <div class="mq-fb" data-fb-correct="✓ Harika! Tam kareye tamamlama her 0 ≤ ρ < 1 için f_X, f_Y ~ N(0,1) verir; fakat f_{X,Y}(0,0) = 1/(2π√(1−ρ²)) ≠ 1/(2π) olduğundan yalnızca ρ = 0 iken bağımsızdırlar!" data-fb-wrong="✗ Dikkat! Bsp. 9.48'de (korelasyonlu 2B normal dağılım: kenarları N(0,1), Cov(X,Y) = ρ, bağımsızlık ⇔ ρ = 0) her 0 ≤ ρ < 1 için kenar yoğunluklar tam olarak N(0,1) çıkar; ancak ortak yoğunluk f_X·f_Y çarpımına yalnızca ρ = 0 için eşittir — yani ρ = 0,6'da bağımlıdırlar!"></div>
  </div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-hm3-k9-momente" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
