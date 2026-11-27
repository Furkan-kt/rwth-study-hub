window.SECTIONS = window.SECTIONS || {};

/* ============================================================================
   SECTION 17: CASIO HIZLI KART, 10 ÇÖZÜMLÜ KLASİK & CANLI ÜRETEÇ (V01–V08)
============================================================================ */
window.SECTIONS['sec-et3-practice'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">🧮 Casio fx-991ES Plus 2nd Edition (10 Senaryo)</span>
    <span class="hero-tag">📝 14 Adım Adım Klasik Sınav Problemi (V01–V12)</span>
    <span class="hero-tag">🎲 11 Kalıplı Canlı Rastgele Soru Üreteci</span>
  </div>
  <h1>Pratik Kampı: Casio Rehberi, 14 Tam Çözüm &amp; Rastgele Soru Üreteci</h1>
  <p>Sadece konu okumak yetmez — şimdi kalemi eline alma vakti! Aşağıda önce <strong>Casio fx-991ES Plus 2nd Ed.</strong> canlı simülatörüne hızlı geçiş kartını, ardından V01'den V12'ye kadar tüm 14.01.2027 LSK konularına yayılan <strong>14 klasik sınav sorusunu</strong> (<span class="de-term" data-tr="Adım Adım Çözüm Rehberi">Stepper</span>), en altta ise <strong>11 farklı kalıptan sınırsız sayı üreten canlı soru üretecini</strong> bulacaksın.</p>
</div>

<!-- CASIO CHEAT SHEET + JUMP TO SIMULATOR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🧮 Casio fx-991ES Plus 2nd Edition — ET3 Süper Kısayol Kartı</div>
      <div style="font-size:13px;color:var(--text-muted)">LSK (14 Ocak) ve Asıl Sınavda (17 Mart) izinli tek hesap makinesi için altın tuşlar</div>
    </div>
    <span class="slide-badge">CASIO SERBEST</span>
  </div>

  <div class="casio-tip callout casio">
    <div class="callout-title">⚠️ İlk 5 Saniye Kontrolü: <code>R</code> (Radyan) vs <code>D</code> (Derece) + Görsel Simülatör</div>
    ET3'te faz grafiği \(\varphi(f) \in (-\pi, \pi]\) radyan ve \(\cos(2\pi Ft)\), \(\operatorname{si}(\pi Tf)\) hep <strong>Radyan (<code>R</code>)</strong> ister (<span class="key shift">SHIFT</span> <span class="key mode">MODE</span> <span class="key">4</span>)! Sadece derece (\(^\circ\)) sorulduğunda <code>3:Deg</code> yap. Hangi tuşa basacağını canlı görmek için simülatörü aç:
    <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" class="btn primary" onclick="openCasioScenario(0)">🧮 Casio Simülatörünü Canlı Başlat (H(f)) →</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(1)">▶ 4-Bölge Pol()</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(2)">▶ EQN Kök Bulma</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(3)">▶ CALC Zuhalte</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(5)">▶ ∫dx Parseval</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(8)">▶ Bode dB &amp; PN</button>
      <button type="button" class="btn-mini" onclick="openCasioScenario(9)">▶ IIR DTFT &amp; W_M</button>
    </div>
  </div>

  <div class="table-wrap">
    <table>
      <thead>
        <tr>
          <th>ET3 İşlemi</th>
          <th>Casio Tuş Sırası</th>
          <th>Sınavda Nerede Kullanılır?</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Kompleks Modu (<span class="de-term" data-tr="Karmaşık Sayılar Modu">CMPLX</span>)</strong></td>
          <td><span class="key mode">MODE</span> <span class="key">2</span> → Sanal birim \(j\): <span class="key">ENG</span> (<code>i</code>) &nbsp;|&nbsp; Açı \(\angle\): <span class="key shift">SHIFT</span> <span class="key">(-)</span></td>
          <td>\(H(F) = \frac{1}{1+j2\pi FRC}\), \(G_p(k)=S_p(k)H(kF)\) hesaplamak</td>
        </tr>
        <tr>
          <td><strong>4-Bölgeli Faz &amp; Genlik (<code>▶r∠θ</code> / <code>Pol</code>)</strong></td>
          <td><code>SHIFT 2 3</code> (<code>▶r∠θ</code>) veya <code>COMP</code> modunda <span class="key shift">SHIFT</span> <span class="key">+</span> → <code>Pol(Re, Im)</code></td>
          <td>\(\operatorname{Re} < 0\) olduğunda Q2 (\(+\pi\)) ve Q3 (\(-\pi\)) hatasını <strong>sıfıra indirir!</strong></td>
        </tr>
        <tr>
          <td><strong>2. Derece Pol/Sıfır Kökü (<code>EQN</code>)</strong></td>
          <td><span class="key mode">MODE</span> <span class="key">5</span> <span class="key">3</span> (<code>aX²+bX+c=0</code>) veya <code>5→1</code> (2×2 sistem)</td>
          <td>Ex 4, RLC karakteristik denklemi, Butterworth \(P=2,3\) kökleri &amp; katsayı karşılaştırma!</td>
        </tr>
        <tr>
          <td><strong>PBZ <span class="de-term" data-tr="Kapatma Yöntemi">Zuhaltemethode</span> (<code>CALC</code>)</strong></td>
          <td>İfadeyi <code>ALPHA )</code> (<code>X</code>) ile yaz → <span class="key">CALC</span> → \(p_{P,i}\) gir <span class="key eq">=</span></td>
          <td>\(A_i = \left.H(p)(p-p_{P,i})\right|_{p=p_{P,i}}\) kalıntısını işaret hatası yapmadan doğrular!</td>
        </tr>
        <tr>
          <td><strong>Sayısal İntegral Kontrolü (\(\int dx\))</strong></td>
          <td><code>MODE 1</code> (<code>R</code>) → <span class="key">∫dx</span> → sınırları ve ifadeyi gir <span class="key eq">=</span></td>
          <td>Faltung, Fourier katsayısı \(S_p(k)\) ve Parseval gücü \(L_s\)'yi saniyede test etmek!</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<!-- 14 SOLVED CLASSIC EXAM PROBLEMS WITH STEPPERS -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📝 14 Tam Çözümlü Klasik ET3 Sınav Sorusu (V01–V12 • Aşamalı Stepper)</div>
      <div style="font-size:13px;color:var(--text-muted)">Önce kendin dene, takıldıkça "Sonraki Adım" butonuna bas! (1–10: V01–V08 • 11–14: V09–V12)</div>
    </div>
    <span class="slide-badge">14 KLASİK PROBLEM</span>
  </div>

  <!-- PROBLEM 1 -->
  <h3>Problem 1 (V01 F.21): Yamuk Sinyalin Ters Dönüşümü \(s_2(1-t)\)</h3>
  <p>Verilen \(s_2(t)\) sinyali: \(t \in [0, 1]\) aralığında sabit \(1\), \(t \in [1, 2]\) aralığında doğrusal azalan \(2-t\), diğer tüm \(t\)'lerde \(0\) olsun. \(g(t) = s_2(1-t) = s_2(-t+1)\) sinyalini parça parça fonksiyon olarak çıkar.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Altın Değişken Değiştirme τ = 1 − t">
      İç ifadeye tek bir isim verelim: \(\tau = 1 - t\). Eski sinyalin aktif olduğu tüm sınırları \(t\) cinsinden çözelim (dikkat: eşitsizlikleri \(-1\) ile çarpınca yönler ters döner!).
    </div>
    <div class="step-item" data-step-title="2. Adım: Düz Kısım (0 ≤ τ ≤ 1)">
      \(0 \le 1 - t \le 1 \;\Longrightarrow\; -1 \le -t \le 0 \;\Longrightarrow\; \mathbf{0 \le t \le 1}\). Bu aralıkta \(s_2(\tau) = 1\) olduğundan \(\mathbf{g(t) = 1}\) kalır!
    </div>
    <div class="step-item" data-step-title="3. Adım: Eğimli Kısım (1 ≤ τ ≤ 2)">
      \(1 \le 1 - t \le 2 \;\Longrightarrow\; 0 \le -t \le 1 \;\Longrightarrow\; \mathbf{-1 \le t \le 0}\). Bu aralıkta \(s_2(\tau) = 2 - \tau = 2 - (1 - t) = \mathbf{1 + t}\) olur!
    </div>
    <div class="step-item" data-step-title="4. Adım: Sonuç &amp; Kontrol">
      \(t = -1\)'de \(1+(-1)=0\), \(t=0\)'da \(1+0=1\), \(t \in [0,1]\)'de \(1\), \(t>1\)'de \(0\). Yani rampa solda ve <strong>yukarı</strong> tırmanır! Bunu <strong>Lab 1</strong>'de <code>s₂(1−t)</code> ön ayarına basıp canlı görebilirsin.
    </div>
  </div>

  <!-- PROBLEM 2 -->
  <h3>Problem 2 (V01 F.37): LTI Sınıflandırma &amp; Cebirsel Kanıt</h3>
  <p>Aşağıdaki 4 sistemi <span class="de-term" data-tr="Doğrusallık">Linearität</span> ve <span class="de-term" data-tr="Zamanla Değişmezlik">Zeitinvarianz</span> açısından cebirsel olarak test et: (A) \(g(t)=s(t)+5\), (B) \(g(t)=s(2t)\), (C) \(g(t)=t\cdot s(t)\), (D) \(g(t)=3s(t-2)\).</p>
  <div class="stepper">
    <div class="step-item" data-step-title="(A) g(t) = s(t) + 5 → Nicht-linear &amp; Zeitinvariant">
      <strong>Doğrusallık Testi:</strong> \(s(t)=0 \Rightarrow g(t)=5 \neq 0\)! Veya \(\operatorname{Tr}\{a_1 s_1 + a_2 s_2\} = a_1 s_1 + a_2 s_2 + 5 \neq a_1(s_1+5) + a_2(s_2+5)\). <strong>Nicht-linear!</strong><br>
      <strong>Zaman Testi:</strong> \(\operatorname{Tr}\{s(t-t_0)\} = s(t-t_0)+5 = g(t-t_0)\). <strong>Zeitinvariant!</strong>
    </div>
    <div class="step-item" data-step-title="(B) g(t) = s(2t) → Linear &amp; Zeitvariant">
      <strong>Doğrusallık:</strong> \(\operatorname{Tr}\{a_1 s_1(t)+a_2 s_2(t)\} = a_1 s_1(2t)+a_2 s_2(2t) = a_1 g_1(t)+a_2 g_2(t)\). <strong>Linear!</strong><br>
      <strong>Zaman Testi (KRİTİK):</strong> \(g(t-t_0) = s(2(t-t_0)) = s(2t - 2t_0)\). Oysa giriş \(s_d(t)=s(t-t_0)\) verilirse sistem \(t \mapsto 2t\) koyar: \(\operatorname{Tr}\{s_d(t)\} = s_d(2t) = s(2t - t_0) \neq g(t-t_0)\)! <strong>Zeitvariant!</strong>
    </div>
    <div class="step-item" data-step-title="(C) g(t) = t·s(t) → Linear &amp; Zeitvariant">
      <strong>Doğrusallık:</strong> \(t(a_1 s_1 + a_2 s_2) = a_1 (t s_1) + a_2 (t s_2)\). <strong>Linear!</strong><br>
      <strong>Zaman Testi:</strong> \(\operatorname{Tr}\{s(t-t_0)\} = t\cdot s(t-t_0) \neq (t-t_0)\cdot s(t-t_0) = g(t-t_0)\). <strong>Zeitvariant!</strong>
    </div>
    <div class="step-item" data-step-title="(D) g(t) = 3s(t−2) → Gerçek LTI-System!">
      <strong>Doğrusallık:</strong> \(3(a_1 s_1(t-2) + a_2 s_2(t-2)) = a_1 g_1(t)+a_2 g_2(t)\). <strong>Linear!</strong><br>
      <strong>Zaman Testi:</strong> \(\operatorname{Tr}\{s(t-t_0)\} = 3s(t-t_0-2) = g(t-t_0)\). <strong>Zeitinvariant! ⇒ LTI-System!</strong>
    </div>
  </div>

  <!-- PROBLEM 3 -->
  <h3>Problem 3 (V01 F.45–48 / V02 F.11–14): Dikdörtgen Darbenin RC-Tiefpass İle Faltung'u</h3>
  <p>\(s(t) = a\operatorname{rect}\!\left(\frac{t}{T_0}-\frac{1}{2}\right)\) (yani \(t \in [0, T_0]\) için \(a\)) ile \(h(t) = \frac{1}{RC}e^{-t/(RC)}\varepsilon(t)\) konvolüsyonunu \(g(t) = \int_{-\infty}^\infty s(\tau)h(t-\tau)\,d\tau\) ile tüm bölgelerde hesapla ve sınır sürekliliğini doğrula.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Bölge (t &lt; 0): Örtüşme Yok">
      \(h(t-\tau)\) yalnızca \(t-\tau \ge 0 \iff \tau \le t\) iken sıfırdan farklıdır. \(s(\tau)\) ise \([0, T_0]\) arasındadır. \(t < 0\) iken ortak aralık yoktur \(\implies \mathbf{g(t) = 0}\).
    </div>
    <div class="step-item" data-step-title="2. Bölge (0 ≤ t ≤ T₀): Şarj Fazı">
      Ortak sınır \([0, t]\):
      \[ g(t) = \int_0^t a\cdot\frac{1}{RC}e^{-\frac{t-\tau}{RC}}\,d\tau = \frac{a}{RC}e^{-\frac{t}{RC}}\int_0^t e^{\frac{\tau}{RC}}\,d\tau = \frac{a}{RC}e^{-\frac{t}{RC}}\left[RC\,e^{\frac{\tau}{RC}}\right]_0^t = a\left(1 - e^{-t/(RC)}\right). \]
    </div>
    <div class="step-item" data-step-title="3. Bölge (t &gt; T₀): Deşarj Fazı">
      \(h(t-\tau)\) tüm \([0, T_0]\) darbesini kapsar, sınır \([0, T_0]\) sabitlenir:
      \[ g(t) = \int_0^{T_0} \frac{a}{RC}e^{-\frac{t-\tau}{RC}}\,d\tau = \frac{a}{RC}e^{-\frac{t}{RC}}\left[RC\,e^{\frac{\tau}{RC}}\right]_0^{T_0} = a\left(e^{T_0/(RC)} - 1\right)e^{-t/(RC)}. \]
    </div>
    <div class="step-item" data-step-title="4. Adım: Süreklilik Sağlaması (t=0 ve t=T₀)">
      \(t=0\)'da \(a(1-e^0)=0\) ✓! \(t=T_0\)'da sol sınır \(a(1-e^{-T_0/(RC)})\), sağ sınır \(a(e^{T_0/(RC)}-1)e^{-T_0/(RC)} = a(1-e^{-T_0/(RC)})\) ✓! Çıkış pürüzsüz ve süreklidir.
    </div>
  </div>

  <!-- PROBLEM 4 -->
  <h3>Problem 4 (V02 F.23–26): Ölçekli &amp; Kaydırılmış Dirac İntegrali</h3>
  <p>\(I = \displaystyle\int_{-\infty}^{\infty} \left(e^{2t} + 4\right)\delta(-3t + 6)\,dt\) integralini hem ölçekleme kuralıyla hem de doğrudan değişken değiştirmeyle çöz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="Yöntem A (Ölçekleme Kuralı): δ(bt + c)">
      İç ifadeyi ortak paranteze al: \(-3t + 6 = -3(t - 2)\). Şimdi \(\delta(b\tilde{t}) = \frac{1}{|b|}\delta(\tilde{t})\) uygula (\(b = -3\)):
      \[ \delta(-3t+6) = \delta(-3(t-2)) = \frac{1}{|-3|}\delta(t-2) = \frac{1}{3}\delta(t-2). \]
    </div>
    <div class="step-item" data-step-title="Yöntem A (Siebeigenschaft ile Sonuç)">
      İntegral içinde darbenin konumu \(t = 2\):
      \[ I = \frac{1}{3}\int_{-\infty}^{\infty} (e^{2t}+4)\delta(t-2)\,dt = \frac{1}{3}\left(e^{2\cdot 2} + 4\right) = \mathbf{\frac{e^4 + 4}{3}} \approx 19{,}533. \]
    </div>
    <div class="step-item" data-step-title="Yöntem B (Doğrudan θ = −3t + 6 Değişken Değiştirme Sağlaması)">
      \(\theta = -3t + 6 \Rightarrow t = 2 - \frac{\theta}{3}\), \(dt = -\frac{1}{3}d\theta\). Sınırlar: \(t=-\infty \to \theta=+\infty\), \(t=+\infty \to \theta=-\infty\):
      \[ I = \int_{+\infty}^{-\infty} \left(e^{4-\frac{2}{3}\theta}+4\right)\delta(\theta)\left(-\frac{1}{3}d\theta\right) = \frac{1}{3}\int_{-\infty}^{+\infty}\left(e^{4-\frac{2}{3}\theta}+4\right)\delta(\theta)\,d\theta = \mathbf{\frac{e^4 + 4}{3}} \;\checkmark! \]
    </div>
  </div>

  <!-- PROBLEM 5 -->
  <h3>Problem 5 (V04 F.11–22): Laplace Birleşik İşlem &amp; 4 KB Tekillik Analizi</h3>
  <p>Verilen \(G(p) = \dfrac{p+5}{(p+1)(p+3)}\) Laplace dönüşümü için: (a) Basit kesirlere ayır (<span class="de-term" data-tr="Basit Kesirlere Ayırma">PBZ</span>), (b) Tüm olası 4 <span class="de-term" data-tr="Yakınsama Bölgesi">Konvergenzbereich</span> durumu için \(g(t)\) zaman sinyalini ve BIBO kararlılığını belirle.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Kutup Noktaları &amp; Zuhaltemethode İle PBZ">
      Kutuplar: \(p_{P,1} = -1\) ve \(p_{P,2} = -3\). Pay derecesi (1) &lt; Payda derecesi (2) olduğundan \(A_0 = 0\).<br>
      \(A_1 = \left.\dfrac{p+5}{p+3}\right|_{p=-1} = \dfrac{4}{2} = \mathbf{2}\), &nbsp;&nbsp; \(A_2 = \left.\dfrac{p+5}{p+1}\right|_{p=-3} = \dfrac{2}{-2} = \mathbf{-1}\).<br>
      Kontrol: \(\frac{2}{p+1} - \frac{1}{p+3} = \frac{2p+6-p-1}{(p+1)(p+3)} = \frac{p+5}{(p+1)(p+3)}\) ✓!
    </div>
    <div class="step-item" data-step-title="2. Adım: Durum 1 (R/R) ve Durum 2 (L/L)">
      • <strong>R/R (\(\sigma > -1\)):</strong> İkisi de sağ taraflı: \(g(t) = (2e^{-t} - e^{-3t})\varepsilon(t)\). Kausal ve \(\sigma=0 \in \text{KB}\) olduğu için <strong>BIBO-Stabil ✓</strong>.<br>
      • <strong>L/L (\(\sigma < -3\)):</strong> İkisi de sol taraflı (her terim ekstra eksi alır!): \(g(t) = (-2e^{-t} + e^{-3t})\varepsilon(-t)\). Antikausal ve <strong>Instabil ✗</strong>.
    </div>
    <div class="step-item" data-step-title="3. Adım: Durum 3 (L/R) ve Durum 4 (R/L)">
      • <strong>L/R (\(-3 < \sigma < -1\)):</strong> \(p=-1\) sol taraflı (\(\sigma < -1\)), \(p=-3\) sağ taraflı (\(\sigma > -3\)):<br>
      \(g(t) = -2e^{-t}\varepsilon(-t) - e^{-3t}\varepsilon(t)\). İki taraflı (Zweiseitig) ve \(\sigma=0\) şeridin dışında \(\implies\) <strong>Instabil ✗</strong>.<br>
      • <strong>R/L (\(\sigma > -1 \cap \sigma < -3\)):</strong> Kesişim kümesi <strong>\(\emptyset\) (Boş)</strong> \(\implies\) <strong>Böyle bir \(g(t)\) sinyali yoktur!</strong>
    </div>
  </div>

  <!-- PROBLEM 6 -->
  <h3>Problem 6 (V04 F.25–44): Sayısal RLC Devresi — Kutuplar, PBZ &amp; İmpuls/Basamak Yanıtı</h3>
  <p>Bir seri RLC devresinde \(R = 100\,\Omega\), \(L = 100\,\text{mH}\), \(C = 10\,\mu\text{F}\) ve basamak genliği \(B = 10\,\text{V}\) verilmiştir. (a) \(a, \omega_0, \xi\) ve sönüm durumunu bul, (b) \(H(p)\)'yi ve kutuplarını yaz, (c) <span class="de-term" data-tr="Kapatma Yöntemi">Zuhaltemethode</span> ile \(h(t)\)'yi bul ve \(i(t) = C\cdot B\cdot h(t)\) ilişkisini doğrula.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Parametreler &amp; Sönüm Durumu">
      \[ a = \frac{R}{2L} = \frac{100}{2\cdot 0{,}1} = 500\,\text{s}^{-1}, \qquad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{0{,}1\cdot 10^{-5}}} = \frac{1}{\sqrt{10^{-6}}} = 1000\,\text{rad/s}. \]
      \(\xi = \frac{a}{\omega_0} = \frac{500}{1000} = \mathbf{0{,}5} < 1 \;\Longrightarrow\;\) <strong>Fall III: Schwingfall (Az Sönümlü Salınımlı)!</strong>
    </div>
    <div class="step-item" data-step-title="2. Adım: H(p) ve Polstellen (Casio MODE 5 → 3)">
      \(H(p) = \dfrac{1/(LC)}{p^2 + (R/L)p + 1/(LC)} = \dfrac{10^6}{p^2 + 1000p + 10^6}\).<br>
      \(\beta = \sqrt{\omega_0^2 - a^2} = \sqrt{10^6 - 250000} = 500\sqrt{3} \approx 866{,}03\,\text{rad/s}\).<br>
      Kutuplar: \(\mathbf{p_{P,1/2} = -500 \pm j\,500\sqrt{3}}\) (Polkreis yarıçapı \(\omega_0=1000\), açı \(\theta = \arccos(0{,}5)=60^\circ\)).
    </div>
    <div class="step-item" data-step-title="3. Adım: Zuhaltemethode İle h(t)">
      \(A_1 = \dfrac{H_0}{p_{P,1}-p_{P,2}} = \dfrac{10^6}{j1000\sqrt{3}} = \dfrac{1000}{j\sqrt{3}}\), \(A_2 = -A_1\).<br>
      Ters dönüşüm ile:
      \[ h(t) = \frac{1}{\beta LC}e^{-at}\sin(\beta t)\varepsilon(t) = \mathbf{\frac{2000}{\sqrt{3}}e^{-500t}\sin\!\left(500\sqrt{3}\,t\right)\varepsilon(t)}. \]
    </div>
    <div class="step-item" data-step-title="4. Adım: Basamak Yanıtı u₂(t) ve Akım Kontrolü i(t) = C·B·h(t)">
      \[ u_2(t) = 10\left(1 - e^{-500t}\left[\cos(500\sqrt{3}\,t) + \frac{1}{\sqrt{3}}\sin(500\sqrt{3}\,t)\right]\right)\varepsilon(t), \]
      \[ i(t) = \frac{B}{\beta L}e^{-at}\sin(\beta t)\varepsilon(t) = \frac{1}{5\sqrt{3}}e^{-500t}\sin(500\sqrt{3}\,t)\varepsilon(t). \]
      Kontrol: \(C\cdot B\cdot h(t) = 10^{-5}\cdot 10\cdot \frac{2000}{\sqrt{3}}e^{-500t}\sin(500\sqrt{3}\,t)\varepsilon(t) = \frac{0{,}2}{\sqrt{3}}e^{-500t}\sin(500\sqrt{3}\,t)\varepsilon(t) = \mathbf{i(t)} \;\checkmark!\)
    </div>
  </div>

  <!-- PROBLEM 7 (V05) -->
  <h3>Problem 7 (V05 F.26–31): Tekrarlı Kutup (Polstelle \(k\)-ten Grades) &amp; Formelsammlung</h3>
  <p>Kausal bir sistemin transfer fonksiyonu \(H(p) = \dfrac{p + 7}{(p + 2)^2}\) (\(\operatorname{Re}\{p\} > -2\)) olarak veriliyor. (a) Tekrarlı kutup türev formülü (2.47) ile, (b) <span class="de-term" data-tr="Katsayı Karşılaştırma">Koeffizientenvergleich</span> ile PBZ yapıp dürtü yanıtı \(h(t)\)'yi bulunuz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: PBZ Şablonu &amp; A₀ Kontrolü">
      Payda derecesi \(P = 2\), pay derecesi \(Q = 1 < P \implies A_0 = 0\). \(p_{P,1} = -2\) noktasında \(k=2\). dereceden (çift) kutup vardır:
      \[ H(p) = \frac{p+7}{(p+2)^2} = \frac{A_{1,1}}{p+2} + \frac{A_{1,2}}{(p+2)^2}. \]
    </div>
    <div class="step-item" data-step-title="2. Adım: Türev Formülü (2.47) İle A_{1,2} ve A_{1,1}">
      \(H(p)(p+2)^2 = p + 7\).<br>
      • \(j = 2\): \(A_{1,2} = \lim_{p\to -2} (p+7) = -2 + 7 = \mathbf{5}\).<br>
      • \(j = 1\): \(A_{1,1} = \frac{1}{(2-1)!}\lim_{p\to -2}\frac{d}{dp}(p+7) = \mathbf{1}\).
    </div>
    <div class="step-item" data-step-title="3. Adım: Koeffizientenvergleich İle Sağlama">
      \(\dfrac{A_{1,1}(p+2) + A_{1,2}}{(p+2)^2} = \dfrac{A_{1,1}p + (2A_{1,1}+A_{1,2})}{(p+2)^2} \equiv \dfrac{p+7}{(p+2)^2}\).<br>
      \(p^1\): \(A_{1,1} = 1\); \(p^0\): \(2(1) + A_{1,2} = 7 \Rightarrow A_{1,2} = 5\) ✓!
    </div>
    <div class="step-item" data-step-title="4. Adım: Formelsammlung Tablosu İle Ters Dönüşüm">
      \(\dfrac{t^{n-1}}{(n-1)!}e^{-\alpha t}\varepsilon(t) \stackrel{\mathcal{L}}{\longleftrightarrow} \dfrac{1}{(p+\alpha)^n}\) kuralında \(\alpha = 2\), \(n=1\) ve \(n=2\) için:
      \[ h(t) = \left(1\cdot e^{-2t} + 5\,t\,e^{-2t}\right)\varepsilon(t) = (1 + 5t)e^{-2t}\varepsilon(t). \]
    </div>
  </div>

  <!-- PROBLEM 8 (V06) -->
  <h3>Problem 8 (V06 F.24–32): OpAmp Devresi &amp; 2. Derece Butterworth Filtre Tasarımı</h3>
  <p>(a) \(R_1 = 2\,\text{k}\Omega\), \(R_2 = 10\,\text{k}\Omega\) olan eviren (invertierend) ve evirmeyen (nicht-invertierend) OpAmp kazançlarını karşılaştır. (b) Kesim frekansı \(\omega_g = 1000\,\text{rad/s}\) olan \(P=2\) kausale Butterworth RLC alçak geçiren filtre için \(L = 20\,\text{mH}\) seçilmiştir; \(C\)'yi, \(R\)'yi, \(H(p)\)'yi ve kutuplarını bulunuz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: OpAmp Kazançları">
      • Invertierend: \(H(p) \approx -\frac{R_2}{R_1} = -\frac{10}{2} = \mathbf{-5}\) (faz \(180^\circ\) ters!).<br>
      • Nicht-invertierend: \(H(p) \approx 1 + \frac{R_2}{R_1} = 1 + 5 = \mathbf{+6}\) (faz korunur!).
    </div>
    <div class="step-item" data-step-title="2. Adım: P = 2 Butterworth RLC Elemanları (V06 F.31)">
      Butterworth \(P=2\) standart denklemi: \(H(p) = \dfrac{\omega_g^2}{p^2 + \sqrt{2}\omega_g p + \omega_g^2}\).<br>
      RLC \(H(p) = \dfrac{1/(LC)}{p^2 + (R/L)p + 1/(LC)}\) ile eşleştir:<br>
      \(\omega_g^2 = \frac{1}{LC} \implies C = \frac{1}{1000^2 \cdot 0{,}02} = \frac{1}{20000} = \mathbf{50\,\mu\text{F}}\).<br>
      \(\frac{R}{L} = \sqrt{2}\omega_g = \sqrt{\frac{2}{LC}} \implies R = \sqrt{\frac{2L}{C}} = \sqrt{\frac{0{,}04}{5\cdot 10^{-5}}} = \sqrt{800} = \mathbf{20\sqrt{2}\,\Omega \approx 28{,}28\,\Omega}\).
    </div>
    <div class="step-item" data-step-title="3. Adım: Kutuplar &amp; Polkreis Açısı (ξ = 1/√2)">
      \(p_{P,1/2} = -\omega_g e^{\pm j\pi/4} = -500\sqrt{2} \pm j\,500\sqrt{2} \approx \mathbf{-707{,}1 \pm j\,707{,}1}\,\text{rad/s}\).<br>
      Sönüm faktörü \(\xi = \cos(45^\circ) = \frac{1}{\sqrt{2}} \approx 0{,}7071\); \(\omega = \omega_g\) noktasında \(|H(j\omega_g)| = \frac{1}{\sqrt{2}}\) (-3 dB) olur!
    </div>
  </div>

  <!-- PROBLEM 9 (V06-V07) -->
  <h3>Problem 9 (V06 F.46–51 / V07 F.11–18): Periyodik Kare Dalga \(S_p(k)\) &amp; Parseval Gücü</h3>
  <p>Periyodu \(T = 4\,\text{ms}\) (\(F = 250\,\text{Hz}\)), yarı darbe genişliği \(T_1 = 1\,\text{ms}\) (\(T_1 = T/4\)) ve genliği \(1\) olan simetrik periyodik dikdörtgen sinyal \(s_p(t) = \operatorname{rect}\!\left(\frac{t}{2T_1}\right) * \sum_n \delta(t - nT)\) için: (a) \(S_p(k)\) katsayılarını bulunuz, (b) Parseval ile toplam ortalama gücü \(L_s\) ve DC + ilk 3 harmonikteki güç oranını hesaplayınız.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Fourier Katsayıları S_p(0) ve S_p(k≠0)">
      Darbe genişliği \(2T_1 = T/2\) (görev oranı %50):<br>
      • \(S_p(0) = \dfrac{2T_1}{T} = \mathbf{\dfrac{1}{2}}\).<br>
      • \(S_p(k \neq 0) = \dfrac{\sin(\pi k \cdot 2T_1/T)}{\pi k} = \mathbf{\dfrac{\sin(k\pi/2)}{k\pi}}\).<br>
      Çift harmonikler (\(k=\pm 2, \pm 4, \dots\)): \(\sin(k\pi/2) = 0 \implies S_p(\pm 2) = 0\)! Tek harmonikler: \(S_p(\pm 1) = \frac{1}{\pi}\), \(S_p(\pm 3) = -\frac{1}{3\pi}\).
    </div>
    <div class="step-item" data-step-title="2. Adım: Zaman Alanından Toplam Güç L_s">
      \[ L_s = \frac{1}{T}\int_{-T/2}^{T/2} |s_p(t)|^2\,dt = \frac{1}{T}\int_{-T_1}^{T_1} 1^2\,dt = \frac{2T_1}{T} = \mathbf{0{,}50}. \]
    </div>
    <div class="step-item" data-step-title="3. Adım: Parseval İle N=3 Yaklaşım Gücü &amp; Hata Gücü">
      \(N = 3\) için (\(k \in \{-3,-1,0,1,3\}\)):
      \[ L_{s,3} = |S_p(0)|^2 + 2|S_p(1)|^2 + 2|S_p(3)|^2 = \frac{1}{4} + \frac{2}{\pi^2} + \frac{2}{9\pi^2} = \frac{1}{4} + \frac{20}{9\pi^2} \approx 0{,}25 + 0{,}22516 = \mathbf{0{,}47516}. \]
      Toplam gücün \(\frac{0{,}47516}{0{,}50} = \mathbf{\%95{,}03}\)'ü zaten \(k \le 3\) içinde toplanmıştır! Kalan hata gücü \(L_{e,3} = 0{,}50 - 0{,}47516 = 0{,}02484\).
    </div>
  </div>

  <!-- PROBLEM 10 (V08) -->
  <h3>Problem 10 (V08 F.24–38): \(\operatorname{rect} \fcorr \operatorname{si}\), Öteleme &amp; Periyodikleştirme \(\Sha(t)\)</h3>
  <p>Aperiodik darbe \(s(t) = \operatorname{rect}\!\left(\frac{t - 0{,}5}{0{,}2}\right)\) için: (a) Fourier dönüşümü \(S(f)\)'yi, ilk sıfır geçiş frekanslarını ve faz fonksiyonu \(\varphi(f)\)'yi yazınız; (b) Bu darbe \(T = 1\,\text{s}\) periyotla tekrarlanırsa \(s_p(t) = s(t)*\sum_{n=-\infty}^\infty \delta(t-nT)\), Fourier katsayıları \(S_p(k)\) ne olur?</p>
  <div class="stepper">
    <div class="step-item" data-step-title="1. Adım: Benzerlik Teoremi (Ötelenmemiş Darbe)">
      Ötelenmemiş darbe \(s_0(t) = \operatorname{rect}(t/0{,}2)\) için \(T_w = 0{,}2\). Benzerlik teoremi (3.78):
      \[ s_0(t) = \operatorname{rect}\!\left(\frac{t}{0{,}2}\right) \;\fcorr\; S_0(f) = 0{,}2\,\operatorname{si}(0{,}2\pi f). \]
      Tepe değeri \(S_0(0) = 0{,}2\). İlk sıfır geçişleri \(\sin(0{,}2\pi f) = 0 \iff 0{,}2 f = \pm 1 \implies \mathbf{f = \pm 5\,\text{Hz}}\).
    </div>
    <div class="step-item" data-step-title="2. Adım: Zaman Ötelemesi (t₀ = 0,5 s) &amp; Faz">
      \(s(t) = s_0(t - 0{,}5)\) olduğundan (3.64):
      \[ S(f) = 0{,}2\,\operatorname{si}(0{,}2\pi f)\,e^{-j2\pi f \cdot 0{,}5} = \mathbf{0{,}2\,\operatorname{si}(0{,}2\pi f)\,e^{-j\pi f}}. \]
      Genlik \(|S(f)| = 0{,}2|\operatorname{si}(0{,}2\pi f)|\) değişmez; faz \(\varphi(f) = -\pi f\) (ayrıca \(\operatorname{si}\) işareti eksiye döndüğü aralıklar için \(\pm \pi\) sıçraması eklenir!).
    </div>
    <div class="step-item" data-step-title="3. Adım: Şa(t) İle Periyodikleştirme (V08 F.37, Eq. 3.90)">
      \(T = 1\,\text{s} \implies F = 1/T = 1\,\text{Hz}\). Örnekleme kuralı \(S_p(k) = F\cdot S(kF)\):
      \[ S_p(k) = \frac{1}{1}\cdot S(k\cdot 1) = \mathbf{0{,}2\,\operatorname{si}(0{,}2\pi k)\,e^{-j\pi k}} = 0{,}2\,(-1)^k\,\operatorname{si}(0{,}2\pi k), \quad k \in \mathbb{Z}! \]
      (\(k = \pm 5, \pm 10, \dots\) harmonikleri tam \(\operatorname{si}\) sıfır noktasına düştüğü için sıfırlanır!)
    </div>
  </div>

  <!-- PROBLEM 11 (V09) -->
  <h3>Problem 11 (V09 F.21–35): Hilbert Dönüşümü, Analitik Sinyal \(s_+(t)\) &amp; İntegrasyon Teoremi</h3>
  <p>(a) \(s(t) = \operatorname{rect}(t)\) dikdörtgen darbesinin sağ taraflı analitik bileşeni \(s_+(t)\)'yi türet; (b) \(s(t) = \cos(2\pi F t)\) işaretine Hilbert Allpass filtresi \(h(t) = \frac{1}{\pi t}\) uygulandığında çıkışın \(\sin(2\pi Ft)\) olduğunu göster; (c) \(y(t) = \int_{-\infty}^t \operatorname{rect}(\tau)\,d\tau\) için Fourier İntegrasyon Teoremini (3.102) uygula.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="(a) Analitik Sinyal s_+(t) = ½s(t) + (j/2) s(t)*(1/(πt)) (V09 F.32)">
      \(\operatorname{Re}\{s_+(t)\} = \frac{1}{2}\operatorname{rect}(t)\). Sanal kısım için konvolüsyon:
      \[ \operatorname{Im}\{s_+(t)\} = \int_{-1/2}^{1/2} \frac{1}{2}\cdot\frac{1}{\pi(t-\tau)}\,d\tau = -\frac{1}{2\pi}\Big[\ln|t-\tau|\Big]_{-1/2}^{1/2} = \mathbf{\frac{1}{2\pi}\ln\!\left|\frac{t+1/2}{t-1/2}\right|}. \]
      Sonuç: \(s_+(t) = \frac{1}{2}\operatorname{rect}(t) + \frac{j}{2\pi}\ln\left|\frac{1/2+t}{1/2-t}\right| = s_+^*(-t)\) ✓!
    </div>
    <div class="step-item" data-step-title="(b) Hilbert Allpass İle cos(2πFt) * 1/(πt) = sin(2πFt) (V09 F.34–35)">
      \(H(f) = -j\operatorname{sgn}(f) \implies |H(f)|=1\), \(\varphi(f) = -\frac{\pi}{2}\operatorname{sgn}(f)\). Euler açılımıyla:
      \[ \cos(2\pi Ft) * \frac{1}{\pi t} = \frac{1}{2}e^{j2\pi Ft}\cdot e^{-j\pi/2} + \frac{1}{2}e^{-j2\pi Ft}\cdot e^{+j\pi/2} = \frac{-j}{2}e^{j2\pi Ft} + \frac{j}{2}e^{-j2\pi Ft} = \mathbf{\sin(2\pi Ft)} \;\checkmark! \]
    </div>
    <div class="step-item" data-step-title="(c) İntegrasyon Teoremi (3.102) &amp; f=0 Dirac Şartı">
      \(s(t) = \operatorname{rect}(t) \fcorr S(f) = \operatorname{si}(\pi f)\). \(f=0\)'da Dirac darbesi YOK ve \(S(0)=1\):
      \[ Y(f) = \frac{S(f)}{j2\pi f} + \frac{1}{2}S(0)\delta(f) = \mathbf{\frac{\operatorname{si}(\pi f)}{j2\pi f} + \frac{1}{2}\delta(f)}. \]
      Kontrol: \(t > 1/2\)'de \(y(t) \to 1\), \(t < -1/2\)'de \(y(t) = 0\); \(y(\infty)=1\) basamak davranışı \(+\frac{1}{2}\delta(f)\) ile korunur!
    </div>
  </div>

  <!-- PROBLEM 12 (V10) -->
  <h3>Problem 12 (V10 F.21, 34–40): Allpass PN-Bode &amp; Cosinus Örneklemede Aliasing</h3>
  <p>(a) \(H(p) = \frac{p - a}{p + a}\) (\(a > 0\)) Allpass sisteminin \(|H(f)|\) ve 4-bölge fazını \(\varphi(f)\) (\(f > 0\)) çıkar. (b) \(R = \frac{1}{T} = 800\,\text{Hz}\) hızıyla örneklenen \(s(t) = \cos(2\pi \cdot 600 t)\) sinyali ideal Alçak Geçiren (\(f_g = R/2\)) çıkışımda hangi sahte frekansta (Aliasing) görünür? Peki \(F_1 = 400\,\text{Hz}\) olsaydı ve faz \(\varphi = \pi/3\) eklenseydi ne olurdu?</p>
  <div class="stepper">
    <div class="step-item" data-step-title="(a) Allpass: |H(f)| ≡ 1 ve θ₁ − θ₂ Faz Hesabı (V10 F.21)">
      \(p = j2\pi f\) koyalım: \(|j2\pi f - a| = \sqrt{a^2 + (2\pi f)^2} = |j2\pi f + a| \implies \mathbf{|H(f)| = 1}\) (\(0\,\text{dB}\))!<br>
      Pay vektörü \((j2\pi f - a)\)'nın reel kısmı \(-a < 0\) (2. bölge, \(f>0\)): \(\theta_1 = \pi - \arctan(2\pi f/a)\). Payda vektörü \(\theta_2 = \arctan(2\pi f/a)\).<br>
      \[ \varphi(f) = \theta_1 - \theta_2 = \mathbf{\pi - 2\arctan\!\left(\frac{2\pi f}{a}\right)} \quad (f > 0). \]
      (\(f \to 0^+\): \(+\pi\); \(2\pi f = a\): \(+\pi/2\); \(f \to \infty\): \(0\).)
    </div>
    <div class="step-item" data-step-title="(b) Aliasing Hesabı: F₁ = 600 Hz > R/2 = 400 Hz (V10 F.34–39)">
      Nyquist sınırı \(R/2 = 400\,\text{Hz}\). \(F_1 = 600\,\text{Hz} > 400\,\text{Hz}\) olduğu için spektrum kopyaları üst üste biner! Geçirme bandına \([-400, 400]\,\text{Hz}\) düşen alias frekansı:
      \[ \tilde{F}_1 = |R - F_1| = |800 - 600| = \mathbf{200\,\text{Hz}} \implies \tilde{s}(t) = \cos(2\pi\cdot 200 t)! \]
    </div>
    <div class="step-item" data-step-title="Kritik Tuzak: F₁ = R/2 = 400 Hz ve Faz φ = π/3 (V10 F.40)">
      \(s(t) = \cos(2\pi \cdot 400 t + \pi/3)\) için \(t = nT = n/800\) koyalım:
      \(s(nT) = \cos(\pi n + \pi/3) = (-1)^n \cos(\pi/3) = \mathbf{0{,}5\cdot (-1)^n}\). Geri çatılan sinyal \(\frac{1}{2}\cos(2\pi\cdot 400 t)\) olur — genlik yarıya düştü ve faz bilgisi yok oldu!
    </div>
  </div>

  <!-- PROBLEM 13 (V11-V12) -->
  <h3>Problem 13 (V11 F.34–36 &amp; V12 F.17–29): Ayrık Periyodiklik, 1. Derece IIR Faltung &amp; DTFT</h3>
  <p>(a) \(s_1(n) = \cos(\frac{3\pi}{5}n)\) ve \(s_2(n) = \cos(n)\) dizilerinin ayrık periyotlarını bulunuz. (b) \(g(n) = s(n) + 0{,}5\,g(n-1)\) IIR sistemine \(M = 4\) uzunluklu \(s(n) = \varepsilon(n)-\varepsilon(n-4)\) dikdörtgeni girerse \(g(2)\) ve \(g(5)\) değerlerini hesaplayınız. (c) Bu sistemin DTFT genlik ekstremlerini ve maksimum faz açısını (Casio!) bulunuz.</p>
  <div class="stepper">
    <div class="step-item" data-step-title="(a) F/R ∈ ℚ Periyodiklik Kuralı (V11 F.34–36)">
      • \(s_1(n) = \cos(2\pi \frac{3}{10}n)\): \(\frac{F}{R} = \frac{3}{10} \in \mathbb{Q}\) sadeleşmez \(\implies\) <strong>Periyodik, \(N = 10\)</strong>!<br>
      • \(s_2(n) = \cos(2\pi \frac{1}{2\pi}n)\): \(\frac{F}{R} = \frac{1}{2\pi} \notin \mathbb{Q}\) (irrasyonel!) \(\implies\) <strong>Periyodik DEĞİL!</strong>
    </div>
    <div class="step-item" data-step-title="(b) IIR 1. Derece × M=4 Rect Faltung (4.34–4.35)">
      \(b = 0{,}5\), \(M = 4\). Geometrik toplam formülleriyle:<br>
      • \(0 \le n < 4\): \(g(n) = \dfrac{1-b^{n+1}}{1-b} \implies g(2) = \dfrac{1-0{,}5^3}{1-0{,}5} = \dfrac{0{,}875}{0{,}5} = \mathbf{1{,}75}\).<br>
      • \(n \ge 4\): \(g(n) = \dfrac{b^{n-M+1}-b^{n+1}}{1-b} \implies g(5) = \dfrac{0{,}5^2 - 0{,}5^6}{0{,}5} = 0{,}5 - 0{,}03125 = \mathbf{0{,}46875}\).
    </div>
    <div class="step-item" data-step-title="(c) IIR DTFT |H_a(f)| Ekstremleri &amp; Maksimum Faz (V12 F.24–25)">
      \(0 < b = 0{,}5 < 1 \implies\) <strong>Ayrık Tiefpass!</strong><br>
      • Tepe (\(f=0\)): \(|H_a(0)| = \frac{1}{1-0{,}5} = \mathbf{2}\); Dip (\(f=\pm 1/2\)): \(|H_a(1/2)| = \frac{1}{1+0{,}5} = \mathbf{2/3}\).<br>
      • Faz ekstremumu \(\cos(2\pi f) = b = 0{,}5\) (\(f = \pm 1/6\)) noktasında gerçekleşir:
      \[ |\varphi_a|_{\max} = \arctan\!\left(\frac{b}{\sqrt{1-b^2}}\right) = \arctan\!\left(\frac{0{,}5}{\sqrt{0{,}75}}\right) = \arctan\!\left(\frac{1}{\sqrt{3}}\right) = \mathbf{30^\circ = \frac{\pi}{6}\,\text{rad}}. \]
    </div>
  </div>

  <!-- PROBLEM 14 (V12) -->
  <h3>Problem 14 (V12 F.35–43): Periyodik Ayrık Dikdörtgen DFT &amp; Radix-2 FFT Hızlanması</h3>
  <p>(a) Periyodu \(M = 8\) ve sıfır merkezli \(2N_1 + 1 = 3\) (\(N_1 = 1\), yani \(n \in \{-1, 0, 1\}\) için \(1\)) olan ayrık periyodik dikdörtgen darbesinin DFT katsayıları \(S_d(0), S_d(1), S_d(2)\)'yi kapalı formülle hesaplayınız. (b) \(M = 1024\) noktalı DFT yerine Radix-2 FFT kullanılırsa kaç kat işlem tasarrufu sağlanır?</p>
  <div class="stepper">
    <div class="step-item" data-step-title="(a) Kapalı DFT Formülü (V12 F.35–36)">
      \[ S_d(k) = \frac{\sin\!\left(\frac{2\pi k (N_1 + 1/2)}{M}\right)}{\sin\!\left(\frac{k\pi}{M}\right)} = \mathbf{\frac{\sin(3\pi k/8)}{\sin(\pi k/8)}} \quad (k \neq 0, \pm rM). \]
      • \(k = 0\): limit değeri \(S_d(0) = 2N_1 + 1 = \mathbf{3}\).<br>
      • \(k = 1\): \(S_d(1) = \frac{\sin(3\pi/8)}{\sin(\pi/8)} = \cot\!\left(\frac{\pi}{8}\right) = \mathbf{1 + \sqrt{2} \approx 2{,}4142}\).<br>
      • \(k = 2\): \(S_d(2) = \frac{\sin(3\pi/4)}{\sin(\pi/4)} = \mathbf{1}\). (Sağlama: \(1 + 2\cos(\pi/2) = 1\) ✓!)
    </div>
    <div class="step-item" data-step-title="(b) Radix-2 FFT Çarpma Sayısı &amp; Hızlanma Oranı (V12 F.42–43)">
      \(M = 1024 = 2^{10} \implies L = \operatorname{lb}(1024) = 10\) basamak bölünür!<br>
      • Doğrudan DFT: \(M^2 = 1024^2 = \mathbf{1\,048\,576}\) kompleks çarpma.<br>
      • Radix-2 FFT (\(\approx M\operatorname{lb}M\)): \(1024 \cdot 10 = \mathbf{10\,240}\) çarpma (tam formül \(M(1+\operatorname{lb}M)\) ile \(11\,264\)).<br>
      • Tasarruf çarpanı: \(\dfrac{M^2}{M\operatorname{lb}M} = \dfrac{1024}{10} = \mathbf{102{,}4\times}\) hızlanma! (V12 F.43 tablosuyla birebir aynı!)
    </div>
  </div>
</div>

<!-- LIVE RANDOM PROBLEM GENERATOR -->
<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">🎲 Canlı Rastgele Sınav Sorusu Üreteci (11 Kalıp • Sınırsız Pratik)</div>
      <div style="font-size:13px;color:var(--text-muted)">V01–V12 tüm kalıplardan yeni sayılarla tekrar tekrar çöz, adım adım çözümle kendini doğrula!</div>
    </div>
    <span class="slide-badge">11 KALIP ÜRETEÇ</span>
  </div>
  <div id="practice-gen-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-practice" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;

/* ============================================================================
   SECTION 18: 35 SORULUK ZAMANLI ET3 LSK SİMÜLATÖRÜ (V01–V12 • 50 DK)
============================================================================ */
window.SECTIONS['sec-et3-quiz'] = String.raw`
<div class="section-hero hero">
  <div class="tag-row">
    <span class="hero-tag">🏆 35 Soruluk ET3 LSK Simülatörü (V01–V12)</span>
    <span class="hero-tag">⏱️ 50 Dakika Canlı Sayaç</span>
    <span class="hero-tag">✅ %100 Bölüm 1–4 (14.01.2027 LSK) Kapsamı</span>
  </div>
  <h1>Zamanlı ET3 LSK Deneme Sınavı (V01–V12 Tam Kapsam)</h1>
  <p><strong>14.01.2027 Dynexite LSK</strong> (Bölüm 1–4) ve 17 Mart Hauptklausur öncesi gerçek sınav temposunu test et! Süreyi başlat, <strong>35 klasik ET3 sorusunu</strong> Casio fx-991ES Plus 2nd Ed. ve kaleminle çöz. V01 zaman dönüşümlerinden V06 OpAmp/Butterworth'e, V09 Hilbert/STFT ve V10 PN-Bode/Aliasing'den V11–V12 LSI/FIR/IIR, DTFT, DFT ve FFT'ye kadar her soru anında tuzak analiziyle açıklanmıştır.</p>
</div>

<div class="card">
  <div class="card-header">
    <div>
      <div class="card-title">📝 ET3 LSK Sınav Simülasyonu (35 Soru • 50 Dakika)</div>
      <div style="font-size:13px;color:var(--text-muted)">V01–V12 Tüm Konular • Yanlışları Filtrele • Anında Puan &amp; Tuzak Analizi</div>
    </div>
    <span class="slide-badge">35 SORU • V01–V12</span>
  </div>
  <div id="quiz-mount"></div>
</div>

<div style="text-align:right;margin-top:16px">
  <button class="done-toggle" data-done="sec-et3-quiz" type="button">☐ Tamamlandı İşaretle</button>
</div>
`;
