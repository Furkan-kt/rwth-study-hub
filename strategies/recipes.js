/* ============================================================================
   RWTH STUDY HUB — GERÇEK MÜFREDAT SORU TARZLARI & ÇÖZÜM REÇETELERİ
   ET3 (18) • HÖMA 3 (19) • GET1 (12) = 49 Gerçek RWTH Sınav Kalıbı
   Tüm formüller shared/math-render.js offline motoruyla %100 uyumludur.
   ============================================================================ */
(function (global) {
  'use strict';

  var r = String.raw;

  global.STRATEGY_DATA = {
    courses: [
      { id: 'et3', tabLabel: 'ET3', badge: 'ET3', fullLabel: 'ET3 — Signale und Systeme (V01–V12 · Übung · KGÜ)' },
      { id: 'homa3', tabLabel: 'HOMA3', badge: 'HÖMA 3', fullLabel: 'HÖMA 3 — Höhere Mathematik III (Kap. 1–4 & 7–9 · Blatt 1–9 + Teil 1)' },
      { id: 'get1', tabLabel: 'GET1', badge: 'GET1', fullLabel: 'GET1 — Grundgebiete der Elektrotechnik 1 (M1, M2, Z1 · Kap. 02–05)' }
    ],

    topics: [
      // ET3 (6 gerçek konu)
      { id: 'et3-time', course: 'et3', label: 'Zaman Alanı, LTI & Faltung' },
      { id: 'et3-laplace', course: 'et3', label: 'Laplace, KB/ROC, PBZ & RLC' },
      { id: 'et3-synth', course: 'et3', label: 'Sentez, OpAmp & Butterworth' },
      { id: 'et3-fourier', course: 'et3', label: 'Fourier, Hilbert & STFT' },
      { id: 'et3-discrete', course: 'et3', label: 'Örnekleme, LSI, DTFT, z-Tr. & DFT/FFT' },
      { id: 'et3-kgu-ext', course: 'et3', label: 'Bandpass, Korelasyon & Stochastik (KGÜ)' },

      // HÖMA 3 (7 gerçek konu — Skript Kap. 1–4 & 7–9 + Blatt 1–9)
      { id: 'hm3-k1', course: 'homa3', label: 'Kap. 1 · Vektoranalysis' },
      { id: 'hm3-k2', course: 'homa3', label: 'Kap. 2 · Kurvenintegrale & Topoloji' },
      { id: 'hm3-k3', course: 'homa3', label: 'Kap. 3 · Parametre & Çok Katlı İntegral' },
      { id: 'hm3-k4', course: 'homa3', label: 'Kap. 4 · 2B Stokes, Gauß & Planimeter' },
      { id: 'hm3-k7', course: 'homa3', label: 'Kap. 7 · Fonksiyon Dizileri & Serileri' },
      { id: 'hm3-k8', course: 'homa3', label: 'Kap. 8 · Fourier Serileri' },
      { id: 'hm3-k9', course: 'homa3', label: 'Kap. 9 · Stokastik' },

      // GET1 (5 gerçek konu — M1, M2, Z1, Kap. 02–05)
      { id: 'get1-complex', course: 'get1', label: 'Komplexe Zahlen (M1)' },
      { id: 'get1-linalg', course: 'get1', label: 'Lineare Algebra & Gauß-Jordan (M2 + Z1)' },
      { id: 'get1-si-pot', course: 'get1', label: 'SI Birimleri, Alan & Potansiyel (Kap. 02–03)' },
      { id: 'get1-cap', course: 'get1', label: 'Kondansatör & RC Dinamiği (Kap. 04)' },
      { id: 'get1-net', course: 'get1', label: 'Direnç, VZS/EZS, Bölücüler & Ağ Analizi (Kap. 05)' }
    ],

    recipes: [
      /* ======================================================================
         ET3 — GRUNDGEBIETE DER ELEKTROTECHNIK 3 (18 GERÇEK SORU TARZI)
         ====================================================================== */
      {
        id: 'et3-01',
        code: 'ET3-01',
        course: 'et3',
        topic: 'et3-time',
        title: r`Zaman Dönüşümleri \(s(at+b)\) ve \(s_2(1-t)\) Grafik Çizimi`,
        teaser: r`İç argümanda öteleme, ölçekleme veya aynalama (ör. \(s(2t-1)\), \(s_2(1-t)\), \(\operatorname{rect}\!\left(\frac{t-t_0}{T}\right)\)) verilip çizim ya da sıfır bölgesi sorulduğunda.`,
        cue: r`Soruda temel bir sinyal grafiği \(s(t)\) veya \(\varepsilon(\cdot)\), \(\operatorname{rect}(\cdot)\), rampa \(r(t)\) kombinasyonu verilip <strong>\(s(a\cdot t + b)\)</strong>, <strong>\(s_2(1-t)\)</strong> çizimi ya da sinyalin sıfır olduğu aralıklar isteniyorsa.`,
        keywords: [r`\(s(at+b)\)`, r`\(s_2(1-t)\)`, r`\(\operatorname{rect}\!\left(\frac{t-t_0}{T}\right)\)`, 'Verschiebung / Spiegelung'],
        steps: [
          r`İç ifadeye yeni değişken ata: \(\tau = a\cdot t + b\). "Önce kaydır mı yansıt mı?" tahmini yapma.`,
          r`Orijinal sinyalin her parçasının sınırlarını (\(\tau_1 \le \tau \le \tau_2\)) yaz ve \(t\) için çöz (\(a < 0\) ise eşitsizlik yönü ters döner!).`,
          r`Köşe ve rampa denklemlerinde \(\tau\) yerine \(a\cdot t + b\) yazıp kritik \(t\) noktalarındaki yükseklikleri işaretleyerek grafiği çiz.`
        ],
        formula: r`\[\tau = a t + b \implies t = \frac{\tau - b}{a}, \qquad \operatorname{rect}\!\left(\frac{t-t_0}{T}\right) = 1 \iff |t-t_0| < \frac{|T|}{2}\]`,
        trap: r`\(s(1-t)\) ifadesinde grafiği sola \(1\) kaydırıp yansıtmak sık yapılan hatadır; \(\tau = 1-t\) ile \(\tau \in [0,1] \Rightarrow t \in [0,1]\) ve \(\tau \in [1,2] \Rightarrow t \in [-1,0]\) doğrudan hatasız çıkar.`,
        check: r`Çizdiğin grafikteki \(2\)–\(3\) köşe noktasını (\(t=0\), başlangıç ve bitiş) orijinal formülde \(s(a t + b)\) içine koyup yüksekliği doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V01A · Sinyaller & Dönüşümler', href: '../et3/index.html#sec-et3-v01-signals' },
          { kind: 'Übung', label: 'Aufgabe 1.3 (a–f)', href: '../et3/uebung/index.html#sec-u-kap1/a1-3' },
          { kind: 'KGÜ', label: 'Aufgabe 1.1 & 1.3', href: '../et3/kgu/index.html#sec-k-kap1/k1-1' }
        ]
      },
      {
        id: 'et3-02',
        code: 'ET3-02',
        course: 'et3',
        topic: 'et3-time',
        title: r`LTI Testi (Linearität / Zeitinvarianz) ve RC Frekans Yanıtı \(H(F)\), 4-Bölgeli Faz \(\varphi(F)\)`,
        teaser: r`Sistem sınıflandırması sorulduğunda veya RC/RL devresine \(\hat{u}_1\cos(2\pi F t + \varphi_1)\) uygulanıp \(H(F)\), \(|H|\), \(\varphi(F)\) istendiğinde.`,
        cue: r`<code>"Ist das System linear / zeitinvariant?"</code> sorusu geldiğinde ya da pasif RC/RL devresinde kompleks gerilim bölücü \(H(F) = \frac{U_2}{U_1}\), genlik \(|H(F)|\), faz \(\varphi(F)\) ve kararlı hal kosinüs çıkışı sorulduğunda.`,
        keywords: ['Linearität', 'Zeitinvarianz', r`\(H(F)\)`, r`\(\varphi(F)\)`, 'Euler / Fazör'],
        steps: [
          r`<strong>LTI testi için:</strong> Önce sıfır testi yap (\(s \equiv 0 \implies g \equiv 0\)); sonra \(\operatorname{Tr}\{a_1 s_1 + a_2 s_2\} \stackrel{?}{=} a_1 g_1 + a_2 g_2\) (lineerlik) ve \(\operatorname{Tr}\{s(t-t_0)\} \stackrel{?}{=} g(t-t_0)\) (zamanla değişmezlik) kontrol et.`,
          r`<strong>Frekans yanıtı için:</strong> Empedanslarla (\(Z_R = R\), \(Z_C = \frac{1}{j2\pi F C}\), \(Z_L = j2\pi F L\)) \(H(F)\) yaz, paydanın eşleniğiyle çarpıp \(\operatorname{Re}\{H\}\) ve \(\operatorname{Im}\{H\}\) ayır.`,
          r`Genliği \(|H(F)| = \sqrt{\operatorname{Re}^2 + \operatorname{Im}^2}\), fazı ise bölgeye bakarak hesapla; çıkışta genliği \(|H(F)|\) ile çarp, faza \(\varphi(F)\) ekle.`
        ],
        formula: r`\[g(t) = \hat{s}\,|H(F)|\cos\!\big(2\pi F t + \varphi_s + \varphi(F)\big), \qquad \operatorname{Re}\{H\} < 0 \implies \varphi = \arctan\!\left(\frac{\operatorname{Im}}{\operatorname{Re}}\right) \pm \pi\]`,
        trap: r`\(g(t) = s(t) + 5\) <strong>lineer değildir</strong> (\(0 \mapsto 5 \neq 0\))! \(s(2t)\), \(s(-t)\), \(t\cdot s(t)\) ve \(s(t)\cos(2\pi F t)\) lineer ama <strong>zamanla değişendir</strong>. Fazda \(\operatorname{Re}\{H\} < 0\) iken \(\arctan(\operatorname{Im}/\operatorname{Re})\) 2./3. bölgeyi kaçırır (Q2: \(+\pi\), Q3: \(-\pi\)).`,
        check: r`\(F \to 0\) (DC) ve \(F \to \infty\) sınırlarında kondansatörü açık/kısa devre yapıp \(|H|\) sonucunu kontrol et; Casio <code>MODE 2 (CMPLX)</code> <code>▶r∠θ</code> veya <code>Pol(Re, Im)</code> ile fazı doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V01B · Frekans Yanıtı, RC & LTI', href: '../et3/index.html#sec-et3-v01-rc-lti' },
          { kind: 'Übung', label: 'Aufgabe 1.1–1.2 & 1.4', href: '../et3/uebung/index.html#sec-u-kap1/a1-1' },
          { kind: 'KGÜ', label: 'Aufgabe 1.2, 1.4–1.5', href: '../et3/kgu/index.html#sec-k-kap1/k1-4' }
        ]
      },
      {
        id: 'et3-03',
        code: 'ET3-03',
        course: 'et3',
        topic: 'et3-time',
        title: r`Sürekli Faltung (Konvolüsyon) \(g(t) = s(t) * h(t)\) — Grafik & Parçalı İntegral`,
        teaser: r`İki dikdörtgen (\(\operatorname{rect}*\operatorname{rect}\)), üçgen veya \(\operatorname{rect} * h_{\text{RC}}(t)\) faltungu, ya da destek aralığı / alan sorulduğunda.`,
        cue: r`Soruda \(g(t) = s(t) * h(t) = \int_{-\infty}^{\infty} s(\tau)\,h(t-\tau)\,d\tau\), LTI sistemde bilinen \(s(t)\) ve \(h(t)\) ile zaman çıkışı, grafik faltung (yamuk/üçgen) veya \(\Sha(t) * \Lambda(t)\) geçiyorsa.`,
        keywords: ['Faltung', r`\(s(t) * h(t)\)`, r`\(\operatorname{rect}*\operatorname{rect}\)`, 'Destek aralığı (Träger)'],
        steps: [
          r`Daha basit şekli seç (komütatif: \(s*h = h*s\)): \(\tau\)-ekseninde birini sabit tut, diğerini önce aynala (\(h(-\tau)\)), sonra \(t\) kadar kaydır (\(h(t-\tau)\)).`,
          r`Örtüşmenin başladığı, değiştiği ve bittiği kritik \(t\) aralıklarını (Fallunterscheidung) net biçimde böl.`,
          r`Her aralıkta örtüşen \([\tau_{\text{alt}}, \tau_{\text{üst}}]\) sınırlarıyla \(\tau\)'ya göre integrali al; \(t\)'ye bağlı çarpanları (\(e^{-t/(RC)}\) gibi) integral dışına çıkar.`
        ],
        formula: r`\[g(t) = \int_{-\infty}^{\infty} s(\tau)\,h(t-\tau)\,d\tau, \qquad \operatorname{supp}(s*h) = [t_{s1}+t_{h1},\; t_{s2}+t_{h2}]\]`,
        trap: r`İntegral değişkeni \(\tau\)'dur; \(t\) terimini \(\tau\) gibi integre etmek veya \(h(t-\tau)\)'da kaydırma yönünü ters almak en sık hatadır. Ayrıca iki dikdörtgenin eşit genişlikli olması üçgen, farklı genişlikli olması <strong>yamuk</strong> üretir.`,
        check: r`Komşu \(t\) bölgelerinin sınır noktalarında iki parçalı formül aynı değeri vermeli (süreklilik kontrolü) ve toplam alan \(\int g(t)\,dt = \left(\int s\,dt\right)\left(\int h\,dt\right)\) eşitliğini sağlamalıdır.`,
        links: [
          { kind: 'Vorlesung', label: 'V02A · Faltung & Cebir', href: '../et3/index.html#sec-et3-v02-faltung' },
          { kind: 'Übung', label: 'Aufgabe 1.5–1.6, 1.8–1.10', href: '../et3/uebung/index.html#sec-u-kap1/a1-5' },
          { kind: 'KGÜ', label: 'Aufgabe 1.6–1.8, 1.12–1.14', href: '../et3/kgu/index.html#sec-k-kap1/k1-6' }
        ]
      },
      {
        id: 'et3-04',
        code: 'ET3-04',
        course: 'et3',
        topic: 'et3-time',
        title: r`Dirac \(\delta(bt+c)\), Basamak→Dürtü (\(h_\varepsilon \leftrightarrow h\)), Kausalität & BIBO`,
        teaser: r`Dirac çarpımı/faltungu, basamak yanıtından dürtü yanıtı bulma veya sistemin kausal / BIBO-stabil testi istendiğinde.`,
        cue: r`İfadede \(\delta(bt+c)\), \(\delta'(t)\), \(s(t)\cdot\delta(t-T)\) vs \(s(t)*\delta(t-T)\), basamak yanıtı \(h_\varepsilon(t)\) verilip \(h(t)\) sorulması ya da <code>"kausal / BIBO-stabil?"</code> testi varsa.`,
        keywords: [r`\(\delta(bt+c)\)`, 'Siebeigenschaft', r`\(h(t)=\frac{d}{dt}h_\varepsilon(t)\)`, 'Kausalität', 'BIBO'],
        steps: [
          r`<strong>Dirac ölçekleme:</strong> İçeride \(b\) parantezine al ve mutlak değerle böl: \(\delta(bt+c) = \frac{1}{|b|}\,\delta\!\left(t+\frac{c}{b}\right)\). Çarpmada \(s(t)\delta(t-T)=s(T)\delta(t-T)\), faltungda \(s(t)*\delta(t-T)=s(t-T)\) yaz.`,
          r`<strong>Basamak→Dürtü:</strong> \(h(t)=\frac{d}{dt}h_\varepsilon(t)\) alırken çarpım türevini uygula: \(\frac{d}{dt}[f(t)\varepsilon(t)] = f'(t)\varepsilon(t) + f(0)\delta(t)\).`,
          r`<strong>Kausalität & BIBO:</strong> \(t < 0\) için \(h(t)=0\) ise kausal; \(\int_{-\infty}^{\infty}|h(\tau)|\,d\tau < \infty\) ise BIBO-stabildir.`
        ],
        formula: r`\[\delta(bt) = \frac{1}{|b|}\delta(t), \qquad h(t) = \frac{d}{dt}h_\varepsilon(t), \qquad \text{BIBO-stabil} \iff \int_{-\infty}^{\infty} |h(t)|\,dt < \infty\]`,
        trap: r`\(\delta(-t) = +\delta(t)\) (başına eksi gelmez!). \(f(0)\neq 0\) olan basamak yanıtlarında \(f(0)\delta(t)\) darbesini silme! Ayrıca türev alıcı (\(h(t)=\delta'(t)\)) kausaldır ama <strong>BIBO-instabildir</strong>.`,
        check: r`Çarpım mı faltung mu ayır: çarpmada \(\delta\) kalır, faltungda sinyal kayar ve \(\delta\) gider. \(h_\varepsilon(0^+)\) sıçraması kadar \(h(t)\) içinde \(\delta(t)\) ağırlığı bulunmalıdır.`,
        links: [
          { kind: 'Vorlesung', label: 'V02B · Dirac, Kausalität & BIBO', href: '../et3/index.html#sec-et3-v02v03-dirac' },
          { kind: 'Übung', label: 'Aufgabe 1.11–1.13', href: '../et3/uebung/index.html#sec-u-kap1/a1-11' },
          { kind: 'KGÜ', label: 'Aufgabe 1.9 & 1.11', href: '../et3/kgu/index.html#sec-k-kap1/k1-4' }
        ]
      },
      {
        id: 'et3-05',
        code: 'ET3-05',
        course: 'et3',
        topic: 'et3-laplace',
        title: r`İki Yanlı Laplace (\(\mathcal{L}_2\)), KB (ROC) Şeritleri ve Eindeutigkeit (4 Durum)`,
        teaser: r`\(S(p)\) ve Konvergenzbereich (KB) istendiğinde, PN-diyagramı taralı verildiğinde veya aynı \(S(p)\) için olası tüm zaman sinyalleri sorulduğunda.`,
        cue: r`Soruda \(p = \sigma + j2\pi f\), \(\mathcal{L}_1 / \mathcal{L}_2\), taralı \(p\)-düzlemi (PN-Diagramm), <code>"Konvergenzbereich (KB)"</code>, <code>"Mögliche Zeitsignale"</code> veya kutup iptali ile KB genişlemesi geçiyorsa.`,
        keywords: [r`\(p=\sigma+j2\pi f\)`, 'KB / ROC', 'PN-Diagramm', 'Eindeutigkeit (R/R, L/L, L/R, R/L)'],
        steps: [
          r`Sağ yanlı (kausal) terimleri \(e^{-bt}\varepsilon(t) \fcorr \frac{+1}{p+b}\) (\(\operatorname{Re}\{p\} > -\operatorname{Re}\{b\}\)), sol yanlı (antikausal) terimleri \(e^{-bt}\varepsilon(-t) \fcorr \frac{-1}{p+b}\) (\(\operatorname{Re}\{p\} < -\operatorname{Re}\{b\}\)) olarak yaz.`,
          r`Toplam sinyalin KB'sini alt KB'lerin <strong>kesişimi</strong> olarak al (kutup-sıfır iptali varsa KB genişleyebilir!). KB asla kutup içeremez ve tek parça dikey şerit/yarı düzlemdir.`,
          r`Ters dönüşümde (Eindeutigkeit) her kutup teriminin KB'ye göre solunda mı (sağ yanlı \(+\)) sağında mı (sol yanlı \(-\)) kaldığını belirle; kesişim boşsa (R/L: \(\emptyset\)) "zaman sinyali yoktur" yaz.`
        ],
        formula: r`\[e^{-bt}\varepsilon(t) \fcorr \frac{1}{p+b}\;(\sigma > -\operatorname{Re}\{b\}), \qquad e^{-bt}\varepsilon(-t) \fcorr -\frac{1}{p+b}\;(\sigma < -\operatorname{Re}\{b\})\]`,
        trap: r`RWTH IENT'de Laplace değişkeni <strong>\(p\)</strong>'dir (asla \(s\) değil!). Antikausal terimde baştaki <strong>eksi işaretini</strong> ve ters eşitsizliği (\(\sigma < \dots\)) unutmak en büyük puan kaybıdır. Ayrıca BIBO-stabil \(\iff \sigma=0 \in \text{KB}\) (kausal ise tüm kutuplar LHP'de).`,
        check: r`Seçtiğin KB şeridinin içinde hiç \(\times\) kutbu kalmamalı; Fourier dönüşümü varlığı soruluyorsa \(\sigma = 0\) sanal ekseninin KB içinde olup olmadığını kontrol et.`,
        links: [
          { kind: 'Vorlesung', label: 'V03B · Laplace, KB & PN', href: '../et3/index.html#sec-et3-v03v04-laplace' },
          { kind: 'Vorlesung', label: 'V04B · Eindeutigkeit (4 Durum)', href: '../et3/index.html#sec-et3-v04-eindeutig' },
          { kind: 'Übung', label: 'Aufgabe 2.1–2.4 (16 PN-ROC)', href: '../et3/uebung/index.html#sec-u-kap2/a2-1' },
          { kind: 'KGÜ', label: 'Aufgabe 2.1–2.2, 2.4–2.5', href: '../et3/kgu/index.html#sec-k-kap2/k2-1' }
        ]
      },
      {
        id: 'et3-06',
        code: 'ET3-06',
        course: 'et3',
        topic: 'et3-laplace',
        title: r`DGL / Devreden \(H(p)\) → Basit Kesirlere Ayırma (PBZ) → Dürtü Yanıtı \(h(t)\)`,
        teaser: r`Rasyonel \(H(p)\) veya DGL verilip tekil kutup (Zuhaltemethode), \(k\)-katlı kutup ya da \(Q=P\) durumu üzerinden \(h(t)\) istendiğinde.`,
        cue: r`Diferansiyel denklem \(\sum \alpha_n g^{(n)} = \sum \beta_m s^{(m)}\) veya rasyonel \(H(p) = \frac{Z(p)}{N(p)}\) (paydada \((p+a)(p+b)\), \((p+a)^k\) veya \((p+\alpha)^2+\omega_0^2\)) verilip \(h(t)\) isteniyorsa.`,
        keywords: ['PBZ', 'Zuhaltemethode', r`\(Q=P \implies A_0\delta(t)\)`, r`\((p-p_P)^k\)`, 'Koeffizientenvergleich'],
        steps: [
          r`DGL'den \(\frac{d^n}{dt^n} \leftrightarrow p^n\) ile \(H(p)\) kur. Dereceleri karşılaştır: <strong>\(Q = P\) ise önce polinom bölmesi veya \(A_0 = \lim_{p\to\infty} H(p) = H_0\) ile sabit terimi ayır</strong> (\(A_0\delta(t)\) üretir!).`,
          r`Paydayı köklerine ayır: basit kutuplarda Zuhaltemethode \(A_i = [H(p)(p-p_{P,i})]_{p=p_{P,i}}\); \(k\)-katlı kutupta \(\sum_{j=1}^k \frac{A_{i,j}}{(p-p_P)^j}\) açıp türev formülü veya katsayı karşılaştırma (Koeffizientenvergleich) kullan.`,
          r`Verilen KB'ye göre her terimi zaman alanına çevir: \(\frac{1}{(p+\alpha)^n} \rcorr \frac{t^{n-1}}{(n-1)!}e^{-\alpha t}\varepsilon(t)\).`
        ],
        formula: r`\[H(p) = A_0 + \sum_i \sum_{j=1}^{k_i} \frac{A_{i,j}}{(p-p_{P,i})^j}, \qquad A_{i,j} = \frac{1}{(k_i-j)!}\lim_{p\to p_{P,i}} \frac{d^{k_i-j}}{dp^{k_i-j}}\!\Big[H(p)(p-p_{P,i})^{k_i}\Big]\]`,
        trap: r`\(Q = P\) iken \(A_0\) ayrılmadan PBZ yapılırsa denklem bozulur! Çoklu kutupta \((p+a)^k\) basit kapatma yöntemi yalnızca en yüksek kuvvet \(A_{i,k}\) için çalışır; alt terimler için türev veya katsayı karşılaştırma şarttır.`,
        check: r`PBZ katsayılarını bulduktan sonra rastgele (kutup olmayan) bir sayı, örn. \(p=0\) veya \(p=1\), hem orijinal \(H(p)\)'de hem PBZ toplamında yerine koyup Casio <code>CALC</code> ile eşitliğini doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V05 · İleri PBZ & Çift Kutup', href: '../et3/index.html#sec-et3-v05-laplace-stab' },
          { kind: 'Übung', label: 'Aufgabe 2.5–2.6', href: '../et3/uebung/index.html#sec-u-kap2/a2-5' },
          { kind: 'KGÜ', label: 'Aufgabe 2.3 & 2.7–2.8', href: '../et3/kgu/index.html#sec-k-kap2/k2-3' }
        ]
      },
      {
        id: 'et3-07',
        code: 'ET3-07',
        course: 'et3',
        topic: 'et3-laplace',
        title: r`Seri RLC Devresi (Kriech-, Grenz-, Schwingfall) ve \(p\)-Düzlemi Stabilite (\(\xi \le 0\))`,
        teaser: r`\(R\)–\(L\)–\(C\) devresinde sönüm durumu, kutup çemberi (Polkreis), \(u_2(t)\), \(i(t)\) veya kararlılık sınırı sorulduğunda.`,
        cue: r`Seri \(R, L, C\) devresinde anahtarlanan giriş (basamak/sinüs), karakteristik denklem \(Lp^2 + Rp + \frac{1}{C} = 0\), <code>Kriechfall / Grenzfall / Schwingfall</code>, Polkreis ya da \(R=0\) kararlılık analizi isteniyorsa.`,
        keywords: [r`\(\omega_0 = \frac{1}{\sqrt{LC}}\)`, r`\(\xi = \frac{a}{\omega_0}\)`, 'Kriech/Grenz/Schwingfall', r`\(i(t)=C\dot{u}_2(t)\)`],
        steps: [
          r`\(p\)-alanında empedans bölücü ile \(H(p) = \frac{\omega_0^2}{p^2 + 2a p + \omega_0^2}\) yaz; burada \(a = \frac{R}{2L}\), \(\omega_0 = \frac{1}{\sqrt{LC}}\) ve sönüm oranı \(\xi = \frac{a}{\omega_0}\).`,
          r`\(\xi\) değerine göre 3 durumu ayır: \(\xi > 1\) Kriechfall (iki reel kutup, \(\sinh\)), \(\xi = 1\) Grenzfall (çift kutup \(p=-a\), \(t e^{-at}\)), \(0 < \xi < 1\) Schwingfall (eşlenik kutuplar \(\omega_0\) yarıçaplı Polkreis üzerinde, \(e^{-at}\sin/\cos(\omega_e t)\)).`,
          r`Çıkış \(U_2(p) = H(p)U_1(p)\) için PBZ ile \(u_2(t)\)'yi bul; kondansatör akımını \(i(t) = C\,\frac{du_2}{dt}\) (basamak girişte \(i(t)=C\cdot B\cdot h(t)\)) ile çıkar.`
        ],
        formula: r`\[p_{P1,2} = -a \pm \sqrt{a^2 - \omega_0^2}, \qquad \omega_e = \omega_0\sqrt{1-\xi^2}\;(\xi<1), \qquad i(t) = C\frac{du_2(t)}{dt}\]`,
        trap: r`Kayıpsız osilatörde (\(R=0 \implies \xi=0\)) kutuplar tam \(j2\pi f\) ekseni üzerindedir (\(\sigma=0\)); bu sistem <strong>BIBO-instabildir</strong> (\(\omega_0\) ile uyarılınca genlik sonsuza büyür)!`,
        check: r`Basamak girişinde \(u_2(0^+)=0\), \(u_2(\infty)=B\) ve \(i(0^+)=0\), \(i(\infty)=0\) sınır koşullarını kontrol et; kökleri Casio <code>MODE 5 → 3</code> ile doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V04C · RLC & Lab 5', href: '../et3/index.html#sec-et3-v04-rlc' },
          { kind: 'Vorlesung', label: 'V05 · p-Düzlemi Stabilite', href: '../et3/index.html#sec-et3-v05-laplace-stab' },
          { kind: 'Übung', label: 'Aufgabe 2.7–2.8', href: '../et3/uebung/index.html#sec-u-kap2/a2-7' }
        ]
      },
      {
        id: 'et3-08',
        code: 'ET3-08',
        course: 'et3',
        topic: 'et3-synth',
        title: r`Blok Diyagram Cebiri, Geri Besleme ve İdeal OpAmp Aktif Filtreleri`,
        teaser: r`Kaskat/paralel/geri besleme blokları veya ideal OV (OpAmp) devresi verilip \(H(p)\) ve DGL / \(h(t)\) sorulduğunda.`,
        cue: r`Sistem blok şemasında \(H_1(p), H_2(p)\) geri besleme halkası, Direkt/Kaskat/Paralel form sentezi ya da ideal OpAmp (\(R_i\to\infty\), \(v_0\to\infty\), MFB devresi) verilip \(H(p) = \frac{U_2(p)}{U_1(p)}\) isteniyorsa.`,
        keywords: ['Rückkopplung', 'Virtueller Kurzschluss', r`\(-Z_{\text{fb}}/Z_{\text{in}}\)`, 'MFB', 'Direkt/Kaskat/Paralel'],
        steps: [
          r`<strong>Blok diyagramda:</strong> Kaskat çarpılır (\(H_1 H_2\)), paralel toplanır (\(H_1+H_2\)), geri beslemede toplam düğüm işaretine bak: negatif geri besleme \(\frac{H_1}{1+H_1 H_2}\), pozitif geri besleme \(\frac{H_1}{1-H_1 H_2}\).`,
          r`<strong>İdeal OpAmp'ta:</strong> Giriş akımlarını sıfır al (\(I^- = I^+ = 0\)) ve negatif geri beslemede sanal kısa devre yaz (\(U^- = U^+\)). Empedanslarla (\(Z_R = R\), \(Z_C = \frac{1}{pC}\)) düğüm akım denklemini (KCL) kur.`,
          r`Tek düğümlü eviren yapıda \(H(p) = -\frac{Z_{\text{fb}}}{Z_{\text{in}}}\), evirmeyen yapıda \(H(p) = 1 + \frac{Z_{\text{fb}}}{Z_1}\) uygula; çok düğümlü (MFB) devrede ara düğüm gerilimi \(U_K(p)\)'yi eleyip \(H(p)\)'yi çek.`
        ],
        formula: r`\[H_{\text{neg. FB}}(p) = \frac{H_1(p)}{1 + H_1(p)H_2(p)}, \qquad H_{\text{inv}}(p) = -\frac{Z_{\text{fb}}(p)}{Z_{\text{in}}(p)}\]`,
        trap: r`Eviren OpAmp integratör (\(H(p)=-\frac{1}{pRC}\)) ve türev alıcıda (\(H(p)=-pRC\)) <strong>eksi işareti</strong> unutma! Ayrıca blok sentezinde \(Q > P\) ise türev alıcılar elenemez (fiziksel gerçekleme sınırı).`,
        check: r`\(p \to 0\) (kondansatör açık devre) ve \(p \to \infty\) (kondansatör kısa devre) durumlarında devrenin DC/HF kazancına bakıp \(H(p)\) limitleriyle eşleştir.`,
        links: [
          { kind: 'Vorlesung', label: 'V06A · Sentez, OpAmp & Lab 6', href: '../et3/index.html#sec-et3-v06-synth-opamp' },
          { kind: 'Übung', label: 'Aufgabe 2.9–2.11 (Blok & 6 OpAmp)', href: '../et3/uebung/index.html#sec-u-kap2/a2-9' },
          { kind: 'KGÜ', label: 'Aufgabe 2.6 (İntegratör Blok)', href: '../et3/kgu/index.html#sec-k-kap2/k2-6' }
        ]
      },
      {
        id: 'et3-09',
        code: 'ET3-09',
        course: 'et3',
        topic: 'et3-synth',
        title: r`Butterworth Alçak Geçiren Filtre Tasarımı (\(P = 1, 2, 3\))`,
        teaser: r`Maksimal düz (maximal flach) alçak geçiren filtre, kesim frekansı \(\omega_g\) ve \(R, L, C\) bileşen değerleri sorulduğunda.`,
        cue: r`Soruda <code>"Butterworth-Tiefpass"</code>, mertebe \(P \in \{1,2,3\}\), kesim frekansı \(\omega_g = 2\pi f_g\) (\(-3\,\text{dB}\) noktası) veya \(H(p)\) kutup geometrisinden \(R, L, C\) seçimi isteniyorsa.`,
        keywords: ['Butterworth', r`\(|H(f)|^2 = \frac{1}{1+(f/f_g)^{2P}}\)`, r`\(R = \sqrt{\frac{2L}{C}}\)`, r`\(\xi = \frac{1}{\sqrt{2}}\)`],
        steps: [
          r`\(p\)-düzlemi sol yarı düzleminde (LHP) yarıçapı \(\omega_g\) olan yarım çember üzerine \(P\) adet kutbu \(\frac{180^\circ}{P}\) açı aralığıyla simetrik yerleştir (sıfırların hepsi \(\infty\)'dadır).`,
          r`Mertebeye göre standart payda polinomunu yaz: \(P=1:\; p+\omega_g\); \(P=2:\; p^2+\sqrt{2}\omega_g p+\omega_g^2\); \(P=3:\; (p+\omega_g)(p^2+\omega_g p+\omega_g^2) = p^3+2\omega_g p^2+2\omega_g^2 p+\omega_g^3\).`,
          r`Devre transfer fonksiyonunun katsayılarını Butterworth polinomuyla eşitleyip \(R, L, C\) değerlerini çöz (2. mertebe seri RLC'de \(\omega_g = \frac{1}{\sqrt{LC}}\) ve \(R = \sqrt{\frac{2L}{C}}\)).`
        ],
        formula: r`\[|H(f)| = \frac{1}{\sqrt{1+(f/f_g)^{2P}}}, \qquad P=2:\; H(p) = \frac{\omega_g^2}{p^2 + \sqrt{2}\omega_g p + \omega_g^2}\]`,
        trap: r`\(P=2\) Butterworth için sönüm oranı \(\xi = \frac{1}{\sqrt{2}}\)'dir (kutuplar negatif reel eksenle \(\pm 45^\circ\) yapar); RLC eşlemesinde \(R = 2\sqrt{L/C}\) değil <strong>\(R = \sqrt{2L/C}\)</strong> çıkar!`,
        check: r`\(f = 0\)'da \(|H(0)| = 1\) ve tam kesim frekansında \(f = f_g\) iken \(|H(f_g)| = \frac{1}{\sqrt{2}} \approx -3{,}01\,\text{dB}\) çıktığını doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V06A · Butterworth & Lab 6', href: '../et3/index.html#sec-et3-v06-synth-opamp' },
          { kind: 'Übung', label: 'Aufgabe 2.8 (Butterworth)', href: '../et3/uebung/index.html#sec-u-kap2/a2-8' }
        ]
      },
      {
        id: 'et3-10',
        code: 'ET3-10',
        course: 'et3',
        topic: 'et3-fourier',
        title: r`Periyodik Sinyallerde Fourier Serisi \(S_p(k)\), Simetri, Parseval Gücü & Gibbs`,
        teaser: r`Periyodik \(s_p(t)\) için kompleks/reel harmonikler, LTI çıkış harmonikleri, efektif değer (\(S_{\text{eff}}\)) veya Gibbs aşımı sorulduğunda.`,
        cue: r`Periyot \(T = 1/F\) ile tekrarlayan sinyal (kare, üçgen, testere, parabol veya kosinüs toplamı) verilip \(S_p(k)\), \(a_k, b_k\), Parseval gücü \(L_s = S_{\text{eff}}^2\), LTI çıkışı \(G_p(k)\) ya da Gibbs soruluyorsa.`,
        keywords: [r`\(S_p(k)\)`, r`\(b_k = -2\operatorname{Im}\{S_p(k)\}\)`, 'Parseval', 'Effektivwert', 'Gibbs (~%8.95)'],
        steps: [
          r`Sinyal \(\cos/\sin\) toplamıysa integral alma — doğrudan Euler ile \(e^{\pm j2\pi k F t}\) katsayılarını \(S_p(k)\) olarak oku. Parçalı periyodikse önce \(S_p(0) = \frac{1}{T}\int_T s_p(t)\,dt\) (DC) değerini ayrı hesapla.`,
          r`\(k \neq 0\) için \(S_p(k) = \frac{1}{T}\int_T s_p(t)e^{-j2\pi k F t}\,dt\) al (çift/tek simetri ve zaman kaydırma \(t - T/2 \Rightarrow (-1)^k\) kısayollarını kullan!).`,
          r`LTI filtreden geçişte her harmoniği ayrı çarp: \(G_p(k) = S_p(k)\cdot H(kF)\). Ortalama güç ve efektif değer için Parseval yaz: \(L_s = \sum_{k=-\infty}^{\infty} |S_p(k)|^2\).`
        ],
        formula: r`\[s_p(t) = S_p(0) + 2\sum_{k=1}^{\infty}\!\Big[\operatorname{Re}\{S_p(k)\}\cos(2\pi kFt) - \operatorname{Im}\{S_p(k)\}\sin(2\pi kFt)\Big], \qquad L_s = \sum_{k=-\infty}^{\infty}|S_p(k)|^2\]`,
        trap: r`Reel formda sinüs katsayısı <strong>\(b_k = -2\operatorname{Im}\{S_p(k)\}\)</strong> eksi işaretlidir! Ayrıca <strong>Wechselanteil-Effektivwert</strong> (sadece AC) ile <strong>toplam Effektivwert</strong> (\(S_p(0)^2\) dahil) farkına dikkat et (Übung 3.8d). Gibbs aşımı (~%8.95) \(N\to\infty\) ile yok olmaz!`,
        check: r`Reel sinyalde \(S_p(-k) = S_p^*(k)\) eşlenik simetrisi tutmalı; Casio <code>∫dx</code> (RAD) ile \(S_p(0)\) ve \(L_s = \frac{1}{T}\int_T |s_p(t)|^2 dt\) değerini saniyede doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V06B · Fourier-Reihen, Parseval & Gibbs', href: '../et3/index.html#sec-et3-v06v07-fourier-series' },
          { kind: 'Übung', label: 'Aufgabe 3.1–3.9', href: '../et3/uebung/index.html#sec-u-kap3/a3-1' },
          { kind: 'KGÜ', label: 'Aufgabe 3.1–3.8', href: '../et3/kgu/index.html#sec-k-kap3/k3-1' }
        ]
      },
      {
        id: 'et3-11',
        code: 'ET3-11',
        course: 'et3',
        topic: 'et3-fourier',
        title: r`Fourier Dönüşümü (\(\operatorname{rect}\fcorr\operatorname{si}\), Dualite) ve Tekil Sinyaller (\(\cos/\sin\), \(\Sha\), \(\varepsilon\))`,
        teaser: r`Aperiyodik sinyal spektrumu \(S(f)\), bant genişliği, enerji integrali veya \(\cos/\sin\), Dirac tarağı \(\Sha(t)\), basamak \(\varepsilon(t)\) dönüşümü sorulduğunda.`,
        cue: r`\(s(t) \fcorr S(f)\), \(\operatorname{rect}(t/T)\), \(\Lambda(t)\), \(\operatorname{si}(\pi f T)\), zaman/frekans ötelemesi, ölçekleme \(s(bt)\), dualite, \(\cos(2\pi Ft)\), \(\sin(2\pi Ft)\), \(\Sha(t)\) veya \(\varepsilon(t)\) dönüşümü isteniyorsa.`,
        keywords: [r`\(\operatorname{rect}(t/T) \fcorr |T|\operatorname{si}(\pi T f)\)`, 'Dualität', 'Ähnlichkeit', r`\(\Sha(t)\)`, r`\(\varepsilon(t)\)`],
        steps: [
          r`Doğrudan integrale dalmadan temel çiftlerden kur: \(\operatorname{rect}(t/T) \fcorr |T|\operatorname{si}(\pi T f)\), \(\Lambda(t/T) \fcorr |T|\operatorname{si}^2(\pi T f)\), \(e^{-at}\varepsilon(t) \fcorr \frac{1}{a+j2\pi f}\).`,
          r`Teoremleri sırayla uygula: öteleme \(s(t-t_0) \fcorr S(f)e^{-j2\pi f t_0}\), ölçekleme \(s(bt) \fcorr \frac{1}{|b|}S(f/b)\), dualite \(S(t) \fcorr s(-f)\), zaman çarpımı \(\leftrightarrow\) frekans faltungu.`,
          r`Tekil sinyallerde dağıtım çiftlerini yaz: \(\cos(2\pi Ft) \fcorr \frac{1}{2}[\delta(f+F)+\delta(f-F)]\), \(\sin(2\pi Ft) \fcorr \frac{j}{2}[\delta(f+F)-\delta(f-F)]\), \(\varepsilon(t) \fcorr \frac{1}{j2\pi f} + \frac{1}{2}\delta(f)\), \(\sum \delta(t-nT) \fcorr \frac{1}{T}\sum \delta(f-k/T)\).`
        ],
        formula: r`\[s(bt) \fcorr \frac{1}{|b|}S\!\left(\frac{f}{b}\right), \qquad \varepsilon(t) \fcorr \frac{1}{j2\pi f} + \frac{1}{2}\delta(f), \qquad E = \int_{-\infty}^{\infty}|s(t)|^2 dt = \int_{-\infty}^{\infty}|S(f)|^2 df\]`,
        trap: r`\(\sin(2\pi Ft)\) spektrumunda \(f=-F\)'de <strong>\(+j/2\)</strong>, \(f=+F\)'de <strong>\(-j/2\)</strong> bulunur! Basamak \(\varepsilon(t)\) dönüşümünde türev kuralı DC terimi siler; \(\frac{1}{2}\delta(f)\) eklenmezse yanlıştır! İdeal alçak geçiren \(h(t)=\operatorname{si}(\pi t)\) kausal değildir.`,
        check: r`\(S(0) = \int_{-\infty}^{\infty} s(t)\,dt\) (sinyalin alanı) ve \(s(0) = \int_{-\infty}^{\infty} S(f)\,df\) kontrolü ile katsayı/ölçek hatasını 3 saniyede yakala.`,
        links: [
          { kind: 'Vorlesung', label: 'V07B · Fourier-Transf., si & Ш(t)', href: '../et3/index.html#sec-et3-v07v08-fourier-trans' },
          { kind: 'Übung', label: 'Aufgabe 3.10–3.14', href: '../et3/uebung/index.html#sec-u-kap3/a3-10' },
          { kind: 'KGÜ', label: 'Aufgabe 3.9–3.14', href: '../et3/kgu/index.html#sec-k-kap3/k3-9' }
        ]
      },
      {
        id: 'et3-12',
        code: 'ET3-12',
        course: 'et3',
        topic: 'et3-fourier',
        title: r`Hilbert Dönüşümü, Analitik Sinyal \(s_+(t)\), İntegrasyon Teoremi & STFT`,
        teaser: r`\(\frac{1}{\pi t}\) ile faltung, kausal sinyalin \(\operatorname{Re}\{S\}\leftrightarrow\operatorname{Im}\{S\}\) bağı, \(s_+(t)\) veya STFT pencereleme (Rect/Hann/Gauß) sorulduğunda.`,
        cue: r`Soruda Hilbert transformatörü \(h_H(t)=\frac{1}{\pi t} \fcorr -j\operatorname{sgn}(f)\), analitik sinyal \(s_+(t)\), kausal sinyal gerçel/sanal spektrum ilişkisi, \(\int_{-\infty}^t s(\tau)\,d\tau\) veya STFT penceresi \(w(\tau-t)\) geçiyorsa.`,
        keywords: ['Hilbert-Transformation', r`\(s_+(t)\)`, r`\(-j\operatorname{sgn}(f)\)`, 'STFT / Gabor', r`\(\sum w(\tau-nT)=c\)`],
        steps: [
          r`<strong>Hilbert hesabı:</strong> Spektrumu kolaysa frekans alanında \(S_H(f) = -j\operatorname{sgn}(f)\cdot S(f)\) çarpıp ters FT al; zaman alanında ise Cauchy esas değeriyle \(s_H(t) = s(t) * \frac{1}{\pi t}\) hesapla.`,
          r`<strong>Analitik sinyal & kausallık:</strong> \(S_+(f) = S(f)\varepsilon(f)\) (negatif frekanslar sıfır) \(\rcorr s_+(t) = \frac{1}{2}[s(t) + j\,s_H(t)]\); kausal reel sinyalde \(\operatorname{Im}\{S\} = -\operatorname{Re}\{S\}*\frac{1}{\pi f}\).`,
          r`<strong>STFT & İntegrasyon:</strong> STFT'de pencere süresi \(T_0\uparrow \implies\) frekans çözünürlüğü artar, zaman çözünürlüğü azalır; geri çatma şartı \(\sum_n w(\tau-nT) = c\). İntegrasyon teoremi \(\int_{-\infty}^t s(\tau)\,d\tau \fcorr \frac{S(f)}{j2\pi f} + \frac{1}{2}S(0)\delta(f)\).`
        ],
        formula: r`\[H_H(f) = -j\operatorname{sgn}(f) \rcorr \frac{1}{\pi t}, \qquad s_+(t) = \frac{1}{2}\big(s(t)+j\,s_H(t)\big), \qquad s(t) = 2\operatorname{Re}\{s_+(t)\}\]`,
        trap: r`İntegrasyon teoremi \(S(f)\) içinde <strong>\(f=0\)'da Dirac varsa kullanılmaz</strong>! Çift Hilbert uygulaması \(-s(t)\) (eksi!) verir. STFT'de <strong>Gauß (Gabor) penceresi</strong> \(\sum w(\tau-nT)=c\) şartını tam sağlayamadığı için ayrık STFT kesitlerinden mükemmel geri çatılamaz.`,
        check: r`Hilbert-Allpass fazı \(-\frac{\pi}{2}\operatorname{sgn}(f)\) olduğundan \(\cos(2\pi Ft) \mapsto +\sin(2\pi Ft)\) ve \(\sin(2\pi Ft) \mapsto -\cos(2\pi Ft)\) dönüşümünü referans test olarak kontrol et.`,
        links: [
          { kind: 'Vorlesung', label: 'V09 · Hilbert, Analytisches Signal & STFT', href: '../et3/index.html#sec-et3-v09-hilbert-stft' },
          { kind: 'Übung', label: 'Aufgabe 3.15 (a–d · Hilbert)', href: '../et3/uebung/index.html#sec-u-kap3/a3-15' },
          { kind: 'KGÜ', label: 'Aufgabe 3.11 (Kausal Gerçel Kısım)', href: '../et3/kgu/index.html#sec-k-kap3/k3-11' }
        ]
      },
      {
        id: 'et3-13',
        code: 'ET3-13',
        course: 'et3',
        topic: 'et3-discrete',
        title: r`PN-Bode, Örnekleme Teoremi (\(R \ge 2f_g\)), Aliasing \(\tilde{F}_1\) & ZOH / Bandpass Örnekleme`,
        teaser: r`Minimum örnekleme hızı \(R\), sahte frekans (Aliasing) hesabı, ZOH basamak telafisi (\(1/\operatorname{si}\)) veya bant geçiren örnekleme sorulduğunda.`,
        cue: r`Soruda Abtastrate \(R = 1/T\), Nyquist koşulu, <code>Aliasing</code> eğrisi \(f_A(F)\), \(f_0 < |f| < 2f_0\) Bandpass örneklemesi, basamak tutucu <code>Treppenkurve / ZOH</code> ya da PN-Bode Allpass fazı geçiyorsa.`,
        keywords: [r`\(R \ge 2f_g\)`, r`\(\tilde{F}_1 = |kR - F_1|\)`, 'Bandpass-Abtastung', 'ZOH / Treppenkurve', 'PN-Bode'],
        steps: [
          r`<strong>Temel bant örnekleme:</strong> Sinyalin üst kesim frekansı \(f_g\)'yi bul (sinyal çarpımında bant genişlikleri toplanır: \(s_1\cdot s_2 \Rightarrow f_{g1}+f_{g2}\); faltungda \(\min(f_{g1},f_{g2})\)). Aliasing olmaması için \(R \ge 2f_g\) yaz.`,
          r`<strong>Aliasing hesabı:</strong> \(F_1 > R/2\) ise spektrumu \(k\cdot R\) aralıklarla tekrarla ve \([-R/2, +R/2]\) temel bandına düşen sahte frekansı \(\tilde{F}_1 = |kR - F_1| \le R/2\) ile bul (negatif taraftan katlanırsa faz işareti ters döner!).`,
          r`<strong>ZOH & Bandpass:</strong> ZOH spektrumu \(S_{\text{Tre}}(f) = S_a(f)\cdot T\,\operatorname{si}(\pi f T)e^{-j\pi f T}\) olduğundan telafi filtresi \(\frac{1}{\operatorname{si}(\pi f T)}\) içerir; Bandpass \([f_u, f_o]\) için kopyaların çakışmadığı \(R\) aralıklarını (\(R = 2B\) tam sayı bölenleri) kontrol et.`
        ],
        formula: r`\[S_a(f) = \frac{1}{T}\sum_{k=-\infty}^{\infty} S(f - kR), \qquad \text{Aliasing: }\;\tilde{F}_1 = \min_{k\in\mathbb{Z}}|F_1 - kR| \le \frac{R}{2}\]`,
        trap: r`İdeal örnekleme tek başına <strong>zamanla değişendir</strong> (LTI olması için önüne ve arkasına ideal TP gerekir)! Tam Nyquist sınırında \(F_1 = R/2\) iken \(\cos(\pi R t + \varphi)\) örneklendiğinde genlik \(\cos\varphi\) ile bozulur (\(\varphi=\pi/2\)'de sinyal tamamen sıfırlanır!).`,
        check: r`Bulduğun sahte frekans \(\tilde{F}_1\) mutlaka \([0, R/2]\) aralığında olmalı; spektrum çiziminde komşu kopyaların \(f_g \le R - f_g\) şartıyla çakışmadığını görsel kontrol et.`,
        links: [
          { kind: 'Vorlesung', label: 'V10 · PN-Bode, Örnekleme & Lab 10', href: '../et3/index.html#sec-et3-v10-pn-sampling' },
          { kind: 'Übung', label: 'Aufgabe 4.1–4.5 & 4.26', href: '../et3/uebung/index.html#sec-u-kap4a/a4-1' },
          { kind: 'KGÜ', label: 'Aufgabe 4.1–4.5', href: '../et3/kgu/index.html#sec-k-kap4/k4-1' }
        ]
      },
      {
        id: 'et3-14',
        code: 'ET3-14',
        course: 'et3',
        topic: 'et3-discrete',
        title: r`Ayrık Periyodiklik (\(F/R \in \mathbb{Q}\)), Fark Denklemleri (FIR/IIR) & Ayrık Faltung`,
        teaser: r`Ayrık sinüzoid periyodu \(N\), fark denkleminden FIR/IIR dürtü yanıtı \(h(n)\) veya sonlu/sonsuz ayrık faltung sorulduğunda.`,
        cue: r`Soruda \(s(n) = \cos(\Omega_0 n)\), <code>"Ist s(n) periodisch?"</code>, fark denklemi \(g(n) = \sum a_q s(n-q) + \sum b_p g(n-p)\), gecikme bloğu (\(T\)), FIR/IIR bellek sayısı veya \(s(n)*h(n)\) toplamı varsa.`,
        keywords: [r`\(F/R = p/q \in \mathbb{Q}\)`, 'FIR vs IIR', r`\(h(n)=b^n\varepsilon(n)\)`, 'Diskrete Faltung'],
        steps: [
          r`<strong>Ayrık periyodiklik:</strong> Argümanı \(2\pi\frac{F}{R}n\) biçimine getir. \(\frac{F}{R} = \frac{p}{q} \in \mathbb{Q}\) en sade kesirse periyot \(N = q\)'dur; irrasyonelse <strong>periyodik değildir</strong>.`,
          r`<strong>FIR / IIR & \(h(n)\):</strong> Çıkış geri beslemesi yoksa (\(P=0\)) FIR (\(h(n)\) sonlu, daima BIBO-stabil); varsa (\(P\ge 1\)) IIR. \(s(n) = \delta(n)\) koyup \(n=0,1,2,\dots\) için özyinelemeyle \(h(n)\)'yi çıkar (\(g(n)=s(n)+b g(n-1) \implies h(n)=b^n\varepsilon(n)\)).`,
          r`<strong>Ayrık faltung:</strong> \(g(n) = \sum_{k=-\infty}^{\infty} s(k)\,h(n-k)\). Sonlu uzunluklu dizilerde tablo/polinom çarpımı kur; \(M_1\) ve \(M_2\) uzunluklu iki dizinin faltungu tam \(M_1+M_2-1\) örnek sürer.`
        ],
        formula: r`\[\cos\!\left(2\pi\frac{F}{R}n\right)\text{ periyodik} \iff \frac{F}{R} = \frac{p}{q}\in\mathbb{Q}\;(N=q), \qquad \sum_{k=0}^{n} b^k = \frac{1-b^{n+1}}{1-b}\;(b\neq 1)\]`,
        trap: r`\(\cos(n)\) sürekli zamanda periyodiktir ama ayrık zamanda \(\frac{F}{R} = \frac{1}{2\pi} \notin \mathbb{Q}\) olduğundan <strong>ASLA periyodik değildir</strong>! Ayrıca fark denklemi katsayıları \((a_q, b_p)\) sürekli DGL katsayılarına eşit değildir.`,
        check: r`Ayrık faltungda toplam kontrolü yap: \(\sum_n g(n) = \left(\sum_n s(n)\right)\left(\sum_n h(n)\right)\). IIR'da BIBO kararlılığı için \(|b| < 1\) şartını kontrol et.`,
        links: [
          { kind: 'Vorlesung', label: 'V11 · Diskrete Signale, LSI & FIR/IIR', href: '../et3/index.html#sec-et3-v11-lsi-firiir' },
          { kind: 'Übung', label: 'Aufgabe 4.6–4.12', href: '../et3/uebung/index.html#sec-u-kap4a/a4-6' },
          { kind: 'KGÜ', label: 'Aufgabe 4.6–4.10', href: '../et3/kgu/index.html#sec-k-kap4/k4-6' }
        ]
      },
      {
        id: 'et3-15',
        code: 'ET3-15',
        course: 'et3',
        topic: 'et3-discrete',
        title: r`DTFT \(S_a(f)\) (1-Periyotlu, IIR TP↔HP) ve DFT / Zero-Padding / Radix-2 FFT`,
        teaser: r`Ayrık dizi spektrumu \(S_a(f)\), IIR 1. derece \(|H_a(f)|\), \(M\)-noktalı DFT \(S_d(k)\) veya FFT işlem sayısı sorulduğunda.`,
        cue: r`Soruda \(S_a(f) = \sum_{n=-\infty}^{\infty} s(n)e^{-j2\pi fn}\) (DTFT, \(T=1\)), \(H_a(f) = \frac{1}{1-be^{-j2\pi f}}\), \(M\)-noktalı DFT \(S_d(k)\), periyodik dikdörtgen, Zero-Padding veya Radix-2 FFT karmaşıklığı isteniyorsa.`,
        keywords: ['DTFT (1-periyotlu)', r`\(0<b<1\) TP vs \(-1<b<0\) HP`, r`\(S_d(k)\)`, 'Zero-Padding', r`\(M\operatorname{lb}M\)`],
        steps: [
          r`<strong>DTFT hesabı:</strong> Geometrik seri \(\sum_{n=0}^{\infty} (b e^{-j2\pi f})^n = \frac{1}{1-b e^{-j2\pi f}}\) (\(|b|<1\)) veya özellikler (öteleme \(e^{-j2\pi f n_0}\), \(n s(n) \leftrightarrow \frac{j}{2\pi}\frac{d}{df}S_a(f)\)) ile \(S_a(f)\) bul.`,
          r`<strong>IIR TP↔HP analizi:</strong> \(|H_a(f)| = \frac{1}{\sqrt{1 - 2b\cos(2\pi f) + b^2}}\); \(f=0\)'da \(\frac{1}{|1-b|}\), \(f=1/2\)'de \(\frac{1}{|1+b|}\). \(0<b<1\) Alçak Geçiren (TP), \(-1<b<0\) Yüksek Geçirendir (HP)!`,
          r`<strong>DFT & FFT:</strong> \(S_d(k) = \sum_{n=0}^{M-1} s(n) e^{-j\frac{2\pi}{M}nk}\) hesapla (\(k=0\) toplamı ayrı al; simetrik \(2N_1+1\) dikdörtgende \(\frac{\sin(2\pi k(N_1+1/2)/M)}{\sin(\pi k/M)}\)). Radix-2 FFT'de \(M=2^L\) blok boyutuyla karmaşıklık \(M^2 \to M\operatorname{lb}M\) düşer.`
        ],
        formula: r`\[S_d(k) = \sum_{n=0}^{M-1} s(n)\,e^{-j\frac{2\pi}{M}nk}, \qquad |H_a(f)| = \frac{1}{\sqrt{1 - 2b\cos(2\pi f) + b^2}}\]`,
        trap: r`\(L\) uzunluklu sonlu sinyalde DFT uzunluğu \(M < L\) seçilirse <strong>zaman alanında örtüşme (Zeit-Aliasing)</strong> oluşur! Zero-Padding (\(M\uparrow\)) alttaki sürekli DTFT zarfını değiştirmez, yalnızca frekans örneklerini sıklaştırır.`,
        check: r`\(S_d(0) = \sum_{n=0}^{M-1} s(n)\) ve reel dizide \(S_d(M-k) = S_d^*(k)\) eşlenik simetrisini kontrol et; Casio <code>CMPLX (RAD)</code> ile \(k=1\) değerini doğrula.`,
        links: [
          { kind: 'Vorlesung', label: 'V12 · DTFT, DFT, FFT & Lab 11', href: '../et3/index.html#sec-et3-v12-dtft-dft-fft' },
          { kind: 'Übung', label: 'Aufgabe 4.13 (9 DTFT) & 4.27 (5 DFT)', href: '../et3/uebung/index.html#sec-u-kap4a/a4-13' },
          { kind: 'KGÜ', label: 'Aufgabe 4.11 (DFT)', href: '../et3/kgu/index.html#sec-k-kap4/k4-11' }
        ]
      },
      {
        id: 'et3-16',
        code: 'ET3-16',
        course: 'et3',
        topic: 'et3-discrete',
        title: r`z-Transformation, Dairesel KB (ROC), z-PBZ, Kausal Ters Filtre & Allpass`,
        teaser: r`\(S(z)\) / \(H(z)\), birim çember \(|z|=1\) stabilitesi, ters z-dönüşümü (3 KB) veya kausal ters sistem \(H^{-1}(z)\) sorulduğunda.`,
        cue: r`Soruda \(S(z) = \sum_{n=-\infty}^{\infty} s(n)z^{-n}\), \(z\)-düzlemi PN-diyagramı, halka/dış/iç KB (\(|z|>r_2\), \(r_1<|z|<r_2\)), z-PBZ, minimum gecikme \(n_0\) ile ters filtre ya da ayrık Allpass \(z_N = 1/z_P^*\) geçiyorsa.`,
        keywords: [r`\(S(z)\)`, r`\(|z|=1\) (DTFT/BIBO)`, r`\(S(z)/z\) PBZ`, 'Kausales Inverses', 'Allpass'],
        steps: [
          r`<strong>Dönüşüm & Stabilite:</strong> Kausal \(a^n\varepsilon(n) \fcorr \frac{z}{z-a}\) (\(|z|>|a|\)); antikausal \(-a^n\varepsilon(-n-1) \fcorr \frac{z}{z-a}\) (\(|z|<|a|\)). BIBO-stabil ve DTFT var \(\iff\) <strong>birim çember \(|z|=1\) KB içinde</strong> (kausal ise tüm kutuplar \(|z_P| < 1\)).`,
          r`<strong>Ters z-dönüşümü (PBZ):</strong> Doğrudan \(S(z)\) yerine <strong>\(\frac{S(z)}{z}\)</strong> ifadesine PBZ uygula, sonra \(z\) ile çarpıp her terimi \(\frac{z}{z-a}\) standart formuna getir ve KB'ye göre sağ/sol yanlı aç.`,
          r`<strong>Ters filtre & Allpass:</strong> \(H_{\text{inv}}(z) = \frac{1}{H(z)}\) kausal olması için pay derecesi \(\le\) payda derecesi olmalı (gerekirse \(z^{-n_0}\) gecikmesi ekle). Ayrık Allpass'ta her kutbun birim çemberdeki aynası sıfırdır: \(z_N = 1/z_P^*\).`
        ],
        formula: r`\[a^n\varepsilon(n) \fcorr \frac{z}{z-a}\;(|z|>|a|), \qquad -a^n\varepsilon(-n-1) \fcorr \frac{z}{z-a}\;(|z|<|a|)\]`,
        trap: r`Ters z-dönüşümünde \(S(z)/z\) yerine doğrudan \(S(z)\)'ye PBZ yapmak \(z^{-1}\) kaymasını karıştırır (gereksiz \(\varepsilon(n-1)\) hataları çıkar). Kausal ters filtrenin hem kausal hem stabil olması için orijinal \(H(z)\)'nin <strong>sıfırları da</strong> birim çemberin içinde (\(|z_N|<1\), minimalphasig) olmalıdır!`,
        check: r`Bulduğun kausal \(h(n)\) dizisinin ilk terimi \(h(0) = \lim_{z\to\infty} H(z)\) (Başlangıç Değer Teoremi) ile eşleşiyor mu kontrol et!`,
        links: [
          { kind: 'Übung', label: 'z-Transf. Köprüsü & Aufgabe 4.14–4.24', href: '../et3/uebung/index.html#sec-u-kap4b/z-bridge' },
          { kind: 'KGÜ', label: 'Aufgabe 4.12–4.19 (z-Tr. & Allpass)', href: '../et3/kgu/index.html#sec-k-kap4/k4-12' }
        ]
      },
      {
        id: 'et3-17',
        code: 'ET3-17',
        course: 'et3',
        topic: 'et3-kgu-ext',
        title: r`Yankı (Echo) Sistemi, İdeal TP/BP Filtreleme & Eşdeğer Alçak Geçiren \(h_T(t)\) (KGÜ Kap. 5)`,
        teaser: r`Yankı iptali (\(g(t)=s(t)+\alpha s(t-t_0)\)), ideal alçak geçiren giriş/çıkış sentezi veya Bandpass \(\leftrightarrow\) eşdeğer TP (\(h_T(t)\)) sorulduğunda.`,
        cue: r`KGÜ Kapitel 5 tarzında yankı sistemi, ideal TP kesim frekansı \(f_g\) ile \(\operatorname{si}^2\cos\) filtreleme ya da taşıyıcı \(f_0\) etrafındaki Bandpass sistemin <code>Äquivalentes Tiefpasssystem</code> \(h_T(t)\) dönüşümü sorulduğunda.`,
        keywords: ['Echo-System', r`\(|\alpha|<1\)`, 'Idealer Tiefpass', 'Bandpass', r`\(h_T(t)\) (ÄTP)`],
        steps: [
          r`<strong>Yankı (Echo) & tersi:</strong> \(H(f) = 1 + \alpha e^{-j2\pi f t_0}\) (FIR). Ters yankı giderici \(H^{-1}(f) = \frac{1}{1+\alpha e^{-j2\pi f t_0}} = \sum_{n=0}^{\infty}(-\alpha)^n e^{-j2\pi f n t_0}\) yalnızca \(|\alpha| < 1\) ise BIBO-stabildir.`,
          r`<strong>İdeal TP / giriş geri bulma:</strong> \(G(f) = S(f)\cdot H_{\text{TP}}(f)\). Kesim frekansı \(|f| > f_g\) dışındaki spektrum bileşenleri tamamen silinir; bu yüzden çıkıştan tekil girişe dönüş ancak giriş \(f_g\) ile bant sınırlıysa mümkündür.`,
          r`<strong>Bandpass → Eşdeğer TP:</strong> Pozitif frekans bandını \(H_+(f) = H(f)\varepsilon(f)\) sola \(f_0\) kadar kaydır: \(H_T(f) = H_+(f+f_0)\), zaman alanında \(h(t) = 2\operatorname{Re}\{h_T(t)\,e^{j2\pi f_0 t}\}\).`
        ],
        formula: r`\[H_T(f) = H(f+f_0)\,\varepsilon(f+f_0), \qquad h(t) = 2\operatorname{Re}\!\big\{h_T(t)\,e^{j2\pi f_0 t}\big\}\]`,
        trap: r`Eşdeğer alçak geçiren \(h_T(t)\) spektrumu \(f=0\) etrafında simetrik değilse \(h_T(t)\) <strong>kompleks</strong> olur! Ayrıca \(h(t) = 2\operatorname{Re}\{\dots\}\) başındaki <strong>\(2\) çarpanını</strong> unutmak genliği yarıya düşürür.`,
        check: r`İdeal simetrik Bandpass için \(H_T(f) = \operatorname{rect}(f/\Delta f)\) koyduğunda \(h(t) = 2\Delta f\,\operatorname{si}(\pi\Delta f t)\cos(2\pi f_0 t)\) çıktığını hızlıca kontrol et.`,
        links: [
          { kind: 'KGÜ', label: 'Bandpass Köprüsü & Aufgabe 5.1–5.6', href: '../et3/kgu/index.html#sec-k-kap5/k5-1' }
        ]
      },
      {
        id: 'et3-18',
        code: 'ET3-18',
        course: 'et3',
        topic: 'et3-kgu-ext',
        title: r`Korelasyon (AKF/KKF), Wiener-Lee, Beyaz Gürültü & PDF/CDF Momentleri (KGÜ Kap. 6–7)`,
        teaser: r`AKF \(\varphi_{ss}(\tau)\), LDS \(\Phi_{ss}(f)\), beyaz gürültü integratörü, PDF \(p_s(x)\) / CDF \(P_s(x)\) veya \(m_s, \sigma_s^2, L_s\) sorulduğunda.`,
        cue: r`KGÜ Kapitel 6–7 kapsamında \(\varphi_{ss}(\tau)\), \(\varphi_{12}(\tau)\), Wiener-Lee \(\Phi_{gg}(f) = |H(f)|^2 \Phi_{ss}(f)\), <code>Weißes Rauschen</code> (\(N_0/2\)), olasılık yoğunluğu \(p_s(x)\) veya iki bağımsız sinyalin toplam PDF'si isteniyorsa.`,
        keywords: ['AKF / KKF', 'Wiener-Lee', r`\(\Phi_{gg}=|H|^2\Phi_{ss}\)`, r`\(L_s = m_s^2 + \sigma_s^2\)`, 'PDF Konvolüsyonu'],
        steps: [
          r`<strong>AKF → Momentler & LDS:</strong> \(\varphi_{ss}(0) = L_s = E\{s^2\} = m_s^2 + \sigma_s^2\) (toplam güç); \(\tau \to \infty\) sınırı (periyodik bileşen yoksa) \(m_s^2\)'yi verir! Güç yoğunluğu \(\Phi_{ss}(f) = \mathcal{F}\{\varphi_{ss}(\tau)\}\).`,
          r`<strong>LTI çıkış AKF/LDS (Wiener-Lee):</strong> \(\Phi_{gg}(f) = |H(f)|^2\,\Phi_{ss}(f)\) ve zaman alanında \(\varphi_{gg}(\tau) = \varphi_{hh}(\tau) * \varphi_{ss}(\tau)\). Beyaz gürültüde \(\varphi_{ss}(\tau) = \frac{N_0}{2}\delta(\tau) \implies L_g = \frac{N_0}{2}\int |h(t)|^2 dt\).`,
          r`<strong>PDF/CDF & Toplam:</strong> Normalizasyon \(\int_{-\infty}^{\infty} p_s(x)\,dx = 1\), \(P_s(x) = \int_{-\infty}^x p_s(u)\,du\). Bağımsız iki rastgele değişkenin toplamının PDF'si faltungtur: \(p_{s_1+s_2}(x) = (p_{s_1} * p_{s_2})(x)\).`
        ],
        formula: r`\[\Phi_{gg}(f) = |H(f)|^2\,\Phi_{ss}(f), \qquad \varphi_{ss}(0) = L_s = m_s^2 + \sigma_s^2, \qquad p_{s_1+s_2} = p_{s_1} * p_{s_2}\]`,
        trap: r`\(\varphi_{ss}(0)\) yalnızca varyans \(\sigma_s^2\) değildir; DC bileşen varsa <strong>\(m_s^2 + \sigma_s^2\)</strong> toplam gücüdür! Ayrıca enerji/güç toplamında iki sinyal ortogonal (KKF = 0) değilse çapraz terim \(2\operatorname{Re}\{\varphi_{12}(0)\}\) eklenmek zorundadır.`,
        check: r`AKF daima çift fonksiyondur (\(\varphi_{ss}(-\tau)=\varphi_{ss}(\tau)\)), maksimumunu \(\tau=0\)'da alır (\(|\varphi_{ss}(\tau)| \le \varphi_{ss}(0)\)) ve LDS daima reel + negatif olmayandır (\(\Phi_{ss}(f) \ge 0\)).`,
        links: [
          { kind: 'KGÜ', label: 'Stochastik Köprüsü & Aufgabe 6.1–6.7', href: '../et3/kgu/index.html#sec-k-kap67/k6-1' }
        ]
      },

      /* ======================================================================
         HÖMA 3 — HÖHERE MATHEMATIK III (19 GERÇEK SORU TARZI · HESAP MAKİNESİZ)
         ====================================================================== */
      {
        id: 'hm3-01',
        code: 'HM3-01',
        course: 'homa3',
        topic: 'hm3-k1',
        title: r`Jacobimatrix \(Df\), Gradient \(\nabla f\) ve Çok Değişkenli Zincir Kuralı`,
        teaser: r`\(\mathbf{f}:\mathbb{R}^n\to\mathbb{R}^m\) için \(D\mathbf{f}(\mathbf{x})\), skaler alan için \(\nabla f\) veya bileşke \(h(\gamma(t))\) türevi sorulduğunda.`,
        cue: r`Soruda çok değişkenli fonksiyonların türev matrisi <code>Jacobimatrix</code> \(D\mathbf{f}\), skaler fonksiyonun <code>Gradient</code> \(\nabla f\) vektörü ya da bileşke fonksiyon \(D(\mathbf{f}\circ\mathbf{g})\) / eğri boyunca \(\frac{d}{dt}h(\gamma(t))\) istendiğinde.`,
        keywords: [r`\(D\mathbf{f}(\mathbf{x})\)`, r`\(\nabla f = (Df)^\top\)`, 'Kettenregel', r`\(\frac{d}{dt}h(\gamma(t))\)`],
        steps: [
          r`\(i\)-inci satır ve \(j\)-inci sütuna \(\frac{\partial f_i}{\partial x_j}\) yazarak \(m\times n\) boyutlu \(D\mathbf{f}(\mathbf{x})\) matrisini oluştur.`,
          r`Skaler \(f:\mathbb{R}^n\to\mathbb{R}\) için \(Df\) bir \(1\times n\) satır vektörüdür; transpozesini alıp \(n\times 1\) sütun vektörü olarak \(\nabla f = (Df)^\top\) yaz.`,
          r`Bileşke türevinde sırayı koruyarak matris çarpımı uygula: \(D(\mathbf{f}\circ\mathbf{g})(\mathbf{x}) = D\mathbf{f}(\mathbf{g}(\mathbf{x}))\cdot D\mathbf{g}(\mathbf{x})\); eğri boyunca \(\frac{d}{dt}h(\gamma(t)) = \nabla h(\gamma(t))\cdot \dot{\gamma}(t)\).`
        ],
        formula: r`\[(D\mathbf{f})_{ij} = \frac{\partial f_i}{\partial x_j}, \qquad \nabla f(\mathbf{x}) = (Df(\mathbf{x}))^\top, \qquad \nabla r = \frac{\mathbf{x}}{r} = \hat{\mathbf{e}}_r\;(r=\|\mathbf{x}\|)\]`,
        trap: r`\(Df\) satır vektörü (\(1\times n\)), \(\nabla f\) ise sütun vektörüdür (\(n\times 1\))! Matris çarpımında \(D\mathbf{f}\cdot D\mathbf{g}\) sırası ters çevrilemez. Fizikte \(\mathbf{E} = -\nabla\varphi\), matematikte \(\mathbf{F} = +\nabla\varphi\) işaret sözleşmesini ilk satırda kontrol et.`,
        check: r`Matris boyutlarını \((m\times k)\cdot(k\times n) = (m\times n)\) şeklinde doğrula; radyal örneklerde \(r=\|\mathbf{x}\|\) için \(\nabla r = \mathbf{x}/r\) sonucunu referans al.`,
        links: [
          { kind: 'Skript', label: 'Kap. 1.1 · Jacobimatrix & Gradient', href: '../homa3/index.html#sec-hm3-k1-grad' },
          { kind: 'Übung + KGÜ', label: 'Blatt 1 · Aufgabe A1–A2', href: '../homa3/uebung-kgu/index.html#sec-huk-b1/auf-a1' }
        ]
      },
      {
        id: 'hm3-02',
        code: 'HM3-02',
        course: 'homa3',
        topic: 'hm3-k1',
        title: r`Radyal Simetrik Alanlar \(\mathbf{F}(\mathbf{x})=f(r)\hat{\mathbf{e}}_r\), Radyal \(\operatorname{div}/\Delta\) ve Coulomb`,
        teaser: r`Yalnızca \(r=\|\mathbf{x}\|\)'e bağlı alanın potansiyeli \(\varphi(r)\), radyal divergenz/Laplace \(\Delta h(r)\) veya harmonik kuvvet \(\alpha = 2-n\) sorulduğunda.`,
        cue: r`Soruda \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r\) veya \(h(r) = \|\mathbf{x}\|^\alpha\), <code>radialsymmetrisch</code> vs <code>Zentralfeld</code>, \(\operatorname{div}(f(r)\hat{\mathbf{e}}_r)\), \(\Delta h(r) = 0\) ya da Coulomb alanı \(\mathbf{E}(\mathbf{x})=\frac{\mathbf{x}}{\|\mathbf{x}\|^3}\) geçiyorsa.`,
        keywords: ['Radialsymmetrisch', r`Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\))`, r`\(\Delta h(r) = h'' + \frac{n-1}{r}h'\)`, 'Coulomb'],
        steps: [
          r`Önce alanın <strong>gerçekten radyal simetrik</strong> (yalnızca \(r=\|\mathbf{x}\|\)'e bağlı, açıdan bağımsız) olduğunu doğrula; öyleyse Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) gereği potansiyel tek değişkenli integraldir: \(\varphi(\mathbf{x}) = \int f(r)\,dr + c\).`,
          r`Radyal divergenz için bileşen açmadan kısa yolu kullan: \(\operatorname{div}(f(r)\hat{\mathbf{e}}_r) = f'(r) + \frac{n-1}{r}f(r)\).`,
          r`Radyal Laplace için \(f(r)=h'(r)\) koy: \(\Delta h(r) = h''(r) + \frac{n-1}{r}h'(r)\). Harmoniklik (\(\Delta r^\alpha = 0\)) için \(\alpha(\alpha + n - 2) = 0 \implies \alpha = 0\) veya \(\alpha = 2-n\) (2B'de \(\ln r\), 3B'de \(1/r\)).`
        ],
        formula: r`\[\operatorname{div}\!\big(f(r)\hat{\mathbf{e}}_r\big) = f'(r) + \frac{n-1}{r}f(r), \qquad \Delta h(r) = h''(r) + \frac{n-1}{r}h'(r)\]`,
        trap: r`Her <strong>Zentralfeld</strong> (\(\mathbf{F}(\mathbf{x}) = g(\mathbf{x})\mathbf{x}\)) radyal simetrik değildir! \(g\) açıya bağlıysa Satz 1.10 (radyal simetrik alan potansiyeli: \(\mathbf{F}(\mathbf{x}) = f(r)\hat{\mathbf{e}}_r \implies \varphi(\mathbf{x}) = \int f(r)\,dr + C\)) geçmez. Ayrıca \((n-1)/r\) katsayısında boyutu (\(n=2\) vs \(n=3\)) karıştırma: 3B'de \(r^{-1}\) harmoniktir, 2B'de \(\ln r\)!`,
        check: r`Özel test: \(f(r)=r\) (\(\mathbf{F}(\mathbf{x})=\mathbf{x}\)) koyunca \(1 + \frac{n-1}{r}r = n = \operatorname{div}(\mathbf{x})\) çıkmalı; bulduğun \(\varphi(r)\) için \(\nabla\varphi = \varphi'(r)\hat{\mathbf{e}}_r = \mathbf{F}\) sağlamasını yap.`,
        links: [
          { kind: 'Skript', label: 'Kap. 1.2 · Radyal & Coulomb', href: '../homa3/index.html#sec-hm3-k1-grad' },
          { kind: 'Übung + KGÜ', label: 'Blatt 1 A3 · Blatt 2 B2 · Blatt 5 B12', href: '../homa3/uebung-kgu/index.html#sec-huk-b1/auf-a3' }
        ]
      },
      {
        id: 'hm3-03',
        code: 'HM3-03',
        course: 'homa3',
        topic: 'hm3-k1',
        title: r`\(\operatorname{div}\), \(\operatorname{rot}\), Levi-Civita \(\varepsilon_{ijk}\) Özdeşlikleri & Vektör Potansiyeli / Eichfreiheit`,
        teaser: r`Çarpım kuralları (\(\operatorname{div}(\mathbf{E}\times\mathbf{B})\), \(\operatorname{rot}(\mathbf{E}\times\mathbf{B})\)), 2B \(\mathbf{F}^\perp\) ikiliği, Maxwell veya \(\mathbf{B}=\operatorname{rot}\mathbf{A}\) sorulduğunda.`,
        cue: r`Soruda \(\operatorname{div}(\phi\mathbf{F})\), \(\operatorname{rot}(\phi\mathbf{F})\), \(\varepsilon_{ijk}\) ile Graßmann/Jacobi kanıtı, 2B dik vektör \(\mathbf{F}^\perp=(-F_2, F_1)^\top\), Poynting akısı, Maxwell denklemleri veya <code>Eichfreiheit</code> (\(\mathbf{A}'=\mathbf{A}-\nabla\phi\)) geçiyorsa.`,
        keywords: [r`\(\varepsilon_{ijk}\)`, 'Graßmann', r`\(\mathbf{F}^\perp=(-F_2,F_1)^\top\)`, 'Eichfreiheit', 'Coulomb-Eichung'],
        steps: [
          r`Vektör çarpımı içeren özdeşliklerde Levi-Civita indisine geç: \((\mathbf{a}\times\mathbf{b})_i = \varepsilon_{ijk}a_j b_k\) ve Graßmann büzülmesini uygula: \(\sum_k \varepsilon_{ijk}\varepsilon_{kmn} = \delta_{im}\delta_{jn} - \delta_{in}\delta_{jm}\).`,
          r`İki temel sıfır özdeşliğini ve 2B ikiliğini kullan: \(\operatorname{rot}(\nabla\phi)=\mathbf{0}\), \(\operatorname{div}(\operatorname{rot}\mathbf{A})=0\), \(\operatorname{div}\mathbf{F} = \operatorname{rot}\mathbf{F}^\perp\), \(\operatorname{div}\mathbf{F}^\perp = -\operatorname{rot}\mathbf{F}\).`,
          r`Vektör potansiyeli \(\mathbf{B}=\operatorname{rot}\mathbf{A}\) ararken önce gerekli şart \(\operatorname{div}\mathbf{B}=0\)'ı test et; sabit \(\mathbf{m}\) için \(\operatorname{rot}(\mathbf{m}\times\mathbf{x}) = 2\mathbf{m}\) kısayolunu kullan. Coulomb-Eichung (\(\operatorname{div}\mathbf{A}'=0\)) için \(\Delta\phi = \operatorname{div}\mathbf{A}\) Poisson denklemini kur.`
        ],
        formula: r`\[\operatorname{div}(\mathbf{E}\times\mathbf{B}) = \mathbf{B}\cdot\operatorname{rot}\mathbf{E} - \mathbf{E}\cdot\operatorname{rot}\mathbf{B}, \qquad \operatorname{rot}(\operatorname{rot}\mathbf{E}) = \nabla(\operatorname{div}\mathbf{E}) - \Delta\mathbf{E}\]`,
        trap: r`\(\mathbf{F}^\perp = (-F_2, F_1)^\top\) için \(\operatorname{div}\mathbf{F}^\perp = \mathbf{-}\operatorname{rot}\mathbf{F}\) eksi işaretlidir! Ayrıca \(\operatorname{div}\mathbf{B}=0\) olsa bile delikli 3B uzayda (ör. \(\mathbb{R}^3\setminus\{0\}\)'da Coulomb alanı) global \(\mathbf{A}\) var olmayabilir (Blatt 5 B12, Teil 1 Frage 1)!`,
        check: r`Bulduğun \(\mathbf{A}\) için doğrudan \(\operatorname{rot}\mathbf{A}\) hesaplayıp \(\mathbf{B}\) ile eşleştir; özdeşliklerde tüm terimlerin aynı tipte (skaler mi vektör mü) olduğunu kontrol et.`,
        links: [
          { kind: 'Skript', label: 'Kap. 1.3–1.4 · Div, Rot & Graßmann', href: '../homa3/index.html#sec-hm3-k1-divrot' },
          { kind: 'Übung + KGÜ', label: 'Blatt 1 A4 · Blatt 2 A5–A6, B1–B3', href: '../homa3/uebung-kgu/index.html#sec-huk-b2/auf-a5' },
          { kind: 'Fragenkatalog', label: 'Teil 1 · Frage 2 (Coulomb-Eichung)', href: '../homa3/uebung-kgu/index.html#sec-huk-teil1/auf-f2' }
        ]
      },
      {
        id: 'hm3-04',
        code: 'HM3-04',
        course: 'homa3',
        topic: 'hm3-k2',
        title: r`Doğrudan Parametrizasyonla Eğri İntegrali \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\), Yay Uzunluğu & Kestirim`,
        teaser: r`Konservatif olmayan alan boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\), eğri özellikleri (einfach/regulär), uzunluk \(\mathcal{L}(\gamma)\) veya üst sınır sorulduğunda.`,
        cue: r`Bir eğri \(\gamma:[a,b]\to\mathbb{R}^n\) (çember, elips, helis, parabol, çokgen) verilip <code>einfach / geschlossen / regulär</code> testi, uzunluk \(\mathcal{L}(\gamma)\), doğrudan \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) veya \(|\int_\gamma \mathbf{F}\cdot d\mathbf{x}|\) üst sınırı isteniyorsa.`,
        keywords: [r`\(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\)`, r`\(\mathcal{L}(\gamma)=\int_a^b\|\dot{\gamma}\|\,dt\)`, r`Regulär (\(\dot{\gamma}\neq 0\))`, 'Standardabschätzung'],
        steps: [
          r`Eğrinin parametrizasyonunu \(\gamma(t)\) ve yönünü (\([a,b]\)) açıkça yaz; hız vektörü \(\dot{\gamma}(t)\) türevini al (her yerde \(\dot{\gamma}(t)\neq\mathbf{0}\) ise regulär).`,
          r`\(\mathbf{F}(\gamma(t))\cdot \dot{\gamma}(t)\) skaler çarpımını kurup tek değişkenli \(\int_a^b \mathbf{F}(\gamma(t))\cdot \dot{\gamma}(t)\,dt\) integralini hesapla (parçalı eğride her parçayı topla).`,
          r`Üst sınır isteniyorsa standart kestirimi uygula: \(\left|\int_\gamma \mathbf{F}\cdot d\mathbf{x}\right| \le \sup_{\mathbf{x}\in\Gamma}\|\mathbf{F}(\mathbf{x})\|\cdot \mathcal{L}(\gamma)\).`
        ],
        formula: r`\[\int_\gamma \mathbf{F}\cdot d\mathbf{x} = \int_a^b \mathbf{F}(\gamma(t))\cdot\dot{\gamma}(t)\,dt, \qquad \left|\int_\gamma \mathbf{F}\cdot d\mathbf{x}\right| \le \sup_{\Gamma}\|\mathbf{F}\|\cdot \mathcal{L}(\gamma)\]`,
        trap: r`Vektör eğri integrali yön tersine çevrilince <strong>işaret değiştirir</strong> (\(\int_{\gamma^{-1}} = -\int_\gamma\)); oysa skaler yay uzunluğu \(\int_\gamma f\,ds\) ve \(\mathcal{L}(\gamma)\) yönden bağımsızdır! Ayrıca Neil parabolü \((t^2,t^3)\) \(t=0\)'da \(\dot{\gamma}=\mathbf{0}\) olduğundan regulär değildir.`,
        check: r`\(\gamma(a)\) ve \(\gamma(b)\) uç noktalarını kontrol et; bulduğun integral mutlak değerce \(\sup\|\mathbf{F}\|\cdot \mathcal{L}(\gamma)\) üst sınırını asla aşamaz.`,
        links: [
          { kind: 'Skript', label: 'Kap. 2.1 · Eğri İntegrali & Lab 2', href: '../homa3/index.html#sec-hm3-k2-kurve' },
          { kind: 'Übung + KGÜ', label: 'Blatt 3 A10–A11, B5–B6 · Blatt 5 B10', href: '../homa3/uebung-kgu/index.html#sec-huk-b3/auf-a10' }
        ]
      },
      {
        id: 'hm3-05',
        code: 'HM3-05',
        course: 'homa3',
        topic: 'hm3-k2',
        title: r`1. Hauptsatz ve Potansiyel \(\varphi\) / Vektör Potansiyeli \(\mathbf{A}\) İnşası (Eksen & Poincaré)`,
        teaser: r`Karmaşık bir eğride yol bağımsızlığı (\(\varphi(\gamma(b))-\varphi(\gamma(a))\)) veya \(\mathbf{F}=\nabla\varphi\) / \(\mathbf{F}=\operatorname{rot}\mathbf{A}\) formülü kurmak istendiğinde.`,
        cue: r`Karmaşık bir eğri boyunca \(\int_\gamma \mathbf{F}\cdot d\mathbf{x}\) istenip alan düzgün görünüyorsa, ya da \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) alanının skalarpotansiyeli \(\varphi\), \(\operatorname{div}\mathbf{F}=0\) alanının vektör potansiyeli \(\mathbf{A}\) soruluyorsa.`,
        keywords: ['1. Hauptsatz', 'Gradientenfeld', 'Lemma 2.18 (eksenler boyunca potansiyel formülü: φ(x,y,z) = ∫ F₁(t,y₀,z₀)dt + ∫ F₂(x,t,z₀)dt + ∫ F₃(x,y,t)dt)', 'Poincaré-Formel', 'A17 kompakt destek'],
        steps: [
          r`Eğriyi parametrelendirmeden önce <strong>\(\operatorname{rot}\mathbf{F}=\mathbf{0}\) ve bölgenin basit bağlantılılığını</strong> kontrol et! Koşul tutarsa yolun şekli önemsizdir.`,
          r`<strong>Skalarpotansiyel (en pratik yol):</strong> \(\partial_x\varphi = F_1\) denkleminden \(x\)'e göre integre edip \(+c_1(y,z)\) ekle; \(y\)'ye türev alıp \(F_2\)'ye eşitleyip \(c_1\)'i bul; 3B'de \(z\) için tekrarla. Alternatif (Sterngebiet): \(\varphi(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\cdot\mathbf{x}\,dt\).`,
          r`1. Hauptsatz ile sonucu tek satırda yaz: \(\int_\gamma \mathbf{F}\cdot d\mathbf{x} = \varphi(\gamma(b)) - \varphi(\gamma(a))\). 3B vektör potansiyeli için yıldız bölgede Poincaré \(\mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\) veya kompakt destekte A17 formülünü uygula.`
        ],
        formula: r`\[\int_\gamma \nabla\varphi\cdot d\mathbf{x} = \varphi(\gamma(b)) - \varphi(\gamma(a)), \qquad \mathbf{A}(\mathbf{x}) = \int_0^1 \mathbf{F}(t\mathbf{x})\times(t\mathbf{x})\,dt\]`,
        trap: r`\(\varphi(\text{bitiş}) - \varphi(\text{başlangıç})\) sırasını ters alma! Eksen integrasyonunda sabit terim tek sayı değil, kalan değişkenlerin fonksiyonu \(c_1(y,z)\)'dir; \(\partial_y c_1\) içinde \(x\) kalıyorsa potansiyel yoktur.`,
        check: r`Bulduğun \(\varphi\)'nin tüm kısmi türevlerini (\(\varphi_x, \varphi_y, \varphi_z\)) alıp \(\mathbf{F}\) ile birebir karşılaştır — %100 kesin sağlamadır.`,
        links: [
          { kind: 'Skript', label: 'Kap. 2.1 & 2.3 · 1. Hauptsatz & Poincaré', href: '../homa3/index.html#sec-hm3-k2-kurve' },
          { kind: 'Übung + KGÜ', label: 'Blatt 3 A12 · Blatt 4 A16, B9 · Blatt 5 A17', href: '../homa3/uebung-kgu/index.html#sec-huk-b3/auf-a12' },
          { kind: 'Fragenkatalog', label: 'Teil 1 · Frage 4 (Üst Yarı Düzlem)', href: '../homa3/uebung-kgu/index.html#sec-huk-teil1/auf-f4' }
        ]
      },
      {
        id: 'hm3-06',
        code: 'HM3-06',
        course: 'homa3',
        topic: 'hm3-k2',
        title: r`Topoloji Testi: \(\operatorname{rot}\mathbf{F}=\mathbf{0}\), Delikli Bölge (\(\mathbb{R}^2\setminus\{0\}\) vs \(\mathbb{R}^3\setminus\{0\}\)), Sterngebiet & Homotopie`,
        teaser: r`Bir bölgenin einfach zusammenhängend / sternförmig olup olmadığı, iki kapalı eğrinin homotopisi veya delikli alanda potansiyel varlığı sorulduğunda.`,
        cue: r`Soruda <code>einfach zusammenhängend</code>, <code>Sterngebiet</code>, <code>Homotopie</code> \(H(s,t)\), \(\mathbb{R}^2\setminus\{0\}\), kesikli düzlem, \(\mathbb{R}^3\setminus\{0\}\), küre yüzeyi \(\mathbb{S}^2\) veya 3 doğru çıkarılmış \(\mathbb{R}^3\) veriliyorsa.`,
        keywords: ['Sterngebiet', 'Einfach zusammenhängend', 'Homotopie', r`\(\mathbb{R}^2\setminus\{0\}\) vs \(\mathbb{R}^3\setminus\{0\}\)`, 'Bsp 2.12'],
        steps: [
          r`<strong>Boyut ve delik testi:</strong> 2B'de sınırlı bir delik/nokta (\(\mathbb{R}^2\setminus\{0\}\)) varsa basit bağlantılı <strong>değildir</strong> (ilmek deliğe takılır). 3B'de tek nokta çıkarılırsa (\(\mathbb{R}^3\setminus\{0\}\)) veya \(\mathbb{S}^2\) basit bağlantılıdır; ama 3B'den bir doğru veya çember çıkarılırsa basit bağlantılılık bozulur!`,
          r`<strong>Potansiyel vs Vektör potansiyeli ayrımı:</strong> \(\operatorname{rot}\mathbf{F}=\mathbf{0} \implies \mathbf{F}=\nabla\varphi\) için basit bağlantılılık (1B ilmek büzülür) gerekir; \(\operatorname{div}\mathbf{F}=0 \implies \mathbf{F}=\operatorname{rot}\mathbf{A}\) için kapalı boşluk (2B küre kabuğu takılması, ör. \(\mathbb{R}^3\setminus\{0\}\)) olmamalıdır!`,
          r`<strong>Homotopi & çürütme:</strong> İki eğri homotopikse açık bir \(H(s,t)\) deformasyonu yaz; homotopik OLMADIĞINI kanıtlamak için \(\operatorname{rot}\mathbf{F}=\mathbf{0}\) sağlayan bir test alanı (\(\mathbf{F}_{\text{vort}} = \frac{(-y,x)^\top}{x^2+y^2}\)) seçip \(\oint_{\gamma_1}\mathbf{F}\cdot d\mathbf{x} \neq \oint_{\gamma_2}\mathbf{F}\cdot d\mathbf{x}\) göster.`
        ],
        formula: r`\[\mathbf{F}_{\text{vort}}(x,y) = \frac{1}{x^2+y^2}\begin{pmatrix}-y\\x\end{pmatrix} \implies \operatorname{rot}\mathbf{F}_{\text{vort}} = 0,\quad \oint_{K_R}\mathbf{F}_{\text{vort}}\cdot d\mathbf{x} = 2\pi \neq 0\]`,
        trap: r`\(\operatorname{rot}\mathbf{F}=\mathbf{0}\) tek başına konservatiflik vermez! Ayrıca kesikli düzlem \(\mathbb{R}^2\setminus(-\infty,0]\times\{0\}\) veya üst yarı düzlem \(H=\{y>0\}\) yıldız bölgedir — orada \(\mathbf{F}_{\text{vort}}\)'un bile potansiyeli vardır (\(\varphi=\frac{\pi}{2}-\arctan\frac{x}{y}\)).`,
        check: r`CCW ve CW birim çemberler \(\mathbb{R}^2\setminus\{0\}\)'da homotopik değildir (\(+2\pi \neq -2\pi\)); üst yarı düzlemde ise delik dışarıda kaldığından kapalı integral \(0\) çıkar.`,
        links: [
          { kind: 'Skript', label: 'Kap. 2.3 · Poincaré, Sterngebiet & Homotopi', href: '../homa3/index.html#sec-hm3-k2-poincare' },
          { kind: 'Übung + KGÜ', label: 'Blatt 4 A13–A15, B7–B8', href: '../homa3/uebung-kgu/index.html#sec-huk-b4/auf-a13' },
          { kind: 'Fragenkatalog', label: 'Teil 1 · Frage 1 & Frage 3', href: '../homa3/uebung-kgu/index.html#sec-huk-teil1/auf-f1' }
        ]
      },
      {
        id: 'hm3-07',
        code: 'HM3-07',
        course: 'homa3',
        topic: 'hm3-k3',
        title: r`Sonlu ve Değişken Sınırlı Parameterintegral (Leibniz Kuralı)`,
        teaser: r`\(F(y) = \int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx\) türevi \(F'(y)\) veya bunun bir DGL'yi (\(y''+k^2 y = f\)) sağladığının kanıtı sorulduğunda.`,
        cue: r`İntegralin içinde ve/veya alt-üst sınırlarında parametre \(y\) (veya \(x\)) bulunup \(F'(y)\), \(F''(y)\) hesabı veya integral gösterimli bir fonksiyonun DGL çözümü olduğu isteniyorsa.`,
        keywords: ['Parameterintegral', 'Leibnizregel', r`Satz 3.1 (sonlu aralıkta parametre integrali: sürekli \(f\) için \(F(\mathbf{x}) = \int_a^b f(\mathbf{x},t)\,dt\) süreklidir ve \(\partial_{x_k} F = \int_a^b \partial_{x_k} f(\mathbf{x},t)\,dt\)) & Satz 3.3 (Leibniz kuralı: \(\frac{d}{dy}\int_{\alpha(y)}^{\beta(y)} f(x,y)\,dx = \int_{\alpha(y)}^{\beta(y)}\partial_y f(x,y)\,dx + f(\beta(y),y)\beta'(y) - f(\alpha(y),y)\alpha'(y)\))`, r`\(y''+k^2y=f\)`],
        steps: [
          r`\(f\) ve \(\frac{\partial f}{\partial y}\)'nin kapalı bölgede sürekli, \(\alpha(y),\beta(y)\)'nin \(C^1\) olduğunu kısaca belirt.`,
          r`Sınırlar sabitse türevi doğrudan içeri al: \(F'(y) = \int_a^b \frac{\partial f}{\partial y}(x,y)\,dx\).`,
          r`Sınırlar \(y\)'ye bağlıysa 3 terimli Leibniz kuralını uygula: iç türev integrali \(+\) üst sınır terimi \(\mathbf{-}\) alt sınır terimi.`
        ],
        formula: r`\[F'(y) = \int_{\alpha(y)}^{\beta(y)} \frac{\partial f}{\partial y}(x,y)\,dx + f\big(\beta(y),y\big)\,\beta'(y) - f\big(\alpha(y),y\big)\,\alpha'(y)\]`,
        trap: r`Alt sınır teriminin başındaki <strong>eksi işaretini</strong> ve zincir kuralındaki \(\beta'(y), \alpha'(y)\) çarpanlarını unutmak en klasik hatadır! DGL kanıtlarında (Blatt 2 A8) ilk türevde sınır terimi \(\sin(0)=0\) ile düşebilir; ikinci türevde tekrar Leibniz uygula.`,
        check: r`Basit test: \(f(x,y)=1\) koyunca \(F(y)=\beta(y)-\alpha(y) \implies F'(y)=\beta'(y)-\alpha'(y)\) formülle birebir örtüşmeli.`,
        links: [
          { kind: 'Skript', label: 'Kap. 3.1 · Parameterintegral & Leibniz', href: '../homa3/index.html#sec-hm3-k3-param' },
          { kind: 'Übung + KGÜ', label: 'Blatt 2 A8 & Blatt 5 A20', href: '../homa3/uebung-kgu/index.html#sec-huk-b2/auf-a8' }
        ]
      },
      {
        id: 'hm3-08',
        code: 'HM3-08',
        course: 'homa3',
        topic: 'hm3-k3',
        title: r`Sonsuz Sınırlı Parameterintegral, Majorantenkriterium & Gauß İntegrali`,
        teaser: r`\(\int_0^\infty\) veya \(\int_{-\infty}^\infty\) parametreli integralin sürekliliği/türevi, \(\Gamma(x)\), Laplace veya Gauß–Fourier integrali sorulduğunda.`,
        cue: r`Sonsuz sınırlı integralde <code>Majorantenkriterium</code> (Satz 3.5 — Majorant kriteri: \(|f(\mathbf{x},t)| \le g(t)\) (ve türev için \(|\partial_{x_k} f| \le h(t)\)) sağlayan \(\mathbf{x}\)'ten bağımsız integrallenebilir üst sınır varsa süreklilik ve türev–integral takası geçerlidir), \(\Gamma(x)\), \(\int_{-\infty}^\infty e^{-x^2}\cos(tx)\,dx\), Gauß hata integrali \(\int_0^\infty e^{-x^2}dx = \frac{\sqrt{\pi}}{2}\) veya süreksiz parametre integrali \(\Phi(s)\) sorulduğunda.`,
        keywords: ['Uneigentliches Parameterintegral', r`Majorante \(g(t)\)`, r`\(\Gamma(x)\)`, 'Gauß-Integral', 'DGL-Trick'],
        steps: [
          r`Her \(x_0\) için yerel bir \(V\) komşuluğu seç (\(x \in [a,b]\) veya \(x \ge \delta > 0\)) ve \(x\)'ten <strong>bağımsız</strong> integrallenebilir bir majorant \(g(t)\) (\(|f(x,t)|\le g(t)\) veya \(|\partial_x f|\le h(t)\), \(\int g(t)\,dt < \infty\)) göster.`,
          r`Majorant kanıtlandıktan sonra türevi integral içine al: \(F'(x) = \int \partial_x f(x,t)\,dt\).`,
          r`Kapalı değer isteniyorsa kısmi integrasyonla (IBP) \(F'(x) = c(x)F(x)\) şeklinde 1. derece DGL çıkarıp başlangıç değeri \(F(0)\) ile çöz (ör. \(F' = -\frac{t}{2}F \implies F(t)=\sqrt{\pi}e^{-t^2/4}\)).`
        ],
        formula: r`\[\left|\frac{\partial f}{\partial x}(x,t)\right| \le h(t)\;\text{ve}\;\int h(t)\,dt < \infty \implies F'(x) = \int \frac{\partial f}{\partial x}(x,t)\,dt, \qquad \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}\]`,
        trap: r`Majorant \(g(t)\) asla parametre \(x\)'e bağlı olamaz! Majorant olmadan limit/türev içeri sokulursa Bsp 3.4 (\(\int_0^\infty \frac{\sin(tx)}{t}dt = \frac{\pi}{2}\operatorname{sgn}(x)\)) ve Blatt 5 A19 (\(\Phi(s)\) sıçraması \(2\pi \to \pi \to 0\)) gibi süreksizlik tuzaklarına düşülür!`,
        check: r`Seçtiğin \(g(t)\)'nin hem \(t\to 0^+\) hem \(t\to\infty\) uçlarında integrallenebilir olduğunu ve \(t=0\) veya özel parametre değerinde (\(I(0)=\frac{1}{2}\sqrt{\pi/\alpha}\)) sonucun tuttuğunu kontrol et.`,
        links: [
          { kind: 'Skript', label: 'Kap. 3.2 · Majorante, Gamma & Laplace', href: '../homa3/index.html#sec-hm3-k3-param' },
          { kind: 'Übung + KGÜ', label: 'Blatt 2 A7 · Blatt 5 A18–A20', href: '../homa3/uebung-kgu/index.html#sec-huk-b2/auf-a7' }
        ]
      },
      {
        id: 'hm3-09',
        code: 'HM3-09',
        course: 'homa3',
        topic: 'hm3-k3',
        title: r`Fubini Sıra Değiştirme, Cavalieri ve 2B / 3B Normalbereich Kurma`,
        teaser: r`İlkel fonksiyonu doğrudan bulunmayan çift katlı integralde sıra değiştirme veya 2B/3B bölgenin hacmi / integrali sorulduğunda.`,
        cue: r`Verilen sırada integrali alınamayan \(\iint f(x,y)\,dx\,dy\) (ör. \(\cos(xy)\), \(e^{-y^2}\)), <code>Satz von Fubini</code>, <code>Cavalieri</code> veya eğrilerle/yüzeylerle sınırlı <code>Normalbereich</code> (Typ I / Typ II / 3D) verilmişse.`,
        keywords: ['Fubini', 'Normalbereich Typ I / II', 'Cavalieri', 'Dış sınırlar sabit', r`\(\pm\sqrt{R^2-x^2}\)`],
        steps: [
          r`Önce eğrilerin kesişim noktalarını bul ve bölge \(D\)'yi mutlaka kabaca çiz (tek aralık değilse regulärer Bereich olarak parçalara böl).`,
          r`<strong>Sıra değiştirmede (Fubini):</strong> Dış değişkeni <strong>sabit sayılar</strong> arasında seç, iç değişkenin alt ve üst eğrilerini çizimden oku: Typ I (yatay dilim \(dx\,dy\)) \(\leftrightarrow\) Typ II (dikey dilim \(dy\,dx\)).`,
          r`<strong>3B hacim / integralde:</strong> Kesit alanı \(A(z)\) kolaysa Cavalieri (\(\operatorname{vol}(K)=\int A(z)\,dz\)) uygula; aksi halde 3B Normalbereich kurup içeriden dışarıya doğru tek tek integre et.`
        ],
        formula: r`\[\text{Typ II: }\int_a^b \!\left(\int_{\alpha(x)}^{\beta(x)} f(x,y)\,dy\right)dx \;\stackrel{\text{Fubini}}{\Longleftrightarrow}\; \text{Typ I: }\int_c^d \!\left(\int_{\varphi_1(y)}^{\varphi_2(y)} f(x,y)\,dx\right)dy\]`,
        trap: r`Değişken sınırlı integralde dış sınıra asla değişken yazılmaz; sadece \(dx\) ile \(dy\)'yi yer değiştirip sınırları kopyalamak kesinlikle yanlıştır! Çember sınırında alt sınır \(-\sqrt{R^2-x^2}\), üst sınır \(+\sqrt{R^2-x^2}\) sırasını koru.`,
        check: r`İntegranda \(f \equiv 1\) koyup eski ve yeni sınırlarla \(|D|\) alanını hesapla — iki alan aynı çıkmıyorsa yeni sınırlar hatalıdır. Ayrıca \(f \ge 0 \implies \iint f \ge 0\).`,
        links: [
          { kind: 'Skript', label: 'Kap. 3.3–3.5 · Fubini, Cavalieri & Lab 3', href: '../homa3/index.html#sec-hm3-k3-mehrfach' },
          { kind: 'Übung + KGÜ', label: 'Blatt 6 · A22, A23, B13 & B15', href: '../homa3/uebung-kgu/index.html#sec-huk-b6/auf-a22' },
          { kind: 'Übung + KGÜ', label: 'Blatt 7 · A25, A26 & B16 (3B)', href: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-a25' },
          { kind: 'İzlenecekler', label: 'K03 Video Sırası (B13(b) dahil)', href: '../homa3/izlenecekler/index.html#k3' }
        ]
      },
      {
        id: 'hm3-10',
        code: 'HM3-10',
        course: 'homa3',
        topic: 'hm3-k4',
        title: r`2B Stokes (Greensche Formel), 2B Gauß (Dışa Akı), Planimeter & Halka Yönelimi`,
        teaser: r`Kapalı sınır boyunca çizgi integrali \(\leftrightarrow\) alan integrali dönüşümü, dışa akı \(\oint \mathbf{F}\cdot\nu\,ds\) veya kapalı eğrinin alanı \(|D|\) sorulduğunda.`,
        cue: r`Pozitif yönlü kapalı sınır \(\partial D\) üzerinde \(\oint_{\partial D} (P\,dx + Q\,dy)\), dışa akı \(\oint_{\partial D}\mathbf{F}\cdot\nu\,ds\), parametrik kapalı eğrinin alanı (Elips, Astroit — <code>Planimeter</code>) veya delikli <code>Ringgebiet</code> verilmişse.`,
        keywords: ['Greensche Formel', '2B Stokes', '2B Gauß', r`Planimeter \(\frac{1}{2}\)`, 'Sol El Kuralı (CCW/CW)'],
        steps: [
          r`İntegralin türünü ayırt et: teğetsel dolaşım \(\oint_{\partial D}\mathbf{F}\cdot d\mathbf{x}\) ise <strong>2B Stokes (Green)</strong> (\(\iint_D \operatorname{rot}\mathbf{F}\,dA\)); dışa normal akı \(\oint_{\partial D}\mathbf{F}\cdot\nu\,ds\) ise <strong>2B Gauß</strong> (\(\iint_D \operatorname{div}\mathbf{F}\,dA\)).`,
          r`Bölge \(D\) içinde \(\mathbf{F}\in C^1\) (tekillik yok) ve sınırın <strong>pozitif yönlü</strong> (yürürken \(D\) solda: dış sınır CCW, halka iç sınırı CW) olduğunu kontrol et.`,
          r`Kapalı eğrinin alanı soruluyorsa \(\operatorname{rot}(-y,x)=2\) olduğundan Planimeter formülünü uygula: \(|D| = \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx)\).`
        ],
        formula: r`\[\oint_{\partial D}(P\,dx + Q\,dy) = \iint_D \!\left(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\right)dA, \qquad \oint_{\partial D}\mathbf{F}\cdot\nu\,ds = \iint_D \operatorname{div}\mathbf{F}\,dA, \qquad |D| = \frac{1}{2}\oint_{\partial D}(x\,dy - y\,dx)\]`,
        trap: r`\(\frac{\partial Q}{\partial x} - \frac{\partial P}{\partial y}\) sırasını ters çevirmek veya CW sınırı pozitif almak sonucu ters işaretli yapar! Planimeter'da \(\frac{1}{2}\) faktörünü unutma ve halka bölgede iç çemberi mutlaka <strong>CW (saat yönü)</strong> al.`,
        check: r`\(\mathbf{F}=(-y,x)\) için \(\operatorname{rot}\mathbf{F}=2>0 \implies\) CCW çemberde \(+2\pi R^2\); elips alanında \(a=b=R\) koyunca \(\pi R^2\) çıkmalı.`,
        links: [
          { kind: 'Skript', label: 'Kap. 4 · Stokes/Green, Gauß 2D & Lab 4', href: '../homa3/index.html#sec-hm3-k4-stokes' },
          { kind: 'Übung + KGÜ', label: 'Blatt 6 · A24 (Üçgende 2B Stokes = 2)', href: '../homa3/uebung-kgu/index.html#sec-huk-b6/auf-a24' },
          { kind: 'Übung + KGÜ', label: 'Blatt 7 · B17 (2 Delikli Disk = 17π/2)', href: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-b17' },
          { kind: 'İzlenecekler', label: 'K04 Video Sırası', href: '../homa3/izlenecekler/index.html#k4' }
        ]
      },
      {
        id: 'hm3-11',
        code: 'HM3-11',
        course: 'homa3',
        topic: 'hm3-k7',
        title: r`Noktasal vs Düzgün Yakınsaklık (\(\sup\)-Norm) ve Limit–İntegral / Limit–Türev Değişimi`,
        teaser: r`\(f_n(x)\) fonksiyon dizisinin düzgün yakınsaklık testi veya \(\lim \int f_n\) / \((\lim f_n)'\) yer değiştirme izni sorulduğunda.`,
        cue: r`Bir \(f_n(x)\) dizisinin \(I\) aralığında <code>punktweise</code> ve <code>gleichmäßige Konvergenz</code> analizi, \(\|f_n - f\|_{\sup} \to 0\) veya limitin integral/türevle yer değiştirebilirliği (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir, 7.6, 7.8) isteniyorsa.`,
        keywords: ['Punktweise vs Gleichmäßig', r`\(\sup_{x\in I}|f_n(x)-f(x)|\)`, r`Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir)`, 'Satz 7.6 (İntegral)', 'Satz 7.8 (Türev)'],
        steps: [
          r`Önce her sabit \(x\in I\) için noktasal limiti bul: \(f(x) = \lim_{n\to\infty} f_n(x)\). Tüm \(f_n\) sürekli ama \(f\) süreksizse (ör. \(x^n\) üzerinde \([0,1]\)), Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli \(f_n \to f\) düzgün yakınsarsa \(f\) de süreklidir) gereği hemen "düzgün yakınsak DEĞİL" de.`,
          r`Aksi halde \(a_n = \sup_{x\in I}|f_n(x)-f(x)|\) değerini türev (ekstremum \(x_n\)) veya üst kestirimle hesapla: \(a_n \to 0 \iff\) düzgün yakınsak.`,
          r`<strong>Yer değiştirme:</strong> Sonlu \([a,b]\)'de integral için \(f_n \to f\) düzgün yakınsaklığı yeterlidir (Satz 7.6 — limit ve integralin yer değiştirmesi: \([a,b]\)'de sürekli \(f_n \to f\) düzgün yakınsaksa \(\lim_{n\to\infty}\int_a^b f_n\,dx = \int_a^b f\,dx\)). Türev için (Satz 7.8 — limit ve türevin yer değiştirmesi: \(f_n \to f\) noktasal ve \(f_n' \to g\) düzgün yakınsarsa \(f \in C^1\) ve \(f' = g\)) \(f_n\)'in değil, <strong>türev dizisi \(f_n'\)'in düzgün yakınsaması</strong> + bir \(x_0\)'da \(f_n(x_0)\) yakınsaması şarttır!`
        ],
        formula: r`\[f_n \xrightarrow{\;\text{glm.}\;} f \iff \lim_{n\to\infty}\sup_{x\in I}|f_n(x)-f(x)| = 0\]`,
        trap: r`\(f_n(x)=\frac{\sin(nx)}{n}\) sıfıra düzgün yakınsar ama türevi \(\cos(nx)\) noktasal bile yakınsamaz! Düzgün yakınsaklık türevle yer değiştirmeyi tek başına garanti etmez. Ayrıca tepe noktası \(x_n\) \(n\) ile hareket ediyor olabilir (ör. \(x_n = 1/n\)).`,
        check: r`Şüpheli dizilerde \(x_n = 1/n\), \(1/\sqrt{n}\) veya \(1 - 1/n\) gibi hareketli test dizilerini \(|f_n(x_n) - f(x_n)|\) içine koy: limit \(0\)'dan farklıysa düzgün yakınsak olamaz.`,
        links: [
          { kind: 'Skript', label: 'Kap. 7.1–7.2 · Konvergenz & Lab 5', href: '../homa3/index.html#sec-hm3-k7-konv' }
        ]
      },
      {
        id: 'hm3-12',
        code: 'HM3-12',
        course: 'homa3',
        topic: 'hm3-k7',
        title: r`Weierstraß M-Test, Kuvvet Serisi Yarıçapı \(R\) (Cauchy–Hadamard) & Uç Nokta Testi`,
        teaser: r`\(\sum f_k(x)\) serisinin düzgün yakınsaklığı veya \(\sum a_k(z-z_0)^k\) kuvvet serisinin yakınsama yarıçapı \(R\) ve sınır noktaları sorulduğunda.`,
        cue: r`Fonksiyon serisi \(\sum_{k=1}^\infty f_k(x)\) için <code>Weierstraß M-Test</code> (Majorantenkriterium), kuvvet serisi <code>Potenzreihe</code> yakınsama yarıçapı \(R\), terim terim türev veya \(L^2\) yarı-norm sorusu geldiğinde.`,
        keywords: ['Weierstraß M-Test', 'Cauchy-Hadamard', r`Konvergenzradius \(R\)`, r`\(|z-z_0|=R\)`, r`Halbnorm \(L^2\)`],
        steps: [
          r`<strong>Genel fonksiyon serisi (M-Test):</strong> Her \(x\in I\) için \(|f_k(x)| \le M_k\) olacak \(x\)'ten bağımsız sayılar bul ve \(\sum M_k < \infty\) olduğunu göster (\(p\)-serisi \(p>1\) veya geometrik seri \(|q|<1\)).`,
          r`<strong>Kuvvet serisi yarıçapı \(R\):</strong> \(R = \frac{1}{\limsup |a_k|^{1/k}}\) (veya limit varsa \(R = \lim\left|\frac{a_k}{a_{k+1}}\right|\)) hesapla. \(|z-z_0| \le r < R\) üzerinde seri düzgün yakınsak ve içeride \(C^\infty\)'dur.`,
          r`<strong>Reel sınır uçları:</strong> \(x = x_0 - R\) ve \(x = x_0 + R\) noktalarını seriye ayrı ayrı yerleştirip sayısal seri testleriyle (Leibniz, harmonik/\(p\)-serisi) yakınsaklık aralığını tamamla.`
        ],
        formula: r`\[|f_k(x)| \le M_k,\;\sum M_k < \infty \implies \sum f_k\;\text{glm. konv.}, \qquad R = \frac{1}{\limsup_{k\to\infty}|a_k|^{1/k}}\]`,
        trap: r`Sadece \(M_k \to 0\) yetmez (\(\sum 1/k\) ıraksar)! Kuvvet serisinde \(x^{2k}\) gibi boşluklu üslerde \(w=x^2\) koyup sonra \(R_x=\sqrt{R_w}\) almayı unutma; \(|z-z_0|=R\) sınırı asla otomatik dahil/hariç edilmez. \(L^2\)-normu sonlu noktada sıfırdan farklı fonksiyonlarda \(0\) verebilir (Halbnorm).`,
        check: r`Bulduğun \(R\) için merkezden \(R/2\) uzakta bir noktada terimlerin hızla \(0\)'a, \(2R\) uzakta ise \(\infty\)'a gittiğini zihninden kontrol et.`,
        links: [
          { kind: 'Skript', label: 'Kap. 7.3–7.5 · M-Test, Potenzreihen & L²', href: '../homa3/index.html#sec-hm3-k7-reihen' }
        ]
      },
      {
        id: 'hm3-13',
        code: 'HM3-13',
        course: 'homa3',
        topic: 'hm3-k8',
        title: r`\(2\pi\)-Periyodik Fourier Katsayıları (\(c_k \leftrightarrow a_k, b_k\)) & Simetri/Türev Kuralları`,
        teaser: r`Skript Kap. 8 standardıyla \(c_k\) veya \(a_k, b_k\) hesabı, öteleme/türev katsayı ilişkisi veya testere dişi/parabol açılımı sorulduğunda.`,
        cue: r`\(2\pi\)-periyodik bir \(f\) fonksiyonu verilip kompleks \(c_k\), reel \(a_k, b_k\) Fourier katsayıları, \(f(x+\tau)\) veya \(f'(x)\)'in katsayıları (Lemma 8.6 — Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) isteniyorsa.`,
        keywords: [r`\(c_k = \frac{1}{2\pi}\int_0^{2\pi}f(x)e^{-ikx}dx\)`, r`\(\frac{a_0}{2}\)`, r`\(b_k = -2\operatorname{Im}(c_k)\)`, r`Lemma 8.6 (Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\))`],
        steps: [
          r`Simetriyi hemen kullan: \(f\) çiftse \(b_k = 0\) (yalnızca \(\cos\)), tekse \(a_k = 0\) (yalnızca \(\sin\)). \(k=0\) terimini (\(c_0 = \frac{a_0}{2}\)) mutlaka ayrı hesapla.`,
          r`Kompleks veya reel integrali al: \(c_k = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)e^{-ikx}\,dx\); dönüşümde \(c_k = \frac{1}{2}(a_k - i b_k)\) (\(k\ge 1\)), \(a_k = 2\operatorname{Re}(c_k)\), \(b_k = -2\operatorname{Im}(c_k)\).`,
          r`Öteleme/türev sorularında integral alma, Lemma 8.6 (Fourier hesap kuralları: gerçel \(f \Rightarrow c_{-k}=\overline{c_k}\); çift \(\Rightarrow b_k=0\); tek \(\Rightarrow a_k=0\); öteleme \(f(x+\tau)\mapsto e^{ik\tau}c_k\); türev \(f'\mapsto ik\,c_k\)) uygula: \(f(x+\tau) \mapsto e^{i\tau k}c_k\) ve \(f' \mapsto i k\,c_k\) (sürekli \(2\pi\)-periyodik \(f\) için).`
        ],
        formula: r`\[T_N f(x) = \frac{a_0}{2} + \sum_{k=1}^{N}\big(a_k\cos(kx) + b_k\sin(kx)\big) = \sum_{k=-N}^{N} c_k e^{ikx}, \qquad c_k = \frac{a_k - ib_k}{2}\]`,
        trap: r`Reel serinin sabit terimi \(a_0\) değil <strong>\(\frac{a_0}{2}\)</strong>'dir (\(c_0 = a_0/2\))! Kompleks↔reel dönüşümünde \(b_k = \mathbf{-}2\operatorname{Im}(c_k)\) eksi işaretini ve \(f' \mapsto \mathbf{+}ik\,c_k\) işaretini karıştırma.`,
        check: r`\(x=0\) veya \(x=\pi\) noktasında bulduğun serinin ilk 2–3 terimini toplayıp \(f(0)\) / \(f(\pi)\) değerine yakınlaştığını el ile kontrol et.`,
        links: [
          { kind: 'Skript', label: 'Kap. 8.1–8.2 · Fourier-Polynome & Sägezahn', href: '../homa3/index.html#sec-hm3-k8-poly' },
          { kind: 'Übung + KGÜ', label: 'Blatt 7 · A27–A28 (Simetri & |sin x|)', href: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-a27' },
          { kind: 'Übung + KGÜ', label: 'Blatt 8 · A29, A32, B19 & B20', href: '../homa3/uebung-kgu/index.html#sec-huk-b8/auf-a29' },
          { kind: 'İzlenecekler', label: 'K08 Video Sırası', href: '../homa3/izlenecekler/index.html#k8' }
        ]
      },
      {
        id: 'hm3-14',
        code: 'HM3-14',
        course: 'homa3',
        topic: 'hm3-k8',
        title: r`Fourier Yakınsaklığı (Dirichlet-Kern, Sıçrama Ortalaması) & Parseval ile Seri Toplamları`,
        teaser: r`Fourier serisinin bir \(x_0\)'daki limiti, düzgün yakınsaklık şartı veya \(\sum 1/k^2\), \(\sum 1/k^4\) kapalı seri toplamı istendiğinde.`,
        cue: r`Soruda Fourier serisinin noktasal/düzgün yakınsaklığı (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\), 8.25, 8.26), sıçrama noktasındaki limit, <code>Dirichlet-Kern</code> \(D_N(x)\) veya <code>Parseval</code> ile sayısal sonsuz seri toplamı sorulduğunda.`,
        keywords: [r`\(\frac{1}{2}(f(x^+)+f(x^-))\)`, r`\(f(0)=f(2\pi)\)`, 'Parseval', r`\(\sum 1/k^2 = \pi^2/6\)`],
        steps: [
          r`<strong>Noktasal limit (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı \(C^1\) periyodik \(f\) için \(T_N f(x) \to \frac{1}{2}(f(x^+)+f(x^-))\)):</strong> Parçalı \(C^1\) fonksiyonun Fourier serisi her \(x\) noktasında \(\frac{1}{2}(f(x^+)+f(x^-))\) değerine yakınsar (sürekli noktalarda \(f(x)\)).`,
          r`<strong>Düzgün yakınsaklık (Satz 8.25 — düzgün yakınsaklık teoremi: \(2\pi\)-periyodik, her yerde sürekli (\(f(0)=f(2\pi)\)) ve parçalı \(C^1\) ise \(T_N f \to f\) düzgün yakınsar):</strong> Yalnızca \([0,2\pi]\) içinde sürekli olması yetmez — periyodik uzantıda uç noktaların birleştiğini (\(f(0)=f(2\pi)\) veya \(f(-\pi)=f(\pi)\)) ve parçalı \(C^1\) olduğunu kontrol et.`,
          r`<strong>Seri toplamı (Parseval / Nokta koyma):</strong> Çift kuvvet toplamları (\(\sum 1/k^2, \sum 1/k^4\)) için Parseval özdeşliğini yaz veya sürekli bir \(x_0\) noktasını doğrudan Fourier serisine yerleştir.`
        ],
        formula: r`\[\sum_{k=-\infty}^{\infty}|c_k|^2 = \frac{1}{2\pi}\int_0^{2\pi}|f(x)|^2\,dx, \qquad \frac{a_0^2}{2} + \sum_{k=1}^{\infty}(a_k^2 + b_k^2) = \frac{1}{\pi}\int_0^{2\pi}|f(x)|^2\,dx\]`,
        trap: r`Reel Parseval formülünde sol tarafta <strong>\(\frac{a_0^2}{2}\)</strong> (\(\frac{a_0^2}{4}\) değil!) ve sağ tarafta <strong>\(\frac{1}{\pi}\)</strong> (\(\frac{1}{2\pi}\) değil!) vardır! Ayrıca \(f(0)\neq f(2\pi)\) ise \(x=0\)'da düzgün yakınsaklık bozulur.`,
        check: r`Bulduğun seri toplamının sayısal büyüklüğünü ilk 3 terimle kıyasla (ör. \(\sum_{k=1}^\infty 1/k^2 > 1 + 0{,}25 + 0{,}11 = 1{,}36\) ve \(\pi^2/6 \approx 1{,}64\)) — 2 kat veya 4 kat katsayı hatasını hemen görürsün.`,
        links: [
          { kind: 'Skript', label: 'Kap. 8.3 & 8.5 · Dirichlet, Parseval & Lab 6', href: '../homa3/index.html#sec-hm3-k8-konv' },
          { kind: 'Übung + KGÜ', label: 'Blatt 7 · A28(b) & B18 (Dirichlet-Kern)', href: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-b18' },
          { kind: 'Übung + KGÜ', label: 'Blatt 8 · A29(c) & B21 (Gibbs) + Lab 4', href: '../homa3/uebung-kgu/index.html#sec-huk-b8/auf-b21' }
        ]
      },
      {
        id: 'hm3-15',
        code: 'HM3-15',
        course: 'homa3',
        topic: 'hm3-k9',
        title: r`4 Urnenmodelle, Koşullu Olasılık, Toplam Olasılık & Bayes ve Bağımsızlık Testi`,
        teaser: r`Kombinatorik çekiliş sayısı, <code>"gegeben dass..."</code> koşullu olasılık / Bayes ağacı veya 3+ olayın bağımsızlığı sorulduğunda.`,
        cue: r`Soruda \(n\) nesneden \(k\) seçim (<code>mit/ohne Zurücklegen</code>, <code>mit/ohne Reihenfolge</code>), Laplace \(\mathbb{P}(A)=|A|/|\Omega|\), tanı testi / hileli zar (Bayes) veya olayların ikili/toplu bağımsızlığı isteniyorsa.`,
        keywords: ['4 Urnenmodelle', r`\(\binom{n+k-1}{k}\)`, 'Satz von Bayes', 'Totale Wahrscheinlichkeit', 'Paarweise vs Vollständig'],
        steps: [
          r`<strong>Urnenmodelle karar ağacı:</strong> İki soru sor — Tekrar serbest mi? Sıra önemli mi? [mit Z, mit R]: \(n^k\); [ohne Z, mit R]: \(\frac{n!}{(n-k)!}\); [ohne Z, ohne R]: \(\binom{n}{k}\); [mit Z, ohne R]: \(\binom{n+k-1}{k}\).`,
          r`<strong>Bayes & Toplam Olasılık:</strong> Olay uzayını ayrık \(B_1,\dots,B_m\) dallarına ayır; önce paydayı \(\mathbb{P}(A) = \sum_j \mathbb{P}(A\mid B_j)\mathbb{P}(B_j)\) ile hesapla, sonra \(\mathbb{P}(B_k\mid A) = \frac{\mathbb{P}(A\mid B_k)\mathbb{P}(B_k)}{\mathbb{P}(A)}\) yaz.`,
          r`<strong>Bağımsızlık:</strong> \(m \ge 3\) olayda yalnızca tüm ikilileri değil, üçlü ve tüm alt küme kesişimlerini \(\mathbb{P}(\bigcap_{i\in I} A_i) = \prod_{i\in I}\mathbb{P}(A_i)\) kontrol et.`
        ],
        formula: r`\[\mathbb{P}(B_k \mid A) = \frac{\mathbb{P}(A\mid B_k)\,\mathbb{P}(B_k)}{\sum_{j=1}^{m}\mathbb{P}(A\mid B_j)\,\mathbb{P}(B_j)}, \qquad \text{mit Z., ohne R.: }\;\binom{n+k-1}{k}\]`,
        trap: r`Geri koymalı sırasız seçimde (iv) \(n^k/k!\) yazmak yanlıştır — doğrusu \(\binom{n+k-1}{k}\)! Bayes'te \(\mathbb{P}(A\mid B)\) ile \(\mathbb{P}(B\mid A)\) karıştırılmamalı; 3 olayda ikili bağımsızlık toplu bağımsızlık vermez.`,
        check: r`Urnen formülünü \(n=2, k=2\) ile elle listeyerek test et (\(4, 2, 1, 3\)). Bayes'te tüm dalların sonradan olasılıkları toplamı \(\sum_k \mathbb{P}(B_k\mid A) = 1\) etmelidir.`,
        links: [
          { kind: 'Skript', label: 'Kap. 9.1–9.2 · Urne, Bayes & Lab 7', href: '../homa3/index.html#sec-hm3-k9-grund' },
          { kind: 'Übung + KGÜ', label: 'Blatt 9 · A34, A36 (Radar), B24 & ★ Monty Hall', href: '../homa3/uebung-kgu/index.html#sec-huk-b9/auf-a36' },
          { kind: 'İzlenecekler', label: 'K09 Video Sırası', href: '../homa3/izlenecekler/index.html#k9' }
        ]
      },
      {
        id: 'hm3-16',
        code: 'HM3-16',
        course: 'homa3',
        topic: 'hm3-k9',
        title: r`Yoğunluk \(f_X\) / \(F_X\), Momentler (\(\mathbb{E}, \operatorname{Var}\)), Tschebyschew & 2B Bağımsızlık`,
        teaser: r`Normalizasyon sabiti \(c\), Binomial→Poisson yaklaşımı, \(\mathbb{E}, \operatorname{Var}, \operatorname{Cov}\), Tschebyschew sınırı veya 2B kenar yoğunluğu \(f_X\) sorulduğunda.`,
        cue: r`Soruda \(f_X(x)\) içindeki \(c\) sabiti, \(F_X(x)\), \(\mathbb{P}(a < X \le b)\), büyük \(n\)/küçük \(p\) Poisson limiti, \(\operatorname{Var}(aX+b)\), \(\operatorname{Var}(X+Y)\), <code>Tschebyschew</code> veya 2B yoğunluk \(f_{X,Y}(x,y)\) / <code>unkorreliert vs unabhängig</code> geçiyorsa.`,
        keywords: [r`\(\int f_X = 1\)`, r`\(\operatorname{Var}(X)=\mathbb{E}(X^2)-\mathbb{E}(X)^2\)`, 'Tschebyschew', r`Randdichte \(f_X\)`, r`Unkorreliert \(\neq\) Unabhängig`],
        steps: [
          r`<strong>Normalizasyon & Dağılım:</strong> Sürekli ZV'de \(\int_{-\infty}^{\infty} f_X(x)\,dx = 1\) ile \(c\)'yi bul, \(F_X(x) = \int_{-\infty}^x f_X(t)\,dt\). Büyük \(n\), küçük \(p\) (\(\lambda=np\)) için \(b_{n,p}(k) \approx \frac{\lambda^k}{k!}e^{-\lambda}\).`,
          r`<strong>Momentler & Tschebyschew:</strong> \(\operatorname{Var}(X) = \mathbb{E}(X^2) - (\mathbb{E}X)^2\), \(\operatorname{Var}(aX+b) = a^2\operatorname{Var}(X)\), \(\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X,Y)\). Üst sınır için \(\mathbb{P}(|X-\mu|\ge \lambda) \le \frac{\sigma^2}{\lambda^2}\).`,
          r`<strong>2B ZV & Bağımsızlık:</strong> Marjinal yoğunluğu diğer değişkene göre integre ederek çıkar: \(f_X(x) = \int_{-\infty}^{\infty} f_{X,Y}(x,y)\,dy\). Bağımsızlık testi: \(f_{X,Y}(x,y) \stackrel{?}{=} f_X(x)\cdot f_Y(y)\) her \((x,y)\) için!`
        ],
        formula: r`\[\operatorname{Var}(X) = \mathbb{E}(X^2) - \big(\mathbb{E}(X)\big)^2, \qquad \mathbb{P}(|X-\mu|\ge \lambda) \le \frac{\sigma^2}{\lambda^2}, \qquad f_X(x)=\int_{-\infty}^{\infty}f_{X,Y}(x,y)\,dy\]`,
        trap: r`Sürekli ZV'de \(\mathbb{P}(X=x)=0\)'dır ama diskrette uç noktalar fark eder! \(\operatorname{Cov}(X,Y)=0\) (<strong>unkorreliert</strong>) tek başına bağımsızlık vermez (\(Y=X^2\) örneği)! Tschebyschew'de \(\lambda \le \sigma\) ise sınır \(\ge 1\) olur (aşikar).`,
        check: r`\(\operatorname{Var}(X) \ge 0\) (negatif çıkarsa hesap hatası!), \(f_X(x) \ge 0\) ve bulduğun marjinal yoğunluğun integrali \(\int f_X(x)\,dx = 1\) sağlamasını yap.`,
        links: [
          { kind: 'Skript', label: 'Kap. 9.3 · ZV & Dağılımlar', href: '../homa3/index.html#sec-hm3-k9-grund' },
          { kind: 'Skript', label: 'Kap. 9.4–9.5 · Momente, Tschebyschew & Lab 8', href: '../homa3/index.html#sec-hm3-k9-momente' }
        ]
      },
      {
        id: 'hm3-17',
        code: 'HM3-17',
        course: 'homa3',
        topic: 'hm3-k3',
        title: r`Fubini Sınırları (Karşı-Örnek), 2B Schwerpunkt & Kutupsalsız Normalbereich Parçalama`,
        teaser: r`Sınırsız bölgede Fubini çelişkisi (\(\int_x\int_y \neq \int_y\int_x\)), düzlem ağırlık merkezi \((x_S, y_S)\) veya kutupsal yasakken halka/kesikli bölge bölünmesi sorulduğunda.`,
        cue: r`Soruda sınırsız şeritte \((0\neq 1)\) iki iteratif integralin farklı çıkması (<code>Grenzen des Satzes von Fubini</code>), <code>Schwerpunkt</code> \((x_S, y_S)\), <code>Kreisring</code> üzerinde kutupsalsız kartezyen hesap veya tek bir Normalbereich olmayan 2B/3B cisim verilmişse.`,
        keywords: [r`\(\iint |f| = \infty\)`, r`Schwerpunkt \((x_S, y_S)\)`, '4 Parçalı Halka', 'Simetri (Tek/Çift)', 'Cavalieri'],
        steps: [
          r`<strong>Fubini sınır kontrolü (A21):</strong> Bölge sınırsızsa Satz 3.9 doğrudan uygulanmaz; önce iteratif integralleri kapalı ilkel ile ayrı ayrı hesapla ve fark çıkarsa mutlaka \(\iint |f|\,dA = \infty\) (mutlak integrallenebilirlik ihlali!) olduğunu göster.`,
          r`<strong>2B Schwerpunkt (B14):</strong> Önce alan/kütleyi \(M = \iint_D 1\,dA\) hesapla. Bölge \(y\)-eksenine simetrikse \(x\) tek fonksiyon olduğundan \(x_S = 0\) doğrudan yaz; ardından \(y_S = \frac{1}{M}\iint_D y\,dA\) hesabını yap.`,
          r`<strong>Kutupsalsız parçalama (A23, B15):</strong> Bölge tek bir alt/üst eğriyle yazılamıyorsa kritik \(x\) (veya \(y\)) kırılım noktalarından ayrık Normalbereich'lara (\(G_1 \cup G_2\) veya halkada \(R_1 \cup R_2 \cup R_3 \cup R_4\)) böl; \(x\mapsto -x\), \(y\mapsto -y\) simetrisiyle işi \(4\)'e indir ve \(\int \sqrt{R^2-x^2}\,dx\) için \(x=R\sin t\) koy.`
        ],
        formula: r`\[x_S = \frac{1}{|D|}\iint_D x\,d(x,y), \qquad y_S = \frac{1}{|D|}\iint_D y\,d(x,y), \qquad \int_{-R}^{R} x^2\sqrt{R^2-x^2}\,dx = \frac{\pi R^4}{8}\]`,
        trap: r`A21'de \(u=xy\) dönüşümünde \(dy = du/x\) çarpanından kalan \(1/x\) yüzünden \(\int_0^1 \frac{8e^{-2}}{x}dx = \infty\) çıkar — bölgeyi sınırlı sanma! B14'te \(y_S\) formülünde \(1/|D|\) bölmesini unutmak ya da B15'te \(R_2, R_3\) orta dilimlerinin üst/alt yaylarını karıştırmak sık hatadır.`,
        check: r`Ağırlık merkezi \((x_S, y_S)\) dışbükey bölgenin daima <strong>içinde</strong> kalmalıdır (ör. \(x^2\le y\le 2\) için \(0 < y_S = \frac{6}{5} < 2\)). Halka B15 için kutupsal kontrol: \(\int_0^{2\pi}\cos^2\varphi\,d\varphi \cdot \int_1^2 r^3\,dr = \pi\cdot \frac{15}{4} = \frac{15\pi}{4}\).`,
        links: [
          { kind: 'Skript', label: 'Kap. 3.3–3.5 · Fubini, Cavalieri & Normalbereich', href: '../homa3/index.html#sec-hm3-k3-mehrfach' },
          { kind: 'Übung + KGÜ', label: 'Blatt 6 · A21, A23, B14 & B15', href: '../homa3/uebung-kgu/index.html#sec-huk-b6/auf-a21' },
          { kind: 'Übung + KGÜ', label: 'Blatt 7 · A25–A26 & B16 (3B)', href: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-a25' },
          { kind: 'İzlenecekler', label: 'K03 Video Sırası', href: '../homa3/izlenecekler/index.html#k3' }
        ]
      },
      {
        id: 'hm3-18',
        code: 'HM3-18',
        course: 'homa3',
        topic: 'hm3-k8',
        title: r`Periyodik Faltung (\(f\ast g\)), \(2L\)-Periyot Ölçekleme, Parçalı \(C^1\) Türev & Gibbs Aşımı`,
        teaser: r`\(c_k(f\ast g)=c_k(f)c_k(g)\) ile yeni katsayı üretme, \(2\pi\) dışındaki \(2L\) periyotlu fonksiyon açılımı veya sıçramada Gibbs olayı sorulduğunda.`,
        cue: r`Soruda periyodik konvolüsyon \((f\ast g)(x) = \frac{1}{2\pi}\int_0^{2\pi} f(x-y)g(y)\,dy\), \([-L, L)\) üzerinde \(2L\)-periyotlu fonksiyon (ör. \(e^t\) on \([-1,1)\)), \(f=\frac{f_{\text{çift}}+f_{\text{tek}}}{2}\) ayrıştırması, parçalı \(C^1\) türev (\(c_k(f')=ik\,c_k(f)\)) veya <code>Gibbssches Phänomen</code> isteniyorsa.`,
        keywords: [r`\(c_k(f\ast g) = c_k(f)c_k(g)\)`, r`\(2L\)-Periyot \(g(x)=f\!\left(\frac{L}{\pi}x\right)\)`, r`\(c_k(f')=ik\,c_k(f)\)`, 'Gibbs ~%8,95'],
        steps: [
          r`<strong>Periyodik Faltung (A30):</strong> İntegralde \(u=x-y\) kaydırıp periyot değişmezliğini (A27) uygula: \(c_k(f\ast g) = c_k(f)\,c_k(g)\). Basamak \(\chi\) ile \(\chi\ast\chi = \frac{|x|}{2\pi}\) kurup hiç kısmi integrasyon yapmadan \(c_k(|x|)\) bul!`,
          r`<strong>\(2L\)-Periyot Ölçekleme (A31):</strong> \(g(x) = f\!\left(\frac{L}{\pi}x\right)\) tanımlayıp standart \(2\pi\) kurallarını uygula; geri dönüşte \(x = \frac{\pi}{L}t\) koy: \(c_k = \frac{1}{2L}\int_{-L}^{L} f(t)e^{-ik\frac{\pi}{L}t}\,dt\).`,
          r`<strong>Parçalı \(C^1\) Türev & Gibbs (B20, B21):</strong> \(f\) <strong>her yerde sürekli</strong> (\(f(-\pi)=f(\pi)\)) ve parçalı \(C^1\) ise \(c_k(f') = ik\,c_k(f)\) geçer (\(x^2 \to x \to \text{Sägezahn}\)). Sıçramalı kare dalgada \(T_{2M-1}f\!\left(\frac{\pi}{2M}\right)\) Riemann toplamıyla \(\frac{1}{\pi}\int_0^\pi\frac{\sin t}{t}\,dt > \frac{1}{2}\) (\(\approx 0{,}5895\)) verir — aşım \(N\to\infty\) iken kaybolmaz!`
        ],
        formula: r`\[c_k(f\ast g) = c_k(f)\,c_k(g), \qquad c_k^{(2L)} = \frac{1}{2L}\int_{-L}^{L} f(t)\,e^{-i k \frac{\pi}{L} t}\,dt, \qquad \lim_{M\to\infty} T_{2M-1}f\!\left(\frac{\pi}{2M}\right) = \frac{1}{\pi}\int_0^\pi \frac{\sin t}{t}\,dt > \frac{1}{2}\]`,
        trap: r`\(c_k(f') = ik\,c_k(f)\) kuralında \(f\)'nin <strong>sürekli \(2\pi\)-periyodik</strong> olması şarttır (sıçrama varsa sınır terimi düşmez!). B21'de \(\frac{\sin t}{t} \ge 1 - \frac{t^2}{6}\) alt sınırını tüm \([0,\pi]\)'de entegre etmek yetmez (\(\approx 1{,}419 < \frac{\pi}{2}\)); mutlaka kökte \(t=\sqrt{6}\) noktasından bölüp \([0,\sqrt{6}]\) üzerinde \(\frac{2\sqrt{6}}{3} > \frac{\pi}{2}\) göster!`,
        check: r`A32 yarım dalgayı \(f(x)=\frac{1}{2}(\sin x + |\sin x|)\) yazıp A28 sonucuyla cross-check et! B19 yarım testere dişinde \(f = \frac{|x|}{2} + \frac{x}{2}\) ayrıştırması reel \(a_k\)'ların çift kısımdan, \(b_k\)'ların tek kısımdan geldiğini anında doğrular.`,
        links: [
          { kind: 'Skript', label: 'Kap. 8 · Fourier Polinomları & Yakınsaklık', href: '../homa3/index.html#sec-hm3-k8-konv' },
          { kind: 'Übung + KGÜ', label: 'Blatt 8 · A30, A31, A32, B19, B20 & B21', href: '../homa3/uebung-kgu/index.html#sec-huk-b8/auf-a30' },
          { kind: 'Lab 4', label: 'Canlı SVG Lab: Fourier & Gibbs Aşımı', href: '../homa3/uebung-kgu/index.html#sec-huk-labs-quiz/lab-huk-fourier-gibbs' },
          { kind: 'İzlenecekler', label: 'K08 Video Sırası', href: '../homa3/izlenecekler/index.html#k8' }
        ]
      },
      {
        id: 'hm3-19',
        code: 'HM3-19',
        course: 'homa3',
        topic: 'hm3-k9',
        title: r`Olasılık Sınırları (Union Bound, Borel–Cantelli, Minimal \(|\Omega|\)), Sistem Güvenilirliği, Pólya & ★ Ziegenproblem`,
        teaser: r`\(\mathbb{P}(\bigcap A_i)\) alt sınırı, 1. Borel–Cantelli, keskin \(\mathbb{P}(A\cap B)\) aralığı, 2 vs 4 motor, Pólya Urne veya parametreli Monty Hall sorulduğunda.`,
        cue: r`Soruda <code>Vereinigungsabschätzung</code> / <code>Borel–Cantelli</code> (\(\limsup A_i\)), iki olayda keskin kesişim sınırları ve minimal <code>|\Omega|</code>, bağımsız bileşenli uçak/sistem güvenilirliği (<code>2 vs 4 Triebwerke</code>), <code>Pólyas Urne</code> veya sunucu parametreli <code>Ziegenproblem</code> (\(q\in[0,1]\)) geçiyorsa.`,
        keywords: ['Borel–Cantelli', r`Minimal \(|\Omega|\)`, '2 vs 4 Triebwerke', 'Pólya Urne', r`Ziegenproblem \(\frac{1}{1+q}\)`],
        steps: [
          r`<strong>Eşitsizlikler & Minimal \(|\Omega|\) (A33, B22):</strong> Birleşim için \(\mathbb{P}(\bigcup A_i) \le \sum \mathbb{P}(A_i)\), tümleyenle kesişim alt sınırı \(\mathbb{P}(\bigcap A_i) \ge 1 - \sum \mathbb{P}(A_i^c)\). \(\sum \mathbb{P}(A_i) < \infty \implies \mathbb{P}(\limsup A_i) = 0\). Keskin aralık: \(\max(0, \mathbb{P}(A)+\mathbb{P}(B)-1) \le \mathbb{P}(A\cap B) \le \min(\mathbb{P}(A),\mathbb{P}(B))\); kaç Venn atomu \(>0\) ise minimal \(|\Omega|\) o kadardır!`,
          r`<strong>Sistem Güvenilirliği (B23) & Pólya Urne (A35):</strong> Bağımsız \(n\) motorda arıza olasılığı \(\vartheta\) ile hayatta kalma polinomlarını kur (\(p_4 - p_2 = \vartheta^2(\vartheta-1)(3\vartheta-1) \implies 0 < \vartheta < \frac{1}{3}\) iken 4 motor üstün). Pólya'da \(\mathbb{P}(R_n) = \frac{r}{r+b}\) ispatını <strong>1. çekilişe koşullayarak</strong> (\(R_1\) ve \(R_1^c\)) tümevarımla yap!`,
          r`<strong>Parametreli ★ Ziegenproblem (Monty Hall):</strong> Sunucunun iki keçi arasında Kapı 2'yi açma olasılığı \(q\in[0,1]\) olsun. Bayes ile \(\mathbb{P}(A_3\mid M_2) = \frac{1\cdot\frac{1}{3}}{q\cdot\frac{1}{3} + 1\cdot\frac{1}{3}} = \frac{1}{1+q} \in [\frac{1}{2}, 1]\); \(q=\frac{1}{2}\) iken \(\frac{2}{3}\) ve \(q\) bilinmese bile değiştirme <strong>asla</strong> kalmaktan kötü değildir (\(\ge \frac{1}{2}\))!`
        ],
        formula: r`\[\mathbb{P}\!\left(\bigcap_{i=1}^{n} A_i\right) \ge 1 - \sum_{i=1}^{n}\mathbb{P}(A_i^c), \qquad p_4(\vartheta)-p_2(\vartheta) = \vartheta^2(\vartheta-1)(3\vartheta-1), \qquad \mathbb{P}(A_3 \mid M_2) = \frac{1}{1+q}\]`,
        trap: r`B23'te "4 motor her zaman 2 motordan güvenlidir" tuzağına düşme: \(\vartheta > \frac{1}{3}\) (çok güvenilmez motor) durumunda 2 motor daha güvenlidir! Pólya Urne'de \(\mathbb{P}(R_n) = \frac{r}{r+b}\) sabit kalır ama çekilişler <strong>bağımsız değildir</strong> (\(\mathbb{P}(R_1\mid R_2) = \frac{r+c}{r+b+c} > \frac{r}{r+b}\)).`,
        check: r`B23'te uç ve eşik değerleri dene: \(\vartheta=0 \Rightarrow p_4=p_2=1\), \(\vartheta=1 \Rightarrow 0\), \(\vartheta=\frac{1}{3} \Rightarrow p_4=p_2=\frac{8}{9}\). Ziegenproblem'de \(q=0 \Rightarrow 1\), \(q=\frac{1}{2} \Rightarrow \frac{2}{3}\), \(q=1 \Rightarrow \frac{1}{2}\).`,
        links: [
          { kind: 'Skript', label: 'Kap. 9.1–9.2 · σ-Algebra, Bayes & Bağımsızlık', href: '../homa3/index.html#sec-hm3-k9-grund' },
          { kind: 'Übung + KGÜ', label: 'Blatt 9 · A33–A35, B22–B23 & ★ Ziegenproblem', href: '../homa3/uebung-kgu/index.html#sec-huk-b9/auf-a33' },
          { kind: 'Lab 5', label: 'Canlı SVG Lab: Motor, Monty Hall & Pólya', href: '../homa3/uebung-kgu/index.html#sec-huk-labs-quiz/lab-huk-stochastik' },
          { kind: 'İzlenecekler', label: 'K09 Video Sırası', href: '../homa3/izlenecekler/index.html#k9' }
        ]
      },

      /* ======================================================================
         GET1 — GRUNDGEBIETE DER ELEKTROTECHNIK 1 (12 GERÇEK SORU TARZI)
         ====================================================================== */
      {
        id: 'get1-01',
        code: 'GET1-01',
        course: 'get1',
        topic: 'get1-complex',
        title: r`Kompleks Sayı Kartezyen ↔ Polar Dönüşümü ve 4-Bölge (Quadrant) Açısı`,
        teaser: r`\(\underline{z} = x + jy \leftrightarrow r e^{j\alpha}\) dönüşümünde özellikle \(x < 0\) (2. ve 3. bölge) faz açısı sorulduğunda.`,
        cue: r`Soruda Kartezyen form \(\underline{z} = x + jy\) verilip polar form \(r e^{j\alpha} = r\angle\alpha\) (veya tersi), Gauss düzleminde çizim ya da derece/radyan açı dönüşümü (G1 M1 F.1–28) isteniyorsa.`,
        keywords: [r`\(\underline{z} = x + jy = re^{j\alpha}\)`, '2. & 3. Quadrant', 'DEG vs RAD', 'Casio ▶r∠θ'],
        steps: [
          r`Reel kısım \(x\) ve sanal kısım \(y\) işaretlerine bakarak sayının Gauss düzlemindeki bölgesini (Q1–Q4) önce zihninde işaretle.`,
          r`Büyüklüğü \(r = |\underline{z}| = \sqrt{x^2+y^2}\) olarak hesapla. Açı için \(\alpha_0 = \tan^{-1}(y/x)\) al ve \(x < 0\) ise bölge düzeltmesi yap: Q2 (\(x<0, y>0\)) \(\Rightarrow \alpha_0 + 180^\circ\); Q3 (\(x<0, y<0\)) \(\Rightarrow \alpha_0 - 180^\circ\).`,
          r`Polar→Kartezyen yönünde \(x = r\cos\alpha\) ve \(y = r\sin\alpha\) yaz.`
        ],
        formula: r`\[r = \sqrt{x^2+y^2}, \qquad \alpha = \begin{cases}\tan^{-1}(y/x), & x > 0 \\ \tan^{-1}(y/x) + 180^\circ, & x < 0,\; y \ge 0 \\ \tan^{-1}(y/x) - 180^\circ, & x < 0,\; y < 0\end{cases}\]`,
        trap: r`Casio ekranının üstünde <strong><code>D</code> (DEG)</strong> mi <strong><code>R</code> (RAD)</strong> mi açık mutlaka kontrol et! \(\tan^{-1}(y/x)\) her zaman \((-90^\circ, +90^\circ)\) verir; \(x<0\) düzeltmesi yapmazsan \(180^\circ\) yanlış açı çıkar!`,
        check: r`Casio <code>MODE 2 (CMPLX)</code> içinde <code>SHIFT 2 → 3 (▶r∠θ)</code> 4 bölgeyi otomatik doğru bulur; çıkan \(x=r\cos\alpha, y=r\sin\alpha\) işaretlerini orijinal sayıyla karşılaştır.`,
        links: [
          { kind: 'Matematik M1', label: 'Komplexe Zahlen (G1 M1 · S.1–28)', href: '../get1/index.html#sec-complex' },
          { kind: 'Casio', label: 'Casio CMPLX Tuş Eğitmeni', href: '../get1/index.html#sec-casio' }
        ]
      },
      {
        id: 'get1-02',
        code: 'GET1-02',
        course: 'get1',
        topic: 'get1-complex',
        title: r`Kompleks Bölme, Eşlenik (\(\underline{z}^*\)), Üs Alma ve Dönen Fazör (Zeiger)`,
        teaser: r`Paydada kompleks sayı (\(\underline{z}_1/\underline{z}_2\)), yüksek kuvvet \(\underline{z}^n\) veya dönen fazör \(\underline{z}(t)=\hat{z}e^{j(\omega t+\varphi)}\) sorulduğunda.`,
        cue: r`Kompleks kesir sadeleştirme, eşlenik çarpımı \(\underline{z}\cdot\underline{z}^*\), yüksek üs \(\underline{z}^n\) veya zaman salınımı ile dönen fazör (<code>rotierender Zeiger</code>) ilişkisi istendiğinde.`,
        keywords: [r`Konjugiert komplex \(\underline{z}^*\)`, r`\(\underline{z}_1/\underline{z}_2\)`, r`\(r^n e^{jn\alpha}\)`, 'Rotierender Zeiger'],
        steps: [
          r`<strong>İşleme göre form seç:</strong> Toplama/çıkarma mutlaka <strong>Kartezyen</strong> formda (\(x+jy\)); çarpma, bölme ve üs alma mutlaka <strong>Polar</strong> formda (\(r e^{j\alpha}\)) yapılır!`,
          r`Kartezyen bölmede pay ve paydayı paydanın eşleniği \(\underline{z}_2^* = x_2 - j y_2\) ile çarp (payda saf reel \(x_2^2 + y_2^2\) olur).`,
          r`Polar çarpma/bölme/üs: büyüklükler çarpılır/bölünür/üssü alınır, açılar toplanır/çıkarılır/\(n\) ile çarpılır. Dönen fazörde gerçek salınım \(x(t) = \operatorname{Re}\{\hat{z}e^{j(\omega t+\varphi)}\} = \hat{z}\cos(\omega t+\varphi)\).`
        ],
        formula: r`\[\frac{\underline{z}_1}{\underline{z}_2} = \frac{\underline{z}_1\,\underline{z}_2^*}{x_2^2+y_2^2} = \frac{r_1}{r_2}\,e^{j(\alpha_1-\alpha_2)}, \qquad \underline{z}^n = r^n\,e^{jn\alpha}\]`,
        trap: r`\(j^2 = -1\) olduğundan \((x+jy)(x-jy) = x^2 \mathbf{+} y^2\) (eksi değil artı!) çıkar. Eşlenikte polar açının işareti döner (\(r e^{-j\alpha}\)), büyüklük \(r\) daima pozitiftir.`,
        check: r`Bölme sonucunu payda \(\underline{z}_2\) ile geri çarpıp \(\underline{z}_1\)'i bulduğunu kontrol et veya Casio <code>MODE 2</code> kesir tuşuyla saniyede doğrula.`,
        links: [
          { kind: 'Matematik M1', label: 'Komplexe Zahlen & Örnekler 1–3', href: '../get1/index.html#sec-complex' },
          { kind: 'Karşılaştırma', label: 'Kartezyen ↔ Polar Karar Tablosu', href: '../get1/index.html#sec-compare' }
        ]
      },
      {
        id: 'get1-03',
        code: 'GET1-03',
        course: 'get1',
        topic: 'get1-linalg',
        title: r`Vektör Boyu, Birim Vektör, Skalarprodukt (Dik/Açı) & Kreuzprodukt (\(\mathbb{R}^3\))`,
        teaser: r`İki vektör arası açı, diklik/paralellik testi, birim vektör \(\vec{e}_v\) veya 3B dik vektör (\(\vec{a}\times\vec{b}\)) sorulduğunda.`,
        cue: r`Soruda \(\vec{a}, \vec{b}\) vektörlerinin uzunluğu \(|\vec{v}|\), birim vektörü \(\vec{e}_v\), aralarındaki açı \(\varphi\), ortogonallik kontrolü veya <code>Kreuzprodukt</code> (alan / dik normal) isteniyorsa (G1 M2 S.1–17, 36).`,
        keywords: [r`\(\vec{e}_v = \vec{v}/|\vec{v}|\)`, 'Skalarprodukt', r`Kreuzprodukt (\(\mathbb{R}^3\))`, r`Orthogonal \(\iff 0\)`],
        steps: [
          r`Uzunluk \(|\vec{v}| = \sqrt{\sum v_i^2}\) ve birim vektör \(\vec{e}_v = \frac{\vec{v}}{|\vec{v}|}\) hesapla.`,
          r`<strong>Açı veya diklik testi:</strong> Skalarprodukt \(\vec{a}\cdot\vec{b} = \sum a_i b_i\) hesapla; \(\vec{a}\cdot\vec{b} = 0 \iff \vec{a}\perp\vec{b}\) (\(90^\circ\)). Açı için \(\cos\varphi = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}||\vec{b}|}\).`,
          r`<strong>Hem \(\vec{a}\) hem \(\vec{b}\)'ye dik 3B vektör (veya paralelkenar alanı):</strong> Yalnızca \(\mathbb{R}^3\)'te \(\vec{c} = \vec{a}\times\vec{b} = (a_2 b_3 - a_3 b_2,\; a_3 b_1 - a_1 b_3,\; a_1 b_2 - a_2 b_1)^\top\) hesapla; alan \(|\vec{a}\times\vec{b}|\).`
        ],
        formula: r`\[\cos\varphi = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}|\,|\vec{b}|}, \qquad \vec{a}\cdot\vec{b}=0 \iff \vec{a}\perp\vec{b}, \qquad \vec{a}\times\vec{b} = -(\vec{b}\times\vec{a})\]`,
        trap: r`Skalarprodukt <strong>bir sayı</strong>, Kreuzprodukt ise <strong>yalnızca \(\mathbb{R}^3\)'te tanımlı bir vektördür</strong> ve antisimetriktir (\(\vec{a}\times\vec{b} = -\vec{b}\times\vec{a}\))! Paralel vektörlerde Kreuzprodukt \(\vec{0}\), dik vektörlerde Skalarprodukt \(0\)'dır.`,
        check: r`Bulduğun \(\vec{c} = \vec{a}\times\vec{b}\) vektörü için \(\vec{c}\cdot\vec{a} = 0\) ve \(\vec{c}\cdot\vec{b} = 0\) sağlamasını yap; Casio <code>MODE 8 (VECTOR)</code> ile doğrula.`,
        links: [
          { kind: 'Matematik M2A', label: 'Lineare Algebra I · Vektoren', href: '../get1/index.html#sec-linalg-vec' },
          { kind: 'Karşılaştırma', label: 'Skalarprodukt ↔ Kreuzprodukt', href: '../get1/index.html#sec-compare' }
        ]
      },
      {
        id: 'get1-04',
        code: 'GET1-04',
        course: 'get1',
        topic: 'get1-linalg',
        title: r`Matris Çarpımı (Falk Şeması) & Determinant (\(2\times 2\), \(3\times 3\) Sarrus vs \(4\times 4\) Laplace)`,
        teaser: r`Matris çarpımı boyutu/sırası, \(3\times 3\) Sarrus veya \(4\times 4\) Laplace açılımıyla determinant ve terslenebilirlik sorulduğunda.`,
        cue: r`Matris çarpımı \(A\cdot B\) (<code>Falksches Schema</code>), \(\det(A)\) hesabı (\(2\times 2\), \(3\times 3\), \(4\times 4\)) veya matrisin terslenebilir/singüler olup olmadığı sorulduğunda (G1 M2 S.18–41).`,
        keywords: ['Falksches Schema', r`\((m\times n)\cdot(n\times p)\)`, r`Sarrus (Sadece \(3\times 3\))`, 'Laplace-Entwicklung', r`\(\det A \neq 0\)`],
        steps: [
          r`<strong>Matris çarpımı:</strong> Önce iç boyutları kontrol et: \((m\times n)\cdot(n\times p) = (m\times p)\). Sol alt kısma \(A\), sağ üst kısma \(B\) yazarak Falk şemasında satır \(\times\) sütun doldur.`,
          r`<strong>Determinant:</strong> \(2\times 2\)'de \(ad-bc\); \(3\times 3\)'te Sarrus kuralı (veya sıfırı çok satırdan Laplace); <strong>\(4\times 4\) ve üstünde daima Laplace açılımı</strong>!`,
          r`Laplace açılımında <strong>en çok \(0\) içeren satır veya sütunu</strong> seç ve satranç işaret kuralıyla \((-1)^{i+j}\) alt determinantları topla; \(\det A \neq 0 \iff A^{-1}\) vardır.`
        ],
        formula: r`\[\det\begin{pmatrix}a & b\\c & d\end{pmatrix} = ad - bc, \qquad \det(A) = \sum_{j=1}^{n}(-1)^{i+j}\,a_{ij}\,\det(A_{ij})\]`,
        trap: r`<strong>Sarrus kuralı \(4\times 4\)'te KESİNLİKLE ÇALIŞMAZ!</strong> Matris çarpımı değişmeli değildir (\(A B \neq B A\)); sütun vektör sağdan (\(A\vec{x}\)), satır vektör soldan (\(\vec{x}^\top A\)) çarpılır.`,
        check: r`\(2\times 2\) ve \(3\times 3\) için Casio <code>MODE 6 (MATRIX)</code> → <code>SHIFT 4 → 7 (det)</code> ile doğrula; \(4\times 4\) Laplace'ta satır/sütun işaret şablonunu (\(+ - + -\)) iki kez kontrol et.`,
        links: [
          { kind: 'Matematik M2B', label: 'Lineare Algebra II · Matrizen & Det', href: '../get1/index.html#sec-linalg-mat' }
        ]
      },
      {
        id: 'get1-05',
        code: 'GET1-05',
        course: 'get1',
        topic: 'get1-linalg',
        title: r`\(3\times 3\) / \(4\times 4\) Denklem Sistemi ve Matris Tersleme (Gauß-Jordan + Casio 3×3 İndirgeme)`,
        teaser: r`Lineer denklem sistemi \(A\vec{x}=\vec{b}\) çözümü veya \(A^{-1}\) ters matrisi (özellikle \(4\times 4\) G1 Z1!) sorulduğunda.`,
        cue: r`Soruda \(3\times 3\) veya \(4\times 4\) lineer denklem sistemi (ör. çevre/düğüm denklemleri), <code>Gauß-Jordan</code> eliminasyonu ya da \((A \mid E) \to (E \mid A^{-1})\) matris tersleme istendiğinde.`,
        keywords: ['Gauß-Jordan', r`\((A\mid E)\to(E\mid A^{-1})\)`, 'Casio 3×3 Limiti', r`Probe \(A\cdot A^{-1}=E\)`],
        steps: [
          r`<strong>\(3\times 3\) sistemde:</strong> Doğrudan Casio <code>MODE 5 → 2</code> (EQN) ile kontrol et; elle çözüm istendiyse \((A\mid \vec{b})\) genişletilmiş matrisini kur.`,
          r`<strong>\(4\times 4\) sistemde (Casio limiti!):</strong> Casio en fazla \(3\times 3\) çözer! Önce en az terimli (en çok \(0\)'lı) denklemden 1 bilinmeyeni elle çekip diğer 3 denkleme yerleştirerek \(3\times 3\)'e indir, ya da sütun sütun pivotları \(1\) yapıp alt/üstünü sıfırla (Gauß-Jordan).`,
          r`<strong>Matris tersleme:</strong> \(2\times 2\)'de \(A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d & -b\\-c & a\end{pmatrix}\); \(3\times 3\)'te \((A\mid E)\) üzerine satır işlemleriyle sol tarafı \(E\)'ye çevir.`
        ],
        formula: r`\[(A \mid \vec{b}) \xrightarrow{\;\text{Gauß-Jordan}\;} (E \mid \vec{x}), \qquad (A \mid E) \xrightarrow{\;\text{Gauß-Jordan}\;} (E \mid A^{-1})\]`,
        trap: r`Casio <code>fx-991ES Plus 2nd Ed.</code> \(4\times 4\) matris veya \(4\) bilinmeyenli sistem ÇÖZMEZ! Ayrıca bir satırı başka satıra eklerken sağ taraftaki \(\vec{b}\) / \(E\) sütununa aynı işlemi uygulamayı unutma.`,
        check: r`Daima <strong>Probe (Sağlama)</strong> yap: bulduğun \(\vec{x}\)'i orijinal tüm denklemlere koy; matris tersinde Falk şemasıyla \(A\cdot A^{-1} = E\) (birim matris) çıktığını doğrula.`,
        links: [
          { kind: 'Matematik M2C', label: 'Lineare Algebra III · Gauß-Jordan (Z1+M2)', href: '../get1/index.html#sec-linalg-gauss' },
          { kind: 'Pratik', label: 'Ekstra Matematik LSK Soruları', href: '../get1/index.html#sec-extra-math' }
        ]
      },
      {
        id: 'get1-06',
        code: 'GET1-06',
        course: 'get1',
        topic: 'get1-si-pot',
        title: r`SI Önekleri, Birim Hesabı (\(\text{Mg}\), \(\text{m}^{-3}\leftrightarrow\text{cm}^{-3}\)) ve Elektroteknik Dili`,
        teaser: r`SI birim türetme, önek dönüştürme, boyutsuz oranlar, toplanabilirlik kontrolü veya doğru Almanca fiil (<code>fließt durch</code> / <code>fällt ab</code>) sorulduğunda.`,
        cue: r`Soruda SI temel birimleri (\(\text{kg, m, s, A}\)), önekler (\(\text{p, n, }\mu\text{, m, k, M, G}\)), \(\text{Mg}\), \(\text{m}^{-3}\leftrightarrow\text{cm}^{-3}\), farklı birimlerin toplamı veya <code>Termini Technici</code> (Aufgabe 1–3) varsa.`,
        keywords: ['SI-Einheiten', r`\(1\,\text{Mg}=10^3\,\text{kg}\)`, r`\(1\,\text{m}^{-3}=10^{-6}\,\text{cm}^{-3}\)`, 'Boyutsuz Oran', 'Termini Technici'],
        steps: [
          r`Tüm önekleri \(10\)'un kuvvetlerine aç (\(\text{G}=10^9, \text{M}=10^6, \text{k}=10^3, \text{m}=10^{-3}, \mu=10^{-6}, \text{n}=10^{-9}, \text{p}=10^{-12}\)).`,
          r`<strong>Kuvvetli/ters birimlerde üssü öneke de uygula:</strong> \(1\,\text{m} = 10^2\,\text{cm} \implies 1\,\text{m}^3 = 10^6\,\text{cm}^3 \implies 1\,\text{m}^{-3} = 10^{-6}\,\text{cm}^{-3}\).`,
          r`Toplama/çıkarma varsa önce iki terimin SI temel birimlerinin <strong>birebir aynı</strong> olduğunu kontrol et (değilse "toplanamaz" yaz!). Oranda birimler sadeleşiyorsa sonuç boyutsuz saf sayıdır.`
        ],
        formula: r`\[1\,\text{V} = 1\,\frac{\text{kg}\cdot\text{m}^2}{\text{A}\cdot\text{s}^3}, \qquad 1\,\Omega = \frac{\text{V}}{\text{A}}, \qquad \frac{1\,\text{kV}}{5\,\text{nV}} = 2\cdot 10^{11}\;(\text{birimsiz!})\]`,
        trap: r`\(1\,\text{Mg} = 10^6\,\text{g} = \mathbf{10^3\,\text{kg}}\) (\(\text{kg}\) zaten \(10^3\,\text{g}\) içerir)! \(\frac{1\,\text{kV}}{5\,\text{nV}}\) için <code>200 G</code> YAZILMAZ (birim yoksa önek de yazılmaz!). Ayrıca <em>Strom fließt <u>durch</u></em>, <em>Spannung fällt <u>über</u> ab</em> — "Stromabfall / Stromspannung" yasaktır!`,
        check: r`\(10^{22}\,\text{m}^{-3}\) daha küçük hacim olan \(1\,\text{cm}^3\) içinde daha AZ parçacık demektir (\(10^{16}\,\text{cm}^{-3}\)) — fiziksel sezgiyle çarpma/bölme yönünü doğrula.`,
        links: [
          { kind: 'ET1 Kap. 02', label: 'SI-Einheiten & Termini (Aufgabe 1–3)', href: '../get1/index.html#sec-et-kap2' }
        ]
      },
      {
        id: 'get1-07',
        code: 'GET1-07',
        course: 'get1',
        topic: 'get1-si-pot',
        title: r`Elektrik Alanı, Düğüm Potansiyeli \(\Phi_A\) ve Gerilim Oku \(U_{AB} = \Phi_A - \Phi_B\)`,
        teaser: r`Masse (\(\Phi_0=0\)) düğümüne göre potansiyeller, \(U_{AB}\) yön işareti veya ideal kaynağa paralel yük etkisi sorulduğunda.`,
        cue: r`Devrede toprak / <code>Masse</code> (\(\Phi_0=0\,\text{V}\)) referansı, düğüm potansiyelleri \(\Phi_A, \Phi_B\), ok yönlü gerilimler \(U_{AB}\), anahtarlı potansiyel sorusu veya düzgün alan \(E=U/d\) varsa (Aufgabe 4–7).`,
        keywords: [r`\(U_{AB}=\Phi_A-\Phi_B\)`, r`Masse (\(\Phi_0=0\))`, 'DIN 40110 Gerilim Oku', r`\(E=U/d\)`],
        steps: [
          r`Önce devredeki toprak / Masse düğümünü \(\Phi_0 = 0\,\text{V}\) işaretle (birden fazla toprak sembolü varsa hepsi aynı düğümdür).`,
          r`RWTH/DIN 40110 ok kuralını uygula: \(U_{AB}\) oku \(A\)'dan (\(+\)) \(B\)'ye (\(-\)) gider \(\implies U_{AB} = \Phi_A - \Phi_B\). Ok ucuna doğru yürürken potansiyel azalır (\(-U\)), kuyruğuna doğru artar (\(+U\)).`,
          r`Düğüm potansiyellerini Masse'den adım adım toplayarak bul; istenen iki nokta arasındaki gerilimi \(U_{XY} = \Phi_X - \Phi_Y\) farkıyla yaz.`
        ],
        formula: r`\[U_{AB} = \Phi_A - \Phi_B = -U_{BA}, \qquad E = \frac{U}{d}, \qquad \vec{F} = q\cdot\vec{E}\]`,
        trap: r`İdeal gerilim kaynağının uçlarına paralel direnç bağlamak (Aufgabe 6.4) diğer kollardaki gerilimleri ve potansiyelleri <strong>HİÇ DEĞİŞTİRMEZ</strong>! Elektron (\(q = -e\)) üzerine etkiyen kuvvet \(\vec{F}=-e\vec{E}\) alanla <strong>zıt</strong> yöndedir (+ plakaya doğru).`,
        check: r`Her kapalı gözde KVL (\(\sum U = 0\)) kontrolü yap: \(U_{AB} + U_{BC} + U_{CA} = (\Phi_A-\Phi_B)+(\Phi_B-\Phi_C)+(\Phi_C-\Phi_A) = 0\) mutlaka tutmalıdır.`,
        links: [
          { kind: 'ET1 Kap. 03', label: 'Feld, Potential & Teiler (Aufgabe 4–7)', href: '../get1/index.html#sec-et-kap3' }
        ]
      },
      {
        id: 'get1-08',
        code: 'GET1-08',
        course: 'get1',
        topic: 'get1-cap',
        title: r`Plaka Kondansatör, Seri/Paralel Sığa Ağı & DC Şarj Dinamiği (\(t=0^+\), \(t\to\infty\), Sabit Akım)`,
        teaser: r`\(C=\varepsilon_0\varepsilon_r A/d\), seri/paralel kondansatör eşdeğeri, enerji \(W_C\) veya RC / sabit akımlı şarj eğrisi sorulduğunda.`,
        cue: r`Plaka kondansatör geometrisi (MOSFET/priz, Aufgabe 8), seri-paralel sığa ağı, <code>t = 0⁺</code> / <code>nach sehr langer Zeit</code> (stationärer Endzustand) veya sabit akım kaynağıyla şarj sorusu geldiğinde (Aufgabe 8–9).`,
        keywords: [r`\(C=\varepsilon_0\varepsilon_r\frac{A}{d}\)`, 'Seri/Paralel TERS Kural', r`\(t=0^+\) Kurzschluss`, r`\(t\to\infty\) Leerlauf`, r`\(\tau=R_{\text{ers}}C\)`],
        steps: [
          r`<strong>Geometri & Enerji:</strong> \(C = \varepsilon_0\varepsilon_r\frac{A}{d}\) (\(\varepsilon_0 \approx 8{,}854\cdot 10^{-12}\,\text{F/m}\)), \(Q = C\cdot U\), \(W_C = \frac{1}{2}CU^2 = \frac{Q^2}{2C}\).`,
          r`<strong>Sığa ağı (direncin TAM TERSİ!):</strong> Paralel kondansatörler toplanır (\(C_{\text{par}} = C_1 + C_2\)); seri kondansatörler ters toplanır (\(\frac{1}{C_{\text{ser}}} = \frac{1}{C_1} + \frac{1}{C_2}\)).`,
          r`<strong>DC dinamik:</strong> Gerilim kaynağı + \(R\) ile boş \(C\): \(t=0^+\) anında kısa devre (\(U_C=0\)), \(t\to\infty\) anında açık devre (\(I_C=0\)), \(u_C(t)=U_{\text{end}}(1-e^{-t/\tau})\), \(\tau=R_{\text{ers}}C\). Sabit akım kaynağı \(I\) ile şarjda ise eksponansiyel değil <strong>doğrusal</strong> artar: \(u_C(t) = \frac{I}{C}t\).`
        ],
        formula: r`\[C_{\text{par}} = C_1 + C_2, \qquad C_{\text{ser}} = \frac{C_1 C_2}{C_1+C_2}, \qquad i_C = C\frac{du_C}{dt}, \qquad \tau = R_{\text{ers}}\cdot C\]`,
        trap: r`Kondansatörde seri/paralel kuralını dirençle karıştırmak en yaygın hatadır! Ayrıca sabit akım kaynağıyla şarj sorusunda (Aufgabe 9.6) \(\tau\) ve \(e^{-t/\tau}\) yoktur — gerilim düz rampa çizer.`,
        check: r`Tahmin kontrolü (Aufgabe 9.4): seride eşdeğer sığa en küçük \(C\)'den bile küçüktür; paralelde en büyük \(C\) baskındır. \(t=5\tau\)'da şarjın \(\approx \%99{,}3\)'ü doludur.`,
        links: [
          { kind: 'ET1 Kap. 04', label: 'Kondensatoren & RC (Aufgabe 8–9)', href: '../get1/index.html#sec-et-kap4' },
          { kind: 'Karşılaştırma', label: 'R ↔ G ↔ C & Dinamik Tablosu', href: '../get1/index.html#sec-compare' }
        ]
      },
      {
        id: 'get1-09',
        code: 'GET1-09',
        course: 'get1',
        topic: 'get1-net',
        title: r`VZS / EZS İşaret Sistemi, Güç \(P=U\cdot I\), LED Ön Direnci (E12) & Malzeme Direnci`,
        teaser: r`Elemanın güç harcayıp üretmediğini belirleme, LED seri direnci + E12 seçimi, akü şarjı veya \(R=\rho L/A\) sorulduğunda.`,
        cue: r`Devrede <code>VZS / EZS</code> okları verilip güç yönü soruluyorsa, akü şarjı / drift hızı \(v_D\), LED ön direnci <code>Vorwiderstand</code> + <code>E12-Reihe</code> + güç kaybı, renk kodu ya da kablo direnci \(R=\rho\frac{L}{A}\) varsa (Aufgabe 10–12).`,
        keywords: ['VZS (Aynı Yön)', 'EZS (Zıt Yön)', r`\(R_v = \frac{U_{\text{ges}}-U_F}{I_F}\)`, 'E12 Üst Değer', r`\(R=\rho\frac{L}{A}\)`],
        steps: [
          r`<strong>VZS vs EZS:</strong> Pasif elemanda \(U\) ve \(I\) okları aynı yöndeyse VZS (\(U = +R I\), \(P=UI>0\) güç harcar); kaynakta zıt yöndeyse EZS (\(P=UI>0\) güç üretir). \(P < 0\) çıkarsa eleman zıt roldedir (ör. şarj olan akü).`,
          r`<strong>LED ön direnci (E12):</strong> \(R_v = \frac{U_{\text{ges}} - U_F}{I_F}\) hesapla. Değer E12 serisinde yoksa LED'den fazla akım geçip yanmaması için daima bir <strong>ÜST</strong> E12 değerini seç!`,
          r`<strong>Güç & kablo kontrolü:</strong> Seçilen dirençte harcanan gücü \(P_{R_v} = U_{R_v}\cdot I_F = I_F^2 R_v\) ile hesapla (standart \(0{,}25\,\text{W}\) direnç dayanır mı?). İletken sorusunda \(R = \rho\frac{L}{A} = \frac{L}{\kappa A}\) ve \(J = \frac{I}{A}\) kullan.`
        ],
        formula: r`\[R_v = \frac{U_{\text{ges}} - U_F}{I_F}, \qquad P = U\cdot I = I^2 R = \frac{U^2}{R}, \qquad R = \rho\frac{L}{A}\]`,
        trap: r`LED ön direncinde alt E12 değerini seçmek akımı artırıp LED'i yakar! Yüksek akımlı LED'lerde (Aufgabe 12.6, \(3\,\text{A}\)) ön dirençte \(26{,}1\,\text{W}\) ısı açığa çıkar — normal direnç kullanılamaz. Ayrıca anahtar kapanınca akım drift hızıyla değil <strong>anında</strong> başlar.`,
        check: r`Seçtiğin üst E12 direnciyle gerçek akımı \(I_{\text{real}} = \frac{U_{\text{ges}}-U_F}{R_{\text{E12}}}\) tekrar hesapla: \(I_{\text{real}} \le I_{F,\max}\) olmalı.`,
        links: [
          { kind: 'ET1 Kap. 05A', label: 'Akku, VZS/EZS & Widerstände (A.10–12)', href: '../get1/index.html#sec-et-kap5a' },
          { kind: 'Karşılaştırma', label: 'VZS ↔ EZS Karşılaştırma', href: '../get1/index.html#sec-compare' }
        ]
      },
      {
        id: 'get1-10',
        code: 'GET1-10',
        course: 'get1',
        topic: 'get1-net',
        title: r`Karmaşık Direnç Ağında Düğüm Boyama, Kısa Devre Eleme & \(R_{\text{ges}}\)`,
        teaser: r`Çapraz/karışık telli direnç ağında seri-paralel görünmüyorsa veya toplam direnç \(R_{\text{ges}}\) sorulduğunda.`,
        cue: r`Çok sayıda direnç ve çapraz düz tellerle çizilmiş bir ağ (Aufgabe 13.1–13.5, 17.3 gibi) verilip \(R_{\text{ges}}\) / \(R_{AB}\) eşdeğer direnci istendiğinde.`,
        keywords: ['Knotenfärbung (Düğüm Boyama)', 'Kurzschluss Eleme', r`\(R_{\text{ser}}=R_1+R_2\)`, r`\(R_{\text{par}}=(R_1^{-1}+R_2^{-1})^{-1}\)`],
        steps: [
          r`<strong>Düğüm boyama yap:</strong> Düz bir telle (arada eleman olmadan) birbirine bağlı tüm noktaları aynı harf/renk ile etiketle (\(A, B, C, \dots\)).`,
          r`<strong>Kısa devreleri sil:</strong> İki ucu <strong>aynı düğüm harfine</strong> değen dirençlerin üzerinden akım geçmez (kısa devre!) — onları hemen çizip devreden çıkar (Aufgabe 13.5'te \(7\,\text{k}\Omega\)).`,
          r`Kalan dirençleri düğüm harflerine göre temiz bir seri-paralel şemaya yeniden çiz; içten dışa adım adım birleştir (paralelde \(R_{\text{ges}} = (R_1^{-1} + R_2^{-1} + \dots)^{-1}\)).`
        ],
        formula: r`\[R_{\text{ser}} = \sum_i R_i, \qquad R_{\text{par}} = \left(\sum_i R_i^{-1}\right)^{-1}, \qquad R_1 \parallel R_2 = \frac{R_1 R_2}{R_1+R_2}\]`,
        trap: r`Çizimde yan yana duran iki direnç her zaman seri, üst üste duran iki direnç her zaman paralel değildir — düğüm harfleri aynı çifti paylaşıyorsa paralel, arada yalnızca 2 dallı düğüm varsa seridir!`,
        check: r`Paralel bileşke daima en küçük dirençten daha küçük, seri bileşke daima en büyük dirençten daha büyüktür. Casio'da 3 paralel direnci <code>(R₁⁻¹ + R₂⁻¹ + R₃⁻¹)⁻¹</code> tek satırda doğrula.`,
        links: [
          { kind: 'ET1 Kap. 05B', label: 'Reihen-Parallel & Ladeschaltung (A.13–14)', href: '../get1/index.html#sec-et-kap5b' },
          { kind: 'Casio', label: 'Casio x⁻¹ Paralel Kısayolu', href: '../get1/index.html#sec-casio' }
        ]
      },
      {
        id: 'get1-11',
        code: 'GET1-11',
        course: 'get1',
        topic: 'get1-net',
        title: r`Yüksüz / Yüklü Gerilim Bölücü ve Akım Bölücü (ve Kaynaklı Kolda İstisnası)`,
        teaser: r`Spannungsteiler (\(U_2\)) veya Stromteiler (\(I_1\)) sorulduğunda — özellikle yüklü bölücüde ve paralel kolda kaynak varken.`,
        cue: r`Seri dirençlerde çıkış gerilimi (<code>unbelasteter / belasteter Spannungsteiler</code>), paralel kollarda akım paylaşımı (<code>Stromteiler</code>) veya anahtar konumuna göre değişen 6 dirençli ağ sorulduğunda (Aufgabe 6, 15, 16).`,
        keywords: ['Spannungsteiler', r`Belastet (\(R_2 \parallel R_L\))`, 'Stromteiler (Ters Orantı)', 'Kaynaklı Kol Tuzağı (A.15.2)'],
        steps: [
          r`<strong>Gerilim bölücü (seri):</strong> Çıkış boşsa (yüksüz) \(U_2 = U_0\frac{R_2}{R_1+R_2}\). Çıkışa \(R_L\) yükü bağlıysa önce \(R_{2L} = R_2 \parallel R_L\) birleştir, sonra \(U_2 = U_0\frac{R_{2L}}{R_1+R_{2L}}\) yaz.`,
          r`<strong>Akım bölücü (paralel, KAYNAKSIZ kollar):</strong> Toplam akım \(I_0\) yalnızca saf direnç kollarına bölünüyorsa \(I_1 = I_0\frac{R_2}{R_1+R_2} = I_0\frac{G_1}{G_1+G_2}\) (ters direnç oranı!).`,
          r`<strong>İstisna kontrolü:</strong> Paralel kollardan birinde gerilim kaynağı varsa (Aufgabe 15.2) akım bölücüyü <strong>DURDUR</strong> — düğüm potansiyeli \(\Phi_K\) + KCL (\(\sum I = 0\)) ile çöz!`
        ],
        formula: r`\[U_2 = U_0\frac{R_2 \parallel R_L}{R_1 + (R_2 \parallel R_L)}, \qquad I_1 = I_0\frac{R_2}{R_1+R_2}\;(\text{yalnızca saf direnç kollarında!})\]`,
        trap: r`Gerilim bölücüde <strong>kendi direnci</strong> paya, akım bölücüde <strong>karşı direnç</strong> paya yazılır! Yüklü gerilim bölücüde \(U_2\) daima yüksüz halden küçüktür. Kolda kaynak varken Stromteiler yazmak tamamen yanlıştır.`,
        check: r`Akım bölücüde küçük dirençten BÜYÜK akım geçmeli ve \(I_1 + I_2 = I_0\) tutmalı; gerilim bölücüde büyük dirençte BÜYÜK gerilim düşmeli ve \(U_1 + U_2 = U_0\) tutmalı.`,
        links: [
          { kind: 'ET1 Kap. 05C', label: 'Strom-/Spannungsteiler (Aufgabe 15–16)', href: '../get1/index.html#sec-et-kap5c' },
          { kind: 'ET1 Kap. 03', label: 'Aufgabe 6 (Yüklü Gerilim Bölücü)', href: '../get1/index.html#sec-et-kap3' }
        ]
      },
      {
        id: 'get1-12',
        code: 'GET1-12',
        course: 'get1',
        topic: 'get1-net',
        title: r`İdeal Kaynaklar, Ölçü Aletleri, Ağaç–Kiriş (Baum/Sehne) & Çift Toprak Kesit Analizi`,
        teaser: r`İdeal kaynak/ölçü aleti kuralları, sistematik ağ denklem sayısı (\(k-1\), \(z-k+1\)) veya çift topraklı devrede kesit (Hüllfläche) sorulduğunda.`,
        cue: r`İdeal \(U_0 / I_0\) kaynağı, Amperemeter/Voltmeter yerleşimi, <code>vollständiger Baum / Sehne</code> (8 spanning tree, Aufgabe 14) veya iki toprak sembollü düğüm/göz analizi (Aufgabe 17–18) sorulduğunda.`,
        keywords: ['Ideale Quelle', 'Amperemeter / Voltmeter', r`Baum (\(k-1\)) & Sehne`, 'Hüllfläche / Çift Toprak'],
        steps: [
          r`<strong>İdeal kaynak & ölçü aleti:</strong> \(U_0\) (\(R_i=0\), kısa devre yasak!), \(I_0\) (\(R_i\to\infty\), açık devre yasak!). Amperemeter daima <strong>SERİ</strong> (\(R_A=0\)), Voltmeter daima <strong>PARALEL</strong> (\(R_V\to\infty\)) bağlanır.`,
          r`<strong>Sistematik ağ analizi (Baum/Sehne):</strong> \(k\) düğüm ve \(z\) dal say. Döngüsüz tam ağaç (Baum) tam \(k-1\) daldan oluşur; kalan \(m = z - k + 1\) kiriş (Sehne) bağımsız gözleri (KVL), düğümler ise \(k-1\) bağımsız KCL denklemini verir.`,
          r`<strong>Çift toprak & kesit (Hüllfläche):</strong> Devredeki tüm toprak (\(\nabla\)) noktalarını tek ortak düğüm kabul et; devreyi ikiye bölen kapalı bir kesit (Hüllfläche) çizip kesiti geçen akımların toplamını sıfıra eşitle (\(\sum I_{\text{kesit}} = 0\)).`
        ],
        formula: r`\[n_{\text{KCL}} = k - 1, \qquad n_{\text{KVL}} = z - (k - 1) = z - k + 1, \qquad n_{\text{toplam}} = (k-1)+(z-k+1) = z\]`,
        trap: r`İdeal \(U_0 = 0\,\text{V}\) düz tel (Kurzschluss), ideal \(I_0 = 0\,\text{A}\) kopuk teldir (Leerlauf)! İki farklı yere çizilen toprak sembolü arasındaki akımı unutmak (Aufgabe 18) KCL dengesini bozar — ikisi görünmez bir telle bağlıdır!`,
        check: r`Ağacın \(k\) düğümün hepsine ulaştığını ve hiç kapalı döngü içermediğini kontrol et; bulunan tüm dal akımlarıyla her düğümde KCL ve her gözde KVL'yi doğrula.`,
        links: [
          { kind: 'ET1 Kap. 05D', label: 'Quellen, Messgeräte & Maschen (A.17–18)', href: '../get1/index.html#sec-et-kap5d' },
          { kind: 'ET1 Kap. 05B', label: 'Aufgabe 14 (8 Spanning Tree)', href: '../get1/index.html#sec-et-kap5b' }
        ]
      }
    ]
  };
})(window);
