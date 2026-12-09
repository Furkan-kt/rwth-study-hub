/* ============================================================================
   HÖMA 3 İZLENECEKLER — Kapitel 1–9 + Altklausur Verified Video Data
   3 Seviye:
     tier 1 = Giriş Seviyesi (Öğrenme & Temel Atma)
     tier 2 = Geliştirme (Hafif Zorlukta Soru Çözümleri)
     tier 3 = Üst Seviye (Konu Anlatımı & Güzel Soru Çözümleri)
   ============================================================================ */
window.HM3_WATCHLIST_DATA = (function () {
  'use strict';

  const TIERS = {
    1: {
      id: 1,
      badge: 'Seviye 1 · Giriş',
      title: 'Giriş Seviyesi — Öğrenme & Temel Atma',
      desc: 'Konunun mantığını, tanımlarını ve temel formüllerini sıfırdan oturt.'
    },
    2: {
      id: 2,
      badge: 'Seviye 2 · Geliştirme',
      title: 'Geliştirme — Hafif Zorlukta Soru Çözümleri',
      desc: 'Formülleri el alışkanlığına dönüştüren klasik uygulama ve egzersiz videoları.'
    },
    3: {
      id: 3,
      badge: 'Seviye 3 · Üst Seviye',
      title: 'Üst Seviye — Derin Konu Anlatımı & Güzel Soru Çözümleri',
      desc: 'RWTH sınav seviyesinde teori, ispat, tuzaklar ve seçkin Klausur tarzı sorular.'
    }
  };

  const PL = {
    BUDERS_51: 'https://www.youtube.com/playlist?list=PLLVGuhNGt2YpQcgQOUiGzXTcraSxHgAX7',
    BUDERS_UNIFORM: 'https://www.youtube.com/playlist?list=PLcNWqzWzYG2tZG2rXQ9chGJfdbSZx6EFs',
    BUDERS_FOURIER: 'https://www.youtube.com/playlist?list=PLcNWqzWzYG2t5Mh6D1ByEXNno9IMvQUiK',
    MP_VEKTOR: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUFu0M_b4blavUK22RojO9yT',
    MP_KURVE: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUF20lFvMg8qV0JjOAxvoheE',
    MP_MEHRDIM: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUFWkyzoxUmb4jlmuh9OT2p8',
    MP_OBERFL: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUFwfddkX7EvQvUrKXcoMocK',
    MP_SAETZE: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUF1DBV3wX58OUCFbqU5QqGG',
    MP_STOCH: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUEg1lNyL98U5atQOUeXLUti',
    MP_ALTKL: 'https://www.youtube.com/playlist?list=PLvBnQVOJXCUFPtdgDrMAGfX8Oi812C-yM',
    TREFOR_VC: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxfW0GMqeUE1bLKaYor6kbHa',
    TREFOR_FS: 'https://www.youtube.com/playlist?list=PLHXZ9OQGMqxdhXcPyNciLdpvfmAjS82hR',
    SONNENSEITE_VA: 'https://www.youtube.com/playlist?list=PLkBcOKS2Ur9QaOtfcc1FIy_pV6PiWkZ6B',
    BS_MULTIDIM: 'https://www.youtube.com/playlist?list=PLBh2i93oe2qs_AtY4fAxLz-cKkFJha1cb',
    BS_REAL: 'https://www.youtube.com/playlist?list=PLBh2i93oe2quABbNq4I_-hyjhW8eOdgrO',
    BPRP_FEYNMAN: 'https://www.youtube.com/playlist?list=PLj7p5OoL6vGyeORc3xvis4FrFIbLwMxzF',
    STAT110: 'https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo',
    UNICOURSE_HM3: 'https://www.youtube.com/playlist?list=PLatkKaqUwF9NJUIScDoRHWdrnXSjnEJf7'
  };

  function v(id, tier, title, channel, lang, ref, url, note) {
    return { id, tier, title, channel, lang, ref, url, note: note || '' };
  }

  const CHAPTERS = [
    {
      id: 'k1',
      code: 'K01',
      group: 'vektor',
      title: 'Kapitel 1 — Vektoranalysis',
      subtitle: 'Vektör Alanları, Gradient, Yönlü Türev, Divergenz, Rotation & Vektorpotential',
      studyHubNote: 'Videolar bittikten sonra RWTH Study Hub Kap. 1 ve Übungsblatt 1–2 üzerinden Levi-Civita (ε_ijk), Graßmann özdeşliği, radyal alanlar ve Coulomb potansiyelini tamamla.',
      studyLinks: [
        { label: 'Skript Kap. 1', href: '../index.html#sec-hm3-k1-grad' },
        { label: 'Übung Blatt 1–2', href: '../uebung-kgu/index.html#sec-huk-b1' },
        { label: 'Kap. 1 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k1' }
      ],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'MathePeter — Vektoranalysis (9)', url: PL.MP_VEKTOR, lang: 'DE' }
      ],
      videos: [
        // Seviye 1
        v('k1-01', 1, 'Divergence and curl: The language of Maxwell\'s equations, fluid flow, and more', '3Blue1Brown', 'EN', 'Sezgi · 15 dk', 'https://www.youtube.com/watch?v=rB83DpBJQsE', 'Div ve Rot kavramlarının görsel ve fiziksel sezgisini bir kerede oturtur.'),
        v('k1-02', 1, 'Vektör Alanı Nedir? (Vector Fields)', 'BUders', 'TR', '51’lik Liste #1', 'https://www.youtube.com/watch?v=IHXNjV1Uli0'),
        v('k1-03', 1, 'Gradyan Vektörü (Gradient Vector)', 'BUders', 'TR', '51’lik Liste #2', 'https://www.youtube.com/watch?v=FsgaCDfcETs'),
        v('k1-04', 1, 'Yönlü Türev (Directional Derivative)', 'BUders', 'TR', '51’lik Liste #3', 'https://www.youtube.com/watch?v=p62_BWxo5LM', 'Übungsblatt 1 Richtungsableitung temeli.'),
        v('k1-05', 1, 'Gradyan Vektör Alanı (Gradient Vector Fields)', 'BUders', 'TR', '51’lik Liste #4', 'https://www.youtube.com/watch?v=el9qmQs-sy0'),
        v('k1-06', 1, 'Vektör Alanlarının Curl ve Diverjansını Bulma', 'BUders', 'TR', '51’lik Liste #10', 'https://www.youtube.com/watch?v=qggQVwZRmZs'),
        // Seviye 2
        v('k1-07', 2, 'Curl ve Diverjans Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #11', 'https://www.youtube.com/watch?v=D6rVMNcRtYs'),
        v('k1-08', 2, 'Curl ve Diverjans Örnek Soru-2', 'BUders', 'TR', '51’lik Liste #12', 'https://www.youtube.com/watch?v=M7xt0XYMfqU'),
        v('k1-09', 2, 'Gradient, Rotation, Divergenz | Differentialoperatoren Vektoranalysis', 'MathePeter', 'DE', 'Vektoranalysis #1', 'https://www.youtube.com/watch?v=96wUxg_3gbw', 'Almanca sınav terminolojisine geçiş.'),
        v('k1-10', 2, 'Rotation eines Vektorfeldes + Beispiel', 'MathePeter', 'DE', 'Vektoranalysis #2', 'https://www.youtube.com/watch?v=NaZ94sMnHjs'),
        v('k1-11', 2, 'Divergenz eines Vektorfeldes + Beispiel', 'MathePeter', 'DE', 'Vektoranalysis #3', 'https://www.youtube.com/watch?v=qJXapyksSB8'),
        // Seviye 3
        v('k1-12', 3, 'Beweis: Gradientenfelder sind wirbelfrei, rot(grad(f)) = 0', 'MathePeter', 'DE', 'Vektoranalysis #4', 'https://www.youtube.com/watch?v=wTqx3F0m16Y', 'Skript Lemma 1.22 — her C² gradient alanı rotasyonsuzdur: rot(∇φ) = 0 — ispatı.'),
        v('k1-13', 3, 'Beweis: Wirbelfelder sind quellfrei, div(rot(v)) = 0', 'MathePeter', 'DE', 'Vektoranalysis #5', 'https://www.youtube.com/watch?v=LZJurSnHgzY', 'Skript Lemma 1.23 — div(rot E) = 0 ve rot(rot E) = ∇(div E) − ΔE — ispatı.'),
        v('k1-14', 3, 'Potentialfunktion, Skalarpotential, Gradientenfeld — Übersicht', 'MathePeter', 'DE', 'Vektoranalysis #6', 'https://www.youtube.com/watch?v=tb3KSeF0WrQ'),
        v('k1-15', 3, 'Potential berechnen — Ansatzmethode', 'MathePeter', 'DE', 'Vektoranalysis #7', 'https://www.youtube.com/watch?v=aM4ktp8yO-s'),
        v('k1-16', 3, 'Potential berechnen — Kurvenintegralmethode', 'MathePeter', 'DE', 'Vektoranalysis #8', 'https://www.youtube.com/watch?v=gtIbpqMg-Ks'),
        v('k1-17', 3, 'Vektorpotential | Bedeutung + Beispiel + Eindeutigkeit', 'MathePeter', 'DE', 'Vektoranalysis #9', 'https://www.youtube.com/watch?v=NBIG0Px_ags', 'Kap. 1.4 Vektorpotential & Eichfreiheit.')
      ]
    },

    {
      id: 'k2',
      code: 'K02',
      group: 'vektor',
      title: 'Kapitel 2 — Kurvenintegrale',
      subtitle: 'Eğri İntegrali (1. & 2. Tür), 1. Hauptsatz, Konservatif Alanlar & Potansiyel',
      studyHubNote: 'RWTH sınavında Poincaré Lemması, Sterngebiet (yıldız bölge), Homotopi ve delikli düzlem (R²\\{0\} vs R³\\{0\}) ayrımı çok kritiktir — Study Hub Kap. 2 ve Blatt 3–4 ile pekiştir.',
      studyLinks: [
        { label: 'Skript Kap. 2', href: '../index.html#sec-hm3-k2-kurve' },
        { label: 'Übung Blatt 3–4', href: '../uebung-kgu/index.html#sec-huk-b3' },
        { label: 'Kap. 2 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k2' }
      ],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'MathePeter — Kurvenintegrale (7)', url: PL.MP_KURVE, lang: 'DE' },
        { label: 'Trefor Bazett — Vector Calculus (39)', url: PL.TREFOR_VC, lang: 'EN' },
        { label: 'Die Sonnenseite — Vektoranalysis (25)', url: PL.SONNENSEITE_VA, lang: 'DE' }
      ],
      videos: [
        // Seviye 1
        v('k2-01', 1, 'Çizgi İntegrali Nedir ve Neyi Hesaplar? (Line Integral)', 'BUders', 'TR', '51’lik Liste #5', 'https://www.youtube.com/watch?v=O1AR1K6FYu0'),
        v('k2-02', 1, 'Çizgi İntegral Çeşitleri (Line Integrals)', 'BUders', 'TR', '51’lik Liste #6', 'https://www.youtube.com/watch?v=ninWdQJibyY', 'Skaler (ds) ve vektörel (dx) ayrımı.'),
        v('k2-03', 1, 'Curves, Parameterizations, and the Arclength Parameterization', 'Trefor Bazett', 'EN', 'Vector Calc #2', 'https://www.youtube.com/watch?v=rLsmajsyaEg'),
        v('k2-04', 1, 'What is a LINE INTEGRAL? // Big Idea, Derivation & Formula', 'Trefor Bazett', 'EN', 'Vector Calc #3', 'https://www.youtube.com/watch?v=WA5_a3C2iqY'),
        v('k2-05', 1, 'Line Integrals of Vector Fields // Big Idea, Definition & Formula', 'Trefor Bazett', 'EN', 'Vector Calc #8', 'https://www.youtube.com/watch?v=059LjQ2oLBM'),
        // Seviye 2
        v('k2-06', 2, 'Vektör Alanlarının Çizgi İntegralini Hesaplama', 'BUders', 'TR', '51’lik Liste #7', 'https://www.youtube.com/watch?v=pmSTkhhbvnU'),
        v('k2-07', 2, 'Line Integrals: Full Example', 'Trefor Bazett', 'EN', 'Vector Calc #4', 'https://www.youtube.com/watch?v=fqVEuFldFuA'),
        v('k2-08', 2, 'Line Integrals in 3D // Formula & Three Applications', 'Trefor Bazett', 'EN', 'Vector Calc #5', 'https://www.youtube.com/watch?v=NzepwkVoYMY'),
        v('k2-09', 2, 'Example: Computing the Line Integral of a Vector Field (Work Done)', 'Trefor Bazett', 'EN', 'Vector Calc #9', 'https://www.youtube.com/watch?v=oCgBCR2ELzY'),
        v('k2-10', 2, 'Line Integrals with respect to x or y', 'Trefor Bazett', 'EN', 'Vector Calc #10', 'https://www.youtube.com/watch?v=2fcT5X5tUvM'),
        v('k2-11', 2, 'Flow Integrals and Circulation // Big Idea, Formula & Examples', 'Trefor Bazett', 'EN', 'Vector Calc #11', 'https://www.youtube.com/watch?v=iXQpDrWrizc'),
        v('k2-12', 2, 'Kurvenintegrale 1. Art (skalar) | Einfach erklärt!', 'MathePeter', 'DE', 'Kurvenintegrale #1', 'https://www.youtube.com/watch?v=NrwFnYy42JQ'),
        v('k2-13', 2, 'Kurvenintegral 1. Art — BEISPIEL: Masse eines Drahtes entlang einer Helix', 'MathePeter', 'DE', 'Kurvenintegrale #2', 'https://www.youtube.com/watch?v=8XcqTg1NPKg'),
        v('k2-14', 2, 'Kurvenintegrale 2. Art / Arbeitsintegral (vektoriell) | Einfach Erklärt!', 'MathePeter', 'DE', 'Kurvenintegrale #6', 'https://www.youtube.com/watch?v=HmgkyI_Q0Oo'),
        // Seviye 3
        v('k2-15', 3, 'Conservative Vector Fields', 'Trefor Bazett', 'EN', 'Vector Calc #13', 'https://www.youtube.com/watch?v=76nzOtupeRc'),
        v('k2-16', 3, 'The Fundamental Theorem of Line Integrals // Big Idea & Proof', 'Trefor Bazett', 'EN', 'Vector Calc #14', 'https://www.youtube.com/watch?v=we88mTXj6Yc', 'Skript Satz 2.11 (1. Hauptsatz).'),
        v('k2-17', 3, 'How to Test if a Vector Field is Conservative', 'Trefor Bazett', 'EN', 'Vector Calc #15', 'https://www.youtube.com/watch?v=ZGUvyGeNT44', 'Simply connected / topoloji uyarısı.'),
        v('k2-18', 3, 'Finding the scalar potential function for a conservative vector field', 'Trefor Bazett', 'EN', 'Vector Calc #16', 'https://www.youtube.com/watch?v=jlza4rEFXKM'),
        v('k2-19', 3, 'ANALYSIS KLAUSUR Kurvenintegral 2. Art — Lösung mit Potentialfunktion und allgemein', 'MathePeter', 'DE', 'Kurvenintegrale #7', 'https://www.youtube.com/watch?v=dHpcJ0Kodn8', 'Birebir Alman üniversite sınav çözümü.'),
        v('k2-20', 3, 'Vektoranalysis 6 | Orientierte Kurvenintegrale über Vektorfelder', 'Die Sonnenseite', 'DE', 'Vektoranalysis #6', 'https://www.youtube.com/watch?v=ZL8OVEtxApc'),
        v('k2-21', 3, 'Vektoranalysis 7 | Aufgabe zu Kurvenintegralen über Vektorfelder', 'Die Sonnenseite', 'DE', 'Vektoranalysis #7', 'https://www.youtube.com/watch?v=dbkS7R1boT8'),
        v('k2-22', 3, 'Vektoranalysis 8 | Weitere Aufgabe zu Kurvenintegrale über Vektorfelder', 'Die Sonnenseite', 'DE', 'Vektoranalysis #8', 'https://www.youtube.com/watch?v=c9eYmzbKQN8'),
        v('k2-23', 3, 'Vektoranalysis 10 | Aufgabe zu nicht-konservativen Vektorfeldern', 'Die Sonnenseite', 'DE', 'Vektoranalysis #9', 'https://www.youtube.com/watch?v=ATZ5c-r542o', 'Konservatif olmayan alan karşı-örneği.'),
        v('k2-24', 3, 'Vektoranalysis 9 | Potentiale', 'Die Sonnenseite', 'DE', 'Vektoranalysis #10', 'https://www.youtube.com/watch?v=3hylFBK6gTY'),
        v('k2-25', 3, 'Vektoranalysis 11 | Aufgabe zu Potentialen', 'Die Sonnenseite', 'DE', 'Vektoranalysis #11', 'https://www.youtube.com/watch?v=H7Bnp8uBmNU')
      ]
    },

    {
      id: 'k3',
      code: 'K03',
      group: 'vektor',
      title: 'Kapitel 3 — Parameter- & Mehrfachintegrale',
      subtitle: 'Leibniz Kuralı, Majorantenkriterium, Çift & Üç Katlı İntegraller, Fubini & Normalbereich',
      studyHubNote: 'Kap. 3.1–3.2 (Parameterintegrale & Majorantenkriterium) 51’lik listede hiç yoktur; Blatt 2 & 5 (Gauß integrali, Leibniz) ile birlikte Blatt 6 (A21 Fubini sınırları, A22 Cavalieri, A23/B15 Normalbereich, B13 sıra değişimi, B14 Schwerpunkt) ve Blatt 7 (A25–A26, B16 3B hacim) çözümlerini mutlaka tamamla.',
      studyLinks: [
        { label: 'Skript Kap. 3', href: '../index.html#sec-hm3-k3-mehrfach' },
        { label: 'Blatt 5 (Param. & Gauß)', href: '../uebung-kgu/index.html#sec-huk-b5' },
        { label: 'Blatt 6 (Fubini & 2B)', href: '../uebung-kgu/index.html#sec-huk-b6' },
        { label: 'Blatt 7 (3B Normalbereich)', href: '../uebung-kgu/index.html#sec-huk-b7' },
        { label: 'Kap. 3 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k3' }
      ],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'MathePeter — Mehrdimensionale Int. (41)', url: PL.MP_MEHRDIM, lang: 'DE' },
        { label: 'blackpenredpen — Feynman’s Trick (6)', url: PL.BPRP_FEYNMAN, lang: 'EN' },
        { label: 'Bright Side — Multidimensional Int. (19)', url: PL.BS_MULTIDIM, lang: 'EN' }
      ],
      videos: [
        // Seviye 1
        v('k3-01', 1, 'Parameterintegrale ableiten (Leibnizregel) + Beispiele', 'MathePeter', 'DE', 'Tekil Video', 'https://www.youtube.com/watch?v=F_BQIVij5X0', 'Kap. 3.1 Leibniz kuralının net girişi.'),
        v('k3-02', 1, 'Çift Katlı İntegral Nedir ve Neyi Hesaplar? (Double Integral)', 'BUders', 'TR', '51’lik Liste #22', 'https://www.youtube.com/watch?v=0GebnSN7Obo'),
        v('k3-03', 1, 'Çift Katlı İntegralde Sınır Belirleme (Double Integral)', 'BUders', 'TR', '51’lik Liste #23', 'https://www.youtube.com/watch?v=ajAe-BV0CFE', '2B Normalbereich sınır kurma temeli.'),
        v('k3-04', 1, 'Üç Katlı İntegral Neyi Hesaplar? (Triple Integral)', 'BUders', 'TR', '51’lik Liste #43', 'https://www.youtube.com/watch?v=kM4U2Lyr3N0'),
        v('k3-05', 1, 'Üç Katlı İntegral Hesaplamada Bilinmesi Gereken Grafik Çizimleri', 'BUders', 'TR', '51’lik Liste #45', 'https://www.youtube.com/watch?v=rlydXwmbJTY'),
        v('k3-06', 1, 'Mehrdimensionale Integration | Bedeutung + Anwendung', 'MathePeter', 'DE', 'Mehrdim. Int. #1', 'https://www.youtube.com/watch?v=H1Pj4SMVZ8s'),
        v('k3-07', 1, 'Mehrfache Integration (1 von 3): Übersicht zum Rechnen', 'MathePeter', 'DE', 'Mehrdim. Int. #3', 'https://www.youtube.com/watch?v=99smCU5xlaI'),
        // Seviye 2
        v('k3-08', 2, 'Feynman\'s Technique of Integration', 'blackpenredpen', 'EN', 'Feynman #1', 'https://www.youtube.com/watch?v=YO38MCdj-GM', 'Parametreye göre türev alma pratiği.'),
        v('k3-09', 2, 'Integral of sin(x)/x from 0 to inf by Feynman\'s Technique', 'blackpenredpen', 'EN', 'Feynman #2', 'https://www.youtube.com/watch?v=s1zhYD4x6mY', 'Genelleştirilmiş parametre integrali örneği.'),
        v('k3-10', 2, 'Sınırları Verilmiş Çift Katlı İntegralleri Hesaplama', 'BUders', 'TR', '51’lik Liste #24', 'https://www.youtube.com/watch?v=G2TqwCO_Q2U'),
        v('k3-11', 2, 'Çift Katlı İntegralde İntegral Alma Sırasını Değiştirme', 'BUders', 'TR', '51’lik Liste #25', 'https://www.youtube.com/watch?v=t1zi6vFd0p8', 'Fubini ile sıra değiştirme: Skript Bsp. 3.10 ile Blatt 6 B13(a)–(b) (ln(y)·y^x ve x·e^(xy)) ve A23 iki yönlü Normalbereich kurulumunun doğrudan temeli.'),
        v('k3-12', 2, 'Çift Katlı İntegral Yardımıyla Alan Hesaplama', 'BUders', 'TR', '51’lik Liste #39', 'https://www.youtube.com/watch?v=6RHaY_OaE5c', 'Blatt 6 B14 (parabol dilimi Schwerpunkt) ve B15 (kutupsalsız 4 parçalı halka) için ön ısınma.'),
        v('k3-13', 2, 'Sınırları Verilmiş Üç Katlı İntegralleri Hesaplama', 'BUders', 'TR', '51’lik Liste #44', 'https://www.youtube.com/watch?v=8aGTGtpqrmE'),
        v('k3-14', 2, 'Üç Katlı İntegralde Sınır Belirleme', 'BUders', 'TR', '51’lik Liste #46', 'https://www.youtube.com/watch?v=NKprMVm1sRI', '3B Normalbereich kurma — Blatt 7 A25 (kesik koni & oktaeder), A26 (eğik silindir) ve B16 (çeyrek küre) ile birebir.'),
        v('k3-15', 2, 'PRÜFUNG Gebietsintegral mit zwei Variablen: Doppelintegral cos(x+y)', 'MathePeter', 'DE', 'Mehrdim. Int. #7', 'https://www.youtube.com/watch?v=bfL0kO6zcck'),
        // Seviye 3
        v('k3-16', 3, 'The Leibniz rule for integrals: The Derivation', 'Flammable Maths', 'EN', 'Tekil Video · 17 dk', 'https://www.youtube.com/watch?v=wkh1Y7R1sOw', 'Skript Satz 3.3 — Leibniz kuralı: d/dy ∫_{α(y)}^{β(y)} f(x,y) dx = ∫ ∂_y f dx + f(β(y),y)β′(y) − f(α(y),y)α′(y) — tam türetimi.'),
        v('k3-17', 3, 'The Dirichlet Integral is destroyed by Feynman\'s Trick', 'Trefor Bazett', 'EN', 'Tekil Video · 8 dk', 'https://www.youtube.com/watch?v=ZZccxuOpb4k'),
        v('k3-18', 3, 'The integral that breaks Feynman\'s trick', 'Michael Penn', 'EN', 'Tekil Video · 11 dk', 'https://www.youtube.com/watch?v=fOfNSxl_AUQ', 'Majorantenkriterium olmadan neden türev alınamaz? (Skript Bsp. 3.4 — Dirichlet integrali karşı-örneği: ∫₀^∞ (sin(tx)/t) dt = (π/2)sgn(x) (x=0\'da süreksiz)).'),
        v('k3-19', 3, 'Multidimensional Integration 3 | Fubini\'s Theorem', 'Bright Side of Maths', 'EN', 'Multidim. Int. #3', 'https://www.youtube.com/watch?v=enVTN9kIuE4', 'Fubini koşullarının ne zaman bozulduğunu Blatt 6 A21 ((2−xy)xy·e^(−xy) karşı-örneği: 0 ≠ 1) ile karşılaştır.'),
        v('k3-20', 3, 'Multidimensional Integration 4 | Fubini\'s Theorem in Action', 'Bright Side of Maths', 'EN', 'Multidim. Int. #4', 'https://www.youtube.com/watch?v=mUrJgqmTFds', 'Cavalieri kesit yöntemi (Blatt 6 A22 koni & Blatt 7 B16 çeyrek küre) ile eşleştir.'),
        v('k3-21', 3, 'Multidimensional Integration 12 | Differentiation Under The Integral Sign', 'Bright Side of Maths', 'EN', 'Multidim. Int. #12', 'https://www.youtube.com/watch?v=wVHf7eZfUl0', 'Majorantenkriterium teorik ispatı.'),
        v('k3-22', 3, 'Gaußsches Fehlerintegral: Integral e^(-t²/2) von -∞ bis +∞', 'MathePeter', 'DE', 'Mehrdim. Int. #6', 'https://www.youtube.com/watch?v=Ge5IWPttZ08', 'Übungsblatt 5 Gauß integrali ile birebir.'),
        v('k3-23', 3, 'KLAUSUR Doppelintegral lösen: x·e^(x·y) über [0,a]×[0,b]', 'MathePeter', 'DE', 'Mehrdim. Int. #8', 'https://www.youtube.com/watch?v=FhEGl5JrgsM', 'Blatt 6 B13(b) KGÜ görevi ile birebir aynı integral (a=b=1 → e−2)! Önce y’ye göre integre et.'),
        v('k3-24', 3, 'Volumenintegral Grenzen bestimmen + Polarkoordinaten', 'MathePeter', 'DE', 'Mehrdim. Int. #9', 'https://www.youtube.com/watch?v=lHmjB1rt5I0'),
        v('k3-25', 3, 'Zylinder durchstößt Kugel — Volumen berechnen', 'MathePeter', 'DE', 'Mehrdim. Int. #10', 'https://www.youtube.com/watch?v=5DkgebXzF-M', 'Skript Bsp. 3.22 — iki birim silindirin 1. oktanttaki kesişimi (0≤x≤1, 0≤y,z≤√(1−x²)) üzerinde 3B integral — tarzı 3B kesişim hacmi.')
      ]
    },

    {
      id: 'k4',
      code: 'K04',
      group: 'vektor',
      title: 'Kapitel 4 — Düzlemde İntegral Teoremleri',
      subtitle: '2B Stokes / Green Teoremi, 2B Gauß Diverjans Teoremi & Planimeter Alan Formülü',
      studyHubNote: 'Pozitif sınır yönelimi (sol el kuralı), çok delikli bölgede iç sınırların CW dönüşü ve F⊥ = (−F₂, F₁) köprüsünü Study Hub Kap. 4 ile birlikte Blatt 6 A24 (üçgende 2B Stokes = 2) ve Blatt 7 B17 (iki delikli diskte alan = 17π/2) çözümlerinden pekiştir.',
      studyLinks: [
        { label: 'Skript Kap. 4', href: '../index.html#sec-hm3-k4-stokes' },
        { label: 'Blatt 6 · A24 (2B Stokes)', href: '../uebung-kgu/index.html#sec-huk-b6/auf-a24' },
        { label: 'Blatt 7 · B17 (2 Delikli Yönelim)', href: '../uebung-kgu/index.html#sec-huk-b7/auf-b17' },
        { label: 'Kap. 4 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k4' }
      ],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'Trefor Bazett — Vector Calculus (39)', url: PL.TREFOR_VC, lang: 'EN' },
        { label: 'MathePeter — Integralsätze (8)', url: PL.MP_SAETZE, lang: 'DE' }
      ],
      videos: [
        // Seviye 1
        v('k4-01', 1, 'Green Teoremi (Green\'s Theorem)', 'BUders', 'TR', '51’lik Liste #8', 'https://www.youtube.com/watch?v=lGgv2TJAv5A', 'RWTH Skript’te Satz 4.3 (2B Stokes) — Blatt 6 A24 üçgeninde doğrudan sınır + alan karşılaştırmasını çöz.'),
        v('k4-02', 1, 'Integralsatz von Green Einfach erklärt | Herleitung + Beispiel', 'MathePeter', 'DE', 'Integralsätze #6', 'https://www.youtube.com/watch?v=krzWPY9cy7o'),
        // Seviye 2
        v('k4-03', 2, 'Green Teoremi ile Alan Hesaplama (Area with Green\'s Theorem)', 'BUders', 'TR', '51’lik Liste #9', 'https://www.youtube.com/watch?v=31Ka3z1qR00', 'Skript Bsp. 4.8 Planimeter formülü ½∮(x dy − y dx) ve Blatt 7 B17 (iki delikli diskte dış CCW +9π, iç delikler CW −π/4−π/4 = 17π/2) ile birebir.'),
        v('k4-04', 2, 'Curl, Circulation, and Green\'s Theorem', 'Trefor Bazett', 'EN', 'Vector Calc #18', 'https://www.youtube.com/watch?v=JB99RbQAilI'),
        v('k4-05', 2, 'Divergence, Flux, and Green\'s Theorem (2D Gauß)', 'Trefor Bazett', 'EN', 'Vector Calc #19', 'https://www.youtube.com/watch?v=GsjJs71SBec', 'Skript Satz 4.7 (2B Gauß / Diverjans).'),
        // Seviye 3
        v('k4-06', 3, 'Example: Using Green\'s Theorem to Compute Circulation & Flux', 'Trefor Bazett', 'EN', 'Vector Calc #20', 'https://www.youtube.com/watch?v=ig62HfJLCG0', '2B Stokes ve 2B Gauß’un aynı problemde karşılaştırmalı çözümü.')
      ]
    },

    {
      id: 'k5',
      code: 'K05',
      group: 'vektor',
      title: 'Kapitel 5 — Transformationssatz',
      subtitle: 'Değişken Değiştirme, Jakobiyen Determinantı, Kutupsal, Silindirik & Küresel Koordinatlar',
      studyHubNote: 'Küresel koordinatlarda Alman ders notlarındaki açı tanımları (θ kutup açısı vs. enlem açısı) ile Amerikan kaynakları arasında fark olabileceğinden Jakobiyen çarpanı r²·sin(θ) / r²·cos(φ) kontrolünü hep yap.',
      studyLinks: [],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'MathePeter — Mehrdimensionale Int. (41)', url: PL.MP_MEHRDIM, lang: 'DE' },
        { label: 'Bright Side — Multidimensional Int. (19)', url: PL.BS_MULTIDIM, lang: 'EN' }
      ],
      videos: [
        // Seviye 1
        v('k5-01', 1, 'Kutupsal Koordinatlar Nedir? (Polar Coordinates)', 'BUders', 'TR', '51’lik Liste #40', 'https://www.youtube.com/watch?v=gISmBTNmjzY'),
        v('k5-02', 1, 'Kartezyen Koordinatları Silindirik Koordinatlara Dönüştürme', 'BUders', 'TR', '51’lik Liste #13', 'https://www.youtube.com/watch?v=u69yOGW8AKE'),
        v('k5-03', 1, 'Kartezyen Koordinatlardaki Fonksiyonları Silindirik Koordinatlara Dönüştürme', 'BUders', 'TR', '51’lik Liste #14', 'https://www.youtube.com/watch?v=GCbUcu_erdo'),
        v('k5-04', 1, 'Kartezyen Koordinatları Küresel Koordinatlara Dönüştürme', 'BUders', 'TR', '51’lik Liste #15', 'https://www.youtube.com/watch?v=rZVP6-T3xEE'),
        v('k5-05', 1, 'Kartezyen Koordinatlardaki Fonksiyonları Küresel Koordinatlara Dönüştürme', 'BUders', 'TR', '51’lik Liste #16', 'https://www.youtube.com/watch?v=IcKSNOIv6GM'),
        v('k5-06', 1, 'Jacobimatrix | Funktionalmatrix | Ableitungsmatrix + Beispiele', 'MathePeter', 'DE', 'Mehrdim. Int. #2', 'https://www.youtube.com/watch?v=t8_BvtyVnd0'),
        v('k5-07', 1, 'Mengen parametrisieren: Übersicht für Kurven & Flächen', 'MathePeter', 'DE', 'Mehrdim. Int. #11', 'https://www.youtube.com/watch?v=cW_dML-vg8o'),
        v('k5-08', 1, 'Kreise parametrisieren mit Polarkoordinaten', 'MathePeter', 'DE', 'Mehrdim. Int. #12', 'https://www.youtube.com/watch?v=B32kVKTvfC8'),
        v('k5-09', 1, 'Kugel & Sphäre parametrisieren mit Kugelkoordinaten', 'MathePeter', 'DE', 'Mehrdim. Int. #13', 'https://www.youtube.com/watch?v=LsmXzPiWOMU'),
        v('k5-10', 1, 'Polarkoordinaten und Kugelkoordinaten Einfach Erklärt!', 'MathePeter', 'DE', 'Mehrdim. Int. #14', 'https://www.youtube.com/watch?v=4unatZKE5r8'),
        // Seviye 2
        v('k5-11', 2, 'Çift Katlı İntegralde Değişken Değiştirme (Change of Variables)', 'BUders', 'TR', '51’lik Liste #26', 'https://www.youtube.com/watch?v=Cn_TxegAAG8'),
        v('k5-12', 2, 'Çift Katlı İntegralde Değişken Değiştirme Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #27', 'https://www.youtube.com/watch?v=IJcb4YWDyw4'),
        v('k5-13', 2, 'Çift Katlı İntegralleri Kutupsal Koordinatlara Dönüştürerek Çözme', 'BUders', 'TR', '51’lik Liste #41', 'https://www.youtube.com/watch?v=l28c5vWxcJI'),
        v('k5-14', 2, 'Çift Katlı İntegralde Kutupsal Koordinatlar Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #42', 'https://www.youtube.com/watch?v=ikQovhZw3Qk'),
        v('k5-15', 2, 'Üç Katlı İntegralde Silindirik Koordinatlar (Cylindrical Coordinates)', 'BUders', 'TR', '51’lik Liste #47', 'https://www.youtube.com/watch?v=4M_7oYJ27_Y'),
        v('k5-16', 2, 'Üç Katlı İntegralde Silindirik Koordinatlar Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #48', 'https://www.youtube.com/watch?v=I3-Jt92CbXA'),
        v('k5-17', 2, 'Üç Katlı İntegralde Küresel Koordinatlar (Spherical Coordinates)', 'BUders', 'TR', '51’lik Liste #49', 'https://www.youtube.com/watch?v=nhk8ed_rIaY'),
        v('k5-18', 2, 'Üç Katlı İntegralde Küresel Koordinatlar Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #50', 'https://www.youtube.com/watch?v=RcnbYXk1UMY'),
        v('k5-19', 2, 'Üç Katlı İntegralde Küresel Koordinatlar Örnek Soru-3', 'BUders', 'TR', '51’lik Liste #51', 'https://www.youtube.com/watch?v=7tMmo70E6q0'),
        // Seviye 3
        v('k5-20', 3, 'Mehrfache Integration (2 von 3): Beispiel für Transformation', 'MathePeter', 'DE', 'Mehrdim. Int. #4', 'https://www.youtube.com/watch?v=FCYNg0PfM7s'),
        v('k5-21', 3, 'Mehrfache Integration (3 von 3): Polar-, Zylinder-, Kugelkoordinaten', 'MathePeter', 'DE', 'Mehrdim. Int. #5', 'https://www.youtube.com/watch?v=3XvsMTXfM50', 'Alman sınav standardında tüm 3B dönüşümler.'),
        v('k5-22', 3, 'Multidimensional Integration 5 | Change of Variables Formula', 'Bright Side of Maths', 'EN', 'Multidim. Int. #5', 'https://www.youtube.com/watch?v=dxPJoUSa5nU'),
        v('k5-23', 3, 'Multidimensional Integration 6 | Example for Change of Variables', 'Bright Side of Maths', 'EN', 'Multidim. Int. #6', 'https://www.youtube.com/watch?v=ivff6NtwhyI'),
        v('k5-24', 3, 'Multidimensional Integration 9 | Integration with Polar Coordinates', 'Bright Side of Maths', 'EN', 'Multidim. Int. #9', 'https://www.youtube.com/watch?v=DADbC4IqPBI')
      ]
    },

    {
      id: 'k6',
      code: 'K06',
      group: 'vektor',
      title: 'Kapitel 6 — Yüzey İntegralleri & 3B Stokes–Gauß',
      subtitle: 'Yüzey Parametrizasyonu, Yüzey Alanı, 1. & 2. Tür Yüzey İntegrali, 3B Stokes & Gauß Diverjans',
      studyHubNote: 'Bu Kapitel bittiğinde elindeki 51 videoluk BUders listesinin tamamı (51/51) bitmiş olur. 3B Stokes yöneliminde dış/üst normal vektör seçimini MathePeter ve Die Sonnenseite sorularıyla mutlaka oturt.',
      studyLinks: [],
      playlists: [
        { label: 'Senin 51’lik Liste (BUders)', url: PL.BUDERS_51, lang: 'TR' },
        { label: 'MathePeter — Oberflächenintegrale (6)', url: PL.MP_OBERFL, lang: 'DE' },
        { label: 'MathePeter — Integralsätze (8)', url: PL.MP_SAETZE, lang: 'DE' },
        { label: 'Die Sonnenseite — Vektoranalysis (25)', url: PL.SONNENSEITE_VA, lang: 'DE' },
        { label: 'Trefor Bazett — Vector Calculus (39)', url: PL.TREFOR_VC, lang: 'EN' }
      ],
      videos: [
        // Seviye 1
        v('k6-01', 1, 'Yüzey İntegrallerine Giriş (Surface Integrals)', 'BUders', 'TR', '51’lik Liste #17', 'https://www.youtube.com/watch?v=tw9va890urE'),
        v('k6-02', 1, 'Yüzey Kavramı Nedir? (Surface)', 'BUders', 'TR', '51’lik Liste #18', 'https://www.youtube.com/watch?v=DnLD993pt7A'),
        v('k6-03', 1, 'Yüzeylerin Parametrize Edilme Kuralları (Surface Parametrization)', 'BUders', 'TR', '51’lik Liste #19', 'https://www.youtube.com/watch?v=glcWHFud_Y0', 'Yüzey integrallerinin kalbi — dikkatle izle.'),
        v('k6-04', 1, 'Parametrik Yüzey Gösteriminden Kartezyen Yüzey Denklemine Dönme', 'BUders', 'TR', '51’lik Liste #20', 'https://www.youtube.com/watch?v=tpb_twtYNoA'),
        v('k6-05', 1, 'Parametrik Yüzeylere Teğet Düzlem Denklemini Bulma', 'BUders', 'TR', '51’lik Liste #21', 'https://www.youtube.com/watch?v=exwP123omhI'),
        v('k6-06', 1, 'Çift Katlı İntegral Kullanarak Yüzey Alanı Hesaplama', 'BUders', 'TR', '51’lik Liste #28', 'https://www.youtube.com/watch?v=PC_KyAgVyl8'),
        // Seviye 2
        v('k6-07', 2, 'Çift Katlı İntegralle Yüzey Alanı Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #29', 'https://www.youtube.com/watch?v=RVk-m-fKmKU'),
        v('k6-08', 2, 'Çift Katlı İntegralle Yüzey Alanı Örnek Soru-2', 'BUders', 'TR', '51’lik Liste #30', 'https://www.youtube.com/watch?v=jxfZAwrqyNM'),
        v('k6-09', 2, 'Çok Değişkenli Fonksiyonların Yüzey İntegrali (1. Tür / Skaler)', 'BUders', 'TR', '51’lik Liste #31', 'https://www.youtube.com/watch?v=VCPXIx_C8h8'),
        v('k6-10', 2, 'Vektör Alanlarının Yüzey İntegrali (2. Tür / Akı · 58 dk)', 'BUders', 'TR', '51’lik Liste #32', 'https://www.youtube.com/watch?v=_Zn80xU8YMs', 'Listenin en kritik videosu.'),
        v('k6-11', 2, 'Stokes Teoremi (3B Stokes’ Theorem)', 'BUders', 'TR', '51’lik Liste #33', 'https://www.youtube.com/watch?v=WMt041icfVM'),
        v('k6-12', 2, 'Stokes Teoremi Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #34', 'https://www.youtube.com/watch?v=DwK7TLrLDJE'),
        v('k6-13', 2, 'Stokes Teoremi Örnek Soru-2', 'BUders', 'TR', '51’lik Liste #35', 'https://www.youtube.com/watch?v=mi8vI7ypFx8'),
        v('k6-14', 2, 'Diverjans Teoremi (3B Gauss Divergence Theorem)', 'BUders', 'TR', '51’lik Liste #36', 'https://www.youtube.com/watch?v=JLpZSBNUmy0'),
        v('k6-15', 2, 'Diverjans Teoremi Örnek Soru-1', 'BUders', 'TR', '51’lik Liste #37', 'https://www.youtube.com/watch?v=AnSkSxrgixg'),
        v('k6-16', 2, 'Diverjans Teoremi Örnek Soru-2', 'BUders', 'TR', '51’lik Liste #38', 'https://www.youtube.com/watch?v=SMAdvdkH8DM'),
        // Seviye 3
        v('k6-17', 3, 'Oberflächenintegrale 1. Art (skalar) | Einfach Erklärt!', 'MathePeter', 'DE', 'Mehrdim. Int. #28', 'https://www.youtube.com/watch?v=M_0Y8I1oYUk'),
        v('k6-18', 3, 'Oberflächenintegral 1. Art — BEISPIEL (Teil 1: Kartesisch)', 'MathePeter', 'DE', 'Mehrdim. Int. #29', 'https://www.youtube.com/watch?v=HIXdtsHWppA'),
        v('k6-19', 3, 'Oberflächenintegral 1. Art — BEISPIEL (Teil 2: Polarkoordinaten)', 'MathePeter', 'DE', 'Mehrdim. Int. #30', 'https://www.youtube.com/watch?v=VWNHSoFJrDo'),
        v('k6-20', 3, 'Oberflächenintegrale 2. Art / Flussintegral (vektoriell)', 'MathePeter', 'DE', 'Mehrdim. Int. #31', 'https://www.youtube.com/watch?v=-v79Y635CJk'),
        v('k6-21', 3, 'Oberflächenintegral 2. Art — BEISPIEL (Teil 1: Mantelfläche)', 'MathePeter', 'DE', 'Mehrdim. Int. #32', 'https://www.youtube.com/watch?v=jyIIpckxPx8'),
        v('k6-22', 3, 'Oberflächenintegral 2. Art — BEISPIEL (Teil 2: Grundfläche)', 'MathePeter', 'DE', 'Mehrdim. Int. #33', 'https://www.youtube.com/watch?v=6ohs0qF6HzY'),
        v('k6-23', 3, 'Integralsatz von Gauß', 'MathePeter', 'DE', 'Integralsätze #1', 'https://www.youtube.com/watch?v=T41IHNRNjhw'),
        v('k6-24', 3, 'Integralsatz von Gauß BEISPIEL | Fluss durch Würfeloberfläche', 'MathePeter', 'DE', 'Integralsätze #2', 'https://www.youtube.com/watch?v=9nXs-l1OBmk'),
        v('k6-25', 3, 'Integralsatz von Stokes (Teil 1): Arbeitsintegral = Flussintegral', 'MathePeter', 'DE', 'Integralsätze #3', 'https://www.youtube.com/watch?v=GZO-e-_dE1Q'),
        v('k6-26', 3, 'Integralsatz von Stokes (Teil 2) BEISPIEL: Zirkulation entlang eines Kreises', 'MathePeter', 'DE', 'Integralsätze #4', 'https://www.youtube.com/watch?v=1_ZA7_LYSYE'),
        v('k6-27', 3, 'Integralsatz von Stokes (Teil 3) GEGENBEISPIEL | Stokes widerlegt?', 'MathePeter', 'DE', 'Integralsätze #5', 'https://www.youtube.com/watch?v=YNFRdqKUcqQ', 'Sınav tuzaklarını anlamak için harika karşı-örnek.'),
        v('k6-28', 3, 'Vektoranalysis 19 | Orientierte Oberflächenintegrale', 'Die Sonnenseite', 'DE', 'Vektoranalysis #19', 'https://www.youtube.com/watch?v=Gax-Y-VJa8o'),
        v('k6-29', 3, 'Vektoranalysis 20 | Gaußscher Integralsatz (Divergenzsatz)', 'Die Sonnenseite', 'DE', 'Vektoranalysis #20', 'https://www.youtube.com/watch?v=JfZBEg_PjyE'),
        v('k6-30', 3, 'Vektoranalysis 21 | Satz von Stokes', 'Die Sonnenseite', 'DE', 'Vektoranalysis #21', 'https://www.youtube.com/watch?v=L7ZL12y3ATc'),
        v('k6-31', 3, 'Vektoranalysis 22 | Aufgabe zu orientierten Oberflächenintegralen', 'Die Sonnenseite', 'DE', 'Vektoranalysis #22', 'https://www.youtube.com/watch?v=6Se0MnuI9_g'),
        v('k6-32', 3, 'Vektoranalysis 23 | Aufgabe zum Satz von Gauß', 'Die Sonnenseite', 'DE', 'Vektoranalysis #23', 'https://www.youtube.com/watch?v=ekrBilkmmbE'),
        v('k6-33', 3, 'Vektoranalysis 24 | Weitere Aufgabe zum Gauß\'schen Integralsatz', 'Die Sonnenseite', 'DE', 'Vektoranalysis #24', 'https://www.youtube.com/watch?v=eUu9M2NGVyE'),
        v('k6-34', 3, 'Vektoranalysis 25 | Aufgabe zum Satz von Stokes', 'Die Sonnenseite', 'DE', 'Vektoranalysis #25', 'https://www.youtube.com/watch?v=ByOPGodgtfk')
      ]
    },

    {
      id: 'k7',
      code: 'K07',
      group: 'analiz',
      title: 'Kapitel 7 — Funktionenfolgen & -reihen',
      subtitle: 'Noktasal vs. Düzgün Yakınsaklık, Limit–Türev/İntegral Değişimi, Weierstraß M-Test & L²',
      studyHubNote: 'Banach uzayı (C⁰, ‖·‖_sup), Cauchy-Hadamard yakınsaklık yarıçapı sınır noktaları (|z−z₀| = R) ve L² yarı-norm tuzağı için videoların hemen ardından Study Hub Kap. 7’ye geç.',
      studyLinks: [
        { label: 'Skript Kap. 7', href: '../index.html#sec-hm3-k7-konv' },
        { label: 'Kap. 7 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k7' }
      ],
      playlists: [
        { label: 'BUders — Noktasal & Düzgün Yakınsaklık (26)', url: PL.BUDERS_UNIFORM, lang: 'TR' },
        { label: 'Bright Side — Real Analysis (66)', url: PL.BS_REAL, lang: 'EN' }
      ],
      videos: [
        // Seviye 1
        v('k7-01', 1, 'Fonksiyon Dizileri ve Fonksiyon Serilerine Giriş', 'BUders', 'TR', 'Düzgün Yak. #1', 'https://www.youtube.com/watch?v=-gXen3QBkAU'),
        v('k7-02', 1, 'Fonksiyon Dizileri Nedir? (Sequence of Functions)', 'BUders', 'TR', 'Düzgün Yak. #2', 'https://www.youtube.com/watch?v=sfpixImtgDE'),
        v('k7-03', 1, 'Fonksiyon Dizilerinde Noktasal Yakınsaklık (Pointwise Convergence)', 'BUders', 'TR', 'Düzgün Yak. #3', 'https://www.youtube.com/watch?v=ElCFQstSMsU'),
        v('k7-04', 1, 'Fonksiyon Dizilerinde Düzgün Yakınsaklık (Uniform Convergence)', 'BUders', 'TR', 'Düzgün Yak. #8', 'https://www.youtube.com/watch?v=v6Sk2V6AdrQ', 'ε-tüpü ve sup-norm mantığı.'),
        v('k7-05', 1, 'Fonksiyon Serileri Nedir? (Series of Functions)', 'BUders', 'TR', 'Düzgün Yak. #15', 'https://www.youtube.com/watch?v=RtljQ6Cplvk'),
        v('k7-06', 1, 'Fonksiyon Serilerinin Noktasal Yakınsaklığı', 'BUders', 'TR', 'Düzgün Yak. #16', 'https://www.youtube.com/watch?v=rMS0pZywWls'),
        // Seviye 2
        v('k7-07', 2, 'Fonksiyon Dizilerinde Noktasal Yakınsaklık Örnek Soru-1', 'BUders', 'TR', 'Düzgün Yak. #4', 'https://www.youtube.com/watch?v=jngvx7F7NJY'),
        v('k7-08', 2, 'Fonksiyon Dizilerinde Noktasal Yakınsaklık Örnek Soru-2', 'BUders', 'TR', 'Düzgün Yak. #5', 'https://www.youtube.com/watch?v=LnaQuETlXqg'),
        v('k7-09', 2, 'Fonksiyon Dizilerinde Noktasal Yakınsaklık Örnek Soru-3', 'BUders', 'TR', 'Düzgün Yak. #6', 'https://www.youtube.com/watch?v=NuYjDqCVJVE'),
        v('k7-10', 2, 'Fonksiyon Dizilerinde Noktasal Yakınsaklık Örnek Soru-4', 'BUders', 'TR', 'Düzgün Yak. #7', 'https://www.youtube.com/watch?v=b6d5q-zHTDo'),
        v('k7-11', 2, 'Fonksiyon Dizilerinde Düzgün Yakınsaklık Örnek Soru-1', 'BUders', 'TR', 'Düzgün Yak. #9', 'https://www.youtube.com/watch?v=uvVeQ5bRIfs'),
        v('k7-12', 2, 'Fonksiyon Dizilerinde Düzgün Yakınsaklık Örnek Soru-2', 'BUders', 'TR', 'Düzgün Yak. #10', 'https://www.youtube.com/watch?v=oBRPihEfRbk'),
        v('k7-13', 2, 'Fonksiyon Dizilerinde Düzgün Yakınsaklık Örnek Soru-3', 'BUders', 'TR', 'Düzgün Yak. #11', 'https://www.youtube.com/watch?v=ylYPXRLSbyI'),
        v('k7-14', 2, 'Fonksiyon Dizilerinde Düzgün Yakınsaklık Örnek Soru-4', 'BUders', 'TR', 'Düzgün Yak. #12', 'https://www.youtube.com/watch?v=jUWK7e81QQw'),
        v('k7-15', 2, 'Fonksiyon Serilerinde Noktasal Yakınsaklık Örnek Soru-1', 'BUders', 'TR', 'Düzgün Yak. #17', 'https://www.youtube.com/watch?v=C2KuTok8fHc'),
        v('k7-16', 2, 'Fonksiyon Serilerinde Noktasal Yakınsaklık Örnek Soru-2', 'BUders', 'TR', 'Düzgün Yak. #18', 'https://www.youtube.com/watch?v=yHN3VUcXxns'),
        v('k7-17', 2, 'Fonksiyon Serilerinde Noktasal Yakınsaklık Örnek Soru-3', 'BUders', 'TR', 'Düzgün Yak. #19', 'https://www.youtube.com/watch?v=Pe7XoUZVrkY'),
        v('k7-18', 2, 'Fonksiyon Serilerinde Noktasal Yakınsaklık Örnek Soru-4', 'BUders', 'TR', 'Düzgün Yak. #20', 'https://www.youtube.com/watch?v=USa_Ghr4j3Q'),
        v('k7-19', 2, 'Fonksiyon Serilerinde Noktasal Yakınsaklık Örnek Soru-5', 'BUders', 'TR', 'Düzgün Yak. #21', 'https://www.youtube.com/watch?v=2-WzGhacXc8'),
        // Seviye 3
        v('k7-20', 3, 'Düzgün Yakınsak Fonksiyon Dizilerinde Limit ile İntegralin Yer Değişimi', 'BUders', 'TR', 'Düzgün Yak. #13', 'https://www.youtube.com/watch?v=zxVKicGlGtU', 'Skript Satz 7.6 — limit–integral takası: [a,b]\'de fₙ → f düzgün yakınsaksa lim ∫_a^b fₙ dx = ∫_a^b f dx.'),
        v('k7-21', 3, 'Düzgün Yakınsak Fonksiyon Dizilerinde Limit ile Türevin Yer Değişimi', 'BUders', 'TR', 'Düzgün Yak. #14', 'https://www.youtube.com/watch?v=GvaCu-PnyKw', 'Skript Satz 7.8 — f_n\' düzgün yakınsaklık şartı!'),
        v('k7-22', 3, 'Fonksiyon Serilerinde Düzgün Yakınsaklık Kontrol Yöntemleri', 'BUders', 'TR', 'Düzgün Yak. #22', 'https://www.youtube.com/watch?v=qUXRvFk5fKM'),
        v('k7-23', 3, 'Supremum Testi ile Düzgün Yakınsaklık Kontrolü', 'BUders', 'TR', 'Düzgün Yak. #23', 'https://www.youtube.com/watch?v=MwuO009BXJI'),
        v('k7-24', 3, 'Süreklilik Testi ile Düzgün Yakınsaklık Kontrolü', 'BUders', 'TR', 'Düzgün Yak. #24', 'https://www.youtube.com/watch?v=b2WorUUu8Lc'),
        v('k7-25', 3, 'Weierstrass M-Testi (Uniform Convergence)', 'BUders', 'TR', 'Düzgün Yak. #25', 'https://www.youtube.com/watch?v=jrHii0BlMp4', 'Skript Satz 7.9 — Weierstraß M-Testi: |gₖ(x)| ≤ Mₖ ve ∑Mₖ < ∞ ⇒ ∑gₖ(x) düzgün yakınsar.'),
        v('k7-26', 3, 'Basel Serisi (π²/6 Köprüsü)', 'BUders', 'TR', 'Düzgün Yak. #26', 'https://www.youtube.com/watch?v=-qAaTT458Cg'),
        v('k7-27', 3, 'Real Analysis 24 | Pointwise Convergence', 'Bright Side of Maths', 'EN', 'Real Analysis #24', 'https://www.youtube.com/watch?v=Kq_KZpljeXo'),
        v('k7-28', 3, 'Real Analysis 25 | Uniform Convergence', 'Bright Side of Maths', 'EN', 'Real Analysis #25', 'https://www.youtube.com/watch?v=O2HKxNcom7g'),
        v('k7-29', 3, 'Real Analysis 37 | Uniform Convergence for Differentiable Functions', 'Bright Side of Maths', 'EN', 'Real Analysis #37', 'https://www.youtube.com/watch?v=PwkaPb_sCVQ'),
        v('k7-30', 3, 'Real Analysis 38 | Examples of Derivatives and Power Series', 'Bright Side of Maths', 'EN', 'Real Analysis #38', 'https://www.youtube.com/watch?v=93i7uKScVvc'),
        v('k7-31', 3, 'Weierstrass M-Test (Rigorous Proof & Examples)', 'Bright Side of Maths', 'EN', 'Real Analysis #59', 'https://www.youtube.com/watch?v=tx6W7t-STC8')
      ]
    },

    {
      id: 'k8',
      code: 'K08',
      group: 'analiz',
      title: 'Kapitel 8 — Fourierreihen',
      subtitle: 'Reel & Kompleks Fourier Serileri, Tek/Çift Simetri, Parseval, Dirichlet Çekirdeği & Yakınsaklık',
      studyHubNote: 'RWTH Skript’te a₀/2 normalizasyonu, b_k = −2·Im(c_k) işareti, Dirichlet çekirdeği D_N(t) (Blatt 7 B18), tek/çift simetri & |sin x| (Blatt 7 A27–A28) ve Blatt 8’deki ileri teknikleri (A29 x·sin x, A30 Faltung χ∗χ, A31 2L-periyot e^t, A32/B19 yarım dalga & testere, B20 parçalı C¹ türev, B21 Gibbs ~%8,95 aşım) mutlaka birlikte çalış.',
      studyLinks: [
        { label: 'Skript Kap. 8', href: '../index.html#sec-hm3-k8-poly' },
        { label: 'Blatt 7 (A27–28 & B18)', href: '../uebung-kgu/index.html#sec-huk-b7/auf-a27' },
        { label: 'Blatt 8 (Faltung & Gibbs)', href: '../uebung-kgu/index.html#sec-huk-b8' },
        { label: 'Lab 4: Fourier & Gibbs', href: '../uebung-kgu/index.html#sec-huk-labs-quiz/lab-huk-fourier-gibbs' },
        { label: 'Kap. 8 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k8' }
      ],
      playlists: [
        { label: 'Trefor Bazett — Fourier Series (5)', url: PL.TREFOR_FS, lang: 'EN' },
        { label: 'BUders — Fourier Serileri (30)', url: PL.BUDERS_FOURIER, lang: 'TR' }
      ],
      videos: [
        // Seviye 1
        v('k8-01', 1, 'But what is a Fourier series? From heat flow to drawing with circles', '3Blue1Brown', 'EN', 'Sezgi · 24 dk', 'https://www.youtube.com/watch?v=r6sGWTCMz2k', 'Fourier fikrini bir daha unutmayacağın şekilde görselleştirir.'),
        v('k8-02', 1, 'Intro to FOURIER SERIES: The Big Idea', 'Trefor Bazett', 'EN', 'Fourier #1', 'https://www.youtube.com/watch?v=wmCIrpLBFds'),
        v('k8-03', 1, 'How to Compute a FOURIER SERIES // Formulas & Full Example', 'Trefor Bazett', 'EN', 'Fourier #2', 'https://www.youtube.com/watch?v=ijQaTAT3kOg'),
        v('k8-04', 1, 'Computing the Fourier Series of EVEN or ODD Functions', 'Trefor Bazett', 'EN', 'Fourier #3', 'https://www.youtube.com/watch?v=Gs14OvCSxF4', 'Blatt 7 A27 (periyot kaydırma + tek/çift simetri) ve A28 (|sin x| çift → b_k=0) görevlerinin doğrudan temeli.'),
        v('k8-05', 1, 'The beautiful geometric view of FOURIER SERIES // Linear Algebra Perspective', 'Trefor Bazett', 'EN', 'Fourier #4', 'https://www.youtube.com/watch?v=1Ez1tn1mei8', 'L² ortonormal taban (ONS) sezgisi — Blatt 7 B18 (T_N(T_N f) = T_N f dik izdüşüm) ve A28(b) ||T_N − T_M||₂² ile bağla.'),
        v('k8-06', 1, 'Parseval\'s Identity, Fourier Series, and Solving the Classic Pi Formula', 'Trefor Bazett', 'EN', 'Fourier #5', 'https://www.youtube.com/watch?v=WPeU34jndSw'),
        v('k8-07', 1, 'Fourier Serileri Kavramı Nedir?', 'BUders', 'TR', 'Fourier #1', 'https://www.youtube.com/watch?v=h5DUvcbdgzA'),
        v('k8-08', 1, 'Çift ve Tek Fonksiyon Nedir?', 'BUders', 'TR', 'Fourier #2', 'https://www.youtube.com/watch?v=N-D_XBdTs7w'),
        v('k8-09', 1, 'Çift ve Tek Fonksiyonlara Ait İntegral Kuralları', 'BUders', 'TR', 'Fourier #3', 'https://www.youtube.com/watch?v=UsdhiRe5A7c'),
        v('k8-10', 1, 'Fourier Serilerini Bulma Formülleri', 'BUders', 'TR', 'Fourier #4', 'https://www.youtube.com/watch?v=rFXlFkV5q80'),
        v('k8-11', 1, 'Kompleks Fourier Serileri (Complex Fourier Series)', 'BUders', 'TR', 'Fourier #22', 'https://www.youtube.com/watch?v=Q0B00MUs8n8', 'RWTH’de c_k formu çok sık istenir — Blatt 8 A30 (Faltung), A31 (2L-periyot e^t), A32 (yarım dalga), B19 (yarım testere) ve B20 (öteleme/türev) c_k ile çözülür.'),
        // Seviye 2
        v('k8-12', 2, 'Fourier Serilerini Bulma Örnek Soru-1', 'BUders', 'TR', 'Fourier #5', 'https://www.youtube.com/watch?v=7GjJOpczf7I'),
        v('k8-13', 2, 'Fourier Serilerini Bulma Örnek Soru-2', 'BUders', 'TR', 'Fourier #6', 'https://www.youtube.com/watch?v=kwIQHPwKoSw'),
        v('k8-14', 2, 'Fourier Serilerini Bulma Örnek Soru-3', 'BUders', 'TR', 'Fourier #7', 'https://www.youtube.com/watch?v=e5yhxgDWehw'),
        v('k8-15', 2, 'Fourier Serilerini Bulma Örnek Soru-4', 'BUders', 'TR', 'Fourier #8', 'https://www.youtube.com/watch?v=yU67n9REjRc'),
        v('k8-16', 2, 'Tek ve Çift Fonksiyona Genişletme (Odd & Even Extension)', 'BUders', 'TR', 'Fourier #9', 'https://www.youtube.com/watch?v=2wz5VgJKA4c'),
        v('k8-17', 2, 'Tek ve Çift Fonksiyona Genişletme Örnek Soru-1', 'BUders', 'TR', 'Fourier #10', 'https://www.youtube.com/watch?v=yEpoghQvydU'),
        v('k8-18', 2, 'Fourier Sinüs ve Kosinüs Serilerini Bulma', 'BUders', 'TR', 'Fourier #13', 'https://www.youtube.com/watch?v=JtpZ7gQUuFw'),
        v('k8-19', 2, 'Fourier Sinüs Serisi Bulma Örnek Soru-1', 'BUders', 'TR', 'Fourier #14', 'https://www.youtube.com/watch?v=npwY2WZNctk'),
        v('k8-20', 2, 'Fourier Kosinüs Serisi Bulma Örnek Soru-1', 'BUders', 'TR', 'Fourier #16', 'https://www.youtube.com/watch?v=v76FtVGOxH4'),
        v('k8-21', 2, 'Kompleks Fourier Serileri Örnek Soru-1', 'BUders', 'TR', 'Fourier #23', 'https://www.youtube.com/watch?v=DTSax2RM47Y'),
        v('k8-22', 2, 'Kompleks Fourier Serileri Örnek Soru-2', 'BUders', 'TR', 'Fourier #24', 'https://www.youtube.com/watch?v=AfjEglNV43M'),
        // Seviye 3
        v('k8-23', 3, 'Fourier Serilerinin Yakınsaklığı (Convergence of Fourier Series)', 'BUders', 'TR', 'Fourier #18', 'https://www.youtube.com/watch?v=RBdgdiQp45M', 'Sıçrama noktalarında (f(x⁺)+f(x⁻))/2 ortalaması — Blatt 8 A29(c) (T_N(0) = −1/N − 1/(N+1) → 0) ve B21 (Gibbs ~%8,95 aşım kanıtı) ile pekiştir.'),
        v('k8-24', 3, 'Fourier Serilerinin Yakınsaklığı Örnek Soru-1', 'BUders', 'TR', 'Fourier #19', 'https://www.youtube.com/watch?v=OQ9-XpFwd9g'),
        v('k8-25', 3, 'Fourier Serilerinin Yakınsaklığı Örnek Soru-2', 'BUders', 'TR', 'Fourier #20', 'https://www.youtube.com/watch?v=40lvFawtAmE'),
        v('k8-26', 3, 'Fourier Serilerinin Grafiğini Çizme', 'BUders', 'TR', 'Fourier #21', 'https://www.youtube.com/watch?v=YG002LBHSkw'),
        v('k8-27', 3, 'Parseval Teoremi (Parseval\'s Theorem)', 'BUders', 'TR', 'Fourier #25', 'https://www.youtube.com/watch?v=Obpo9jwHmfA', 'Seri toplamı hesaplamalarının ve Blatt 7 A28(b) ||T_N f − T_M f||₂² = ½∑a_k² L² hata analizinin anahtarı.'),
        v('k8-28', 3, 'Parseval Teoremi Örnek Soru-1', 'BUders', 'TR', 'Fourier #26', 'https://www.youtube.com/watch?v=MgE1Eym_3bo'),
        v('k8-29', 3, 'Parseval Teoremi Örnek Soru-2', 'BUders', 'TR', 'Fourier #27', 'https://www.youtube.com/watch?v=kBCZHfILVp8'),
        v('k8-30', 3, 'Fourier-Analysis in 100 Minuten (Komplett-Überblick)', 'Prof. Weitz', 'DE', 'Tekil Ders · 100 dk', 'https://www.youtube.com/watch?v=zXd743X6I0w', 'Alman profesörden bütün teoriyi tek parça oturtma.'),
        v('k8-31', 3, 'Livestream: Vektoranalysis & Fourier-Reihe — RWTH Aachen Altklausur', 'MathePeter', 'DE', 'RWTH Altklausur', 'https://www.youtube.com/watch?v=dcLXipH_aFs', 'Gerçek RWTH Aachen sınav soruları.')
      ]
    },

    {
      id: 'k9',
      code: 'K09',
      group: 'analiz',
      title: 'Kapitel 9 — Stochastik',
      subtitle: 'Kombinatorik (4 Urnenmodell), Bayes, Dağılımlar, Beklenen Değer, Varyans, Tschebyschew & 2B Normal',
      studyHubNote: 'MathePeter’ın Stochastik listesi dağılımlarda (#55) biter; Kap. 9.1–9.2 temellerini hemen Blatt 9 (A33 Borel–Cantelli, A34 zincir kuralı, A35 Pólya Urne, A36 Radarkontrolle, B22 keskin sınırlar & minimal |Ω|=4, B23 2 vs 4 motor, B24 Diabetes, ★ Ziegenproblem) + Lab 5 ile pekiştir; Kap. 9.4–9.5 için Harvard Stat 110 + Study Hub Kap. 9’a geç.',
      studyLinks: [
        { label: 'Skript Kap. 9', href: '../index.html#sec-hm3-k9-grund' },
        { label: 'Blatt 9 (8 Görev + ★ Monty Hall)', href: '../uebung-kgu/index.html#sec-huk-b9' },
        { label: 'Lab 5: Motor, Monty Hall & Pólya', href: '../uebung-kgu/index.html#sec-huk-labs-quiz/lab-huk-stochastik' },
        { label: 'Kap. 9 Reçeteleri', href: '../../strategies/index.html?course=homa3&topic=hm3-k9' }
      ],
      playlists: [
        { label: 'MathePeter — Stochastik (60)', url: PL.MP_STOCH, lang: 'DE' },
        { label: 'Harvard Stat 110 — Probability (35)', url: PL.STAT110, lang: 'EN' }
      ],
      videos: [
        // Seviye 1
        v('k9-01', 1, 'Bayes theorem, the geometry of changing beliefs', '3Blue1Brown', 'EN', 'Sezgi · 15 dk', 'https://www.youtube.com/watch?v=HZGCoVF3YvM', 'Bayes kuralının görsel sezgisi.'),
        v('k9-02', 1, 'Kombinatorik Grundregel: Produktregel, Produktsatz', 'MathePeter', 'DE', 'Stochastik #1', 'https://www.youtube.com/watch?v=e13UDUeYi9s'),
        v('k9-03', 1, 'Übersicht Kombinatorik: Variation, Kombination, Permutation', 'MathePeter', 'DE', 'Stochastik #2', 'https://www.youtube.com/watch?v=ihUUxabyGJo'),
        v('k9-04', 1, 'KOMBINATORIK: n und k richtig bestimmen', 'MathePeter', 'DE', 'Stochastik #3', 'https://www.youtube.com/watch?v=ogGMMAR5f4I'),
        v('k9-05', 1, 'Laplace Wahrscheinlichkeit SUPER EINFACH!', 'MathePeter', 'DE', 'Stochastik #44', 'https://www.youtube.com/watch?v=464CtKy1XhQ'),
        v('k9-06', 1, 'Stochastische Unabhängigkeit (mit / ohne Zurücklegen)', 'MathePeter', 'DE', 'Stochastik #46', 'https://www.youtube.com/watch?v=TmJXfgqVZ74', 'Blatt 9 A34(b) ortak bağımsızlık (ikili bağımsızlık yetmez!) ve B23 (2 vs 4 bağımsız motor: θ < 1/3) ile bağla.'),
        v('k9-07', 1, 'Bedingte Wahrscheinlichkeit | Venn- & Baumdiagramm', 'MathePeter', 'DE', 'Stochastik #47', 'https://www.youtube.com/watch?v=sgd6lVrG7Wk', 'Blatt 9 B22 (4 Venn atomu → minimal |Ω|=4) ve A35 (Pólya Urne: P(R_n) = r/(r+b)) çözümlerinin temeli.'),
        v('k9-08', 1, 'Satz der totalen Wahrscheinlichkeit (GTW)', 'MathePeter', 'DE', 'Stochastik #48', 'https://www.youtube.com/watch?v=gyYarap5pUw', 'Skript Satz 9.14 — Blatt 9 A36 (Radarkontrolle: P(Z)=0,12) ve B24 (Diabetes: P(D)=0,026) ile birebir.'),
        v('k9-09', 1, 'Satz von Bayes | Herleitung + Beispiel', 'MathePeter', 'DE', 'Stochastik #49', 'https://www.youtube.com/watch?v=m24LhKjJoYk', 'Blatt 9 A36 P(R|Z)=0,25, B24 P(M|D)=10/13 ve ★ Ziegenproblem P(A₃|M₂)=1/(1+q) Bayes uygulamaları.'),
        // Seviye 2
        v('k9-10', 2, 'Variation ohne Wiederholung — Übersicht + Beispiele', 'MathePeter', 'DE', 'Stochastik #15', 'https://www.youtube.com/watch?v=Lp9Ah2SYCMg', 'Urnenmodell (i)/(ii).'),
        v('k9-11', 2, 'Kombination mit Wiederholung — Reihenfolge egal (Gummibärchen)', 'MathePeter', 'DE', 'Stochastik #22', 'https://www.youtube.com/watch?v=zAwgMk3yPZg', 'Urnenmodell (iv): C(n+k-1, k) tuzağı!'),
        v('k9-12', 2, 'Kombination ohne Wiederholung — Lotto 6 aus 49', 'MathePeter', 'DE', 'Stochastik #27', 'https://www.youtube.com/watch?v=ErMpChR7QNU', 'Urnenmodell (iii) & Bsp. 9.6 — sayısal loto (6 aus 49): |Ω| = C(49,6) (sırasız, geri koymasız).'),
        v('k9-13', 2, 'Permutation mit Wiederholung — Übersicht + Beispiele', 'MathePeter', 'DE', 'Stochastik #35', 'https://www.youtube.com/watch?v=B-tN5MznkK4'),
        v('k9-14', 2, 'Permutation ohne Wiederholung — Übersicht + Beispiele', 'MathePeter', 'DE', 'Stochastik #41', 'https://www.youtube.com/watch?v=XfQozyCmwik'),
        v('k9-15', 2, 'Binomialverteilung | Verteilung erkennen & Wahrscheinlichkeitsfunktion', 'MathePeter', 'DE', 'Stochastik #50', 'https://www.youtube.com/watch?v=oWU6rtQ8I0I'),
        v('k9-16', 2, 'Hypergeometrische Verteilung | Tombola Beispiel', 'MathePeter', 'DE', 'Stochastik #51', 'https://www.youtube.com/watch?v=OqJe7A1QSZ0'),
        v('k9-17', 2, 'Geometrische Verteilung | Verteilung erkennen', 'MathePeter', 'DE', 'Stochastik #52', 'https://www.youtube.com/watch?v=mf8mYFt0aME'),
        v('k9-18', 2, 'Poisson Verteilung | Sternschnuppen Beispiel', 'MathePeter', 'DE', 'Stochastik #53', 'https://www.youtube.com/watch?v=lLmP42inTzA'),
        v('k9-19', 2, 'Stetige Gleichverteilung | Dichtefunktion & Verteilungsfunktion', 'MathePeter', 'DE', 'Stochastik #54', 'https://www.youtube.com/watch?v=01k02JrJsoo'),
        v('k9-20', 2, 'Exponentialverteilung | Dichtefunktion & Beispiel', 'MathePeter', 'DE', 'Stochastik #55', 'https://www.youtube.com/watch?v=DgRQrVxEUpk'),
        // Seviye 3
        v('k9-21', 3, 'Lecture 9: Expectation, Indicator Random Variables, Linearity', 'Harvard Stat 110', 'EN', 'Stat 110 #9', 'https://www.youtube.com/watch?v=LX2q356N2rU', 'Kap. 9.4 Beklenen değer E(X) & doğrusallık.'),
        v('k9-22', 3, 'Lecture 10: Expectation Continued (Variance & Properties)', 'Harvard Stat 110', 'EN', 'Stat 110 #10', 'https://www.youtube.com/watch?v=P1fSFvhPf7Q', 'Varyans & Verschiebungssatz.'),
        v('k9-23', 3, 'Lecture 13: Normal Distribution', 'Harvard Stat 110', 'EN', 'Stat 110 #13', 'https://www.youtube.com/watch?v=72QjzHnYvL0', 'Skript Bsp. 9.27 — Normal dağılım N(μ,σ²): f_X(x) = (1/(σ√(2π))) exp(−(x−μ)²/(2σ²)), 9.29, 9.34.'),
        v('k9-24', 3, 'Lecture 14: Location, Scale, and LOTUS (E[g(X)])', 'Harvard Stat 110', 'EN', 'Stat 110 #14', 'https://www.youtube.com/watch?v=9vp1Ll2NpRw', 'Skript Satz 9.31 — fonksiyonun beklenen değeri: E(g(X)) = ∫ g(x)f_X(x) dx (kesiklide ∑ g(xᵢ)p_X(xᵢ)).'),
        v('k9-25', 3, 'Lecture 19: Joint, Conditional, and Marginal Distributions', 'Harvard Stat 110', 'EN', 'Stat 110 #19', 'https://www.youtube.com/watch?v=J70dP_AECzQ', 'Kap. 9.5 ortak ve kenar yoğunlukları.'),
        v('k9-26', 3, 'Lecture 21: Covariance and Correlation', 'Harvard Stat 110', 'EN', 'Stat 110 #21', 'https://www.youtube.com/watch?v=IujCYxtpszU', 'Cov(X,Y) ve korelasyonsuz ≠ bağımsız ayrımı.'),
        v('k9-27', 3, 'Lecture 28: Inequalities (Markov & Chebyshev / Tschebyschew)', 'Harvard Stat 110', 'EN', 'Stat 110 #28', 'https://www.youtube.com/watch?v=UtXK_EQ3Pow', 'Skript Satz 9.37 — Çebişev eşitsizliği: P(|X − μ| ≥ λ) ≤ σ²/λ² — Tschebyschew-Ungleichung.'),
        v('k9-28', 3, 'Lecture 30: Chi-Square, Student-t, Multivariate (2D) Normal', 'Harvard Stat 110', 'EN', 'Stat 110 #30', 'https://www.youtube.com/watch?v=MF-XSJOsGqw', 'Skript Bsp. 9.47–9.48 — Bağımsız 2B Normal & 2B Normal (ρ) — 2B Normal dağılım.')
      ]
    },

    {
      id: 'fin',
      code: 'FIN',
      group: 'final',
      title: 'Final — RWTH HÖMA 3 Altklausur Kampı',
      subtitle: 'Tüm Bölümler Bittikten Sonra Gerçek RWTH Aachen Sınav Soruları & Genel Tekrar',
      studyHubNote: 'Bu videoları çözerken kağıt-kalemle ve hesap makinesiz çalış; ardından Study Hub’daki 35 soruluk Skript Klausur simülatörünü, 65 görevlik Übung & KGÜ (Blatt 1–9 + Teil 1) portalını (5 canlı SVG Lab + 36 soruluk quiz) ve 19 Soru Reçetesini tamamla.',
      studyLinks: [
        { label: '35 Soruluk Simülatör (Skript)', href: '../index.html#sec-hm3-quiz' },
        { label: 'Übung & KGÜ 65 Görev (Blatt 1–9)', href: '../uebung-kgu/index.html' },
        { label: '19 Soru Reçetesi', href: '../../strategies/index.html?course=homa3' }
      ],
      playlists: [
        { label: 'UniCourse — RWTH HÖMA 3 (21)', url: PL.UNICOURSE_HM3, lang: 'DE' },
        { label: 'MathePeter — Altklausuren (46)', url: PL.MP_ALTKL, lang: 'DE' }
      ],
      videos: [
        v('fin-01', 2, 'Höhere Mathematik 3 | RWTH | UniCourse — Hızlı Genel Tekrar Listesi (21 Video)', 'UniCourse', 'DE', 'RWTH Playlist', PL.UNICOURSE_HM3, 'Sınav haftası hızlı konu hatırlatma listesi.'),
        v('fin-02', 3, 'Livestream: Vektoranalysis & Fourier-Reihe — Altklausur Mathe 3, RWTH Aachen', 'MathePeter', 'DE', 'RWTH Altklausur', 'https://www.youtube.com/watch?v=dcLXipH_aFs', 'Gerçek RWTH Aachen Vektör Analizi & Fourier soruları.'),
        v('fin-03', 3, 'Livestream: Höhere Mathematik 3 — Altklausur WS17/18 RWTH Aachen', 'MathePeter', 'DE', 'RWTH Altklausur', 'https://www.youtube.com/watch?v=_CXU0txN0a4', 'Tam RWTH Aachen HÖMA 3 geçmiş sınav çözümü.'),
        v('fin-04', 3, 'MathePeter — Tüm Üniversite Altklausur Çözümleri (46 Video)', 'MathePeter', 'DE', 'Altklausur Listesi', PL.MP_ALTKL, 'Ekstra sınav pratiği için seçmeli havuz.')
      ]
    }
  ];

  return { TIERS, PLAYLISTS: PL, CHAPTERS };
})();
