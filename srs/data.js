/* ============================================================================
   RWTH STUDY HUB — SMART SRS DATA & PEDAGOGICAL KNOWLEDGE BASE (srs/data.js)
   Grounded in RWTH Aachen WS 2026/27 Real Curriculum (No Praktikumlar)
   5 Courses: MMET, INFO1, ET1, HOMA3, ET3
   ============================================================================ */

(function (global) {
  'use strict';

  var COURSE_ORDER = ['MMET', 'INFO1', 'ET1', 'HOMA3', 'ET3'];

  var DEFAULT_COURSES = [
    {
      id: 'MMET',
      name: 'Mathematische Methoden der ET (MMET)',
      shortName: 'MMET',
      chair: 'LFB · Prof. Merhof',
      category: 'Alttan Ders',
      examDate: '2027-02-10',
      lskDates: [],
      difficultyMultiplier: 1.25,
      baseIntervals: [1, 2, 5, 11, 22],
      masteryScore: 0.46,
      autoMastery: true,
      color: '#D97706',
      accentVar: 'var(--accent-amber)',
      accentBgVar: 'var(--accent-amber-bg)',
      cognitiveNature: 'Dönüşüm Çiftleri, Ayrık Sistemler & Sayısal Sinyal İşleme',
      shortMethod: 'Korrespondenzen Flashcard + Ayrık Sistem / DFT Çözümü',
      recommendedStrategy:
        'Dönüşüm çiftlerini (Fourier-Reihe, z-Transformation, DFT/FFT) aktif hatırlama ile kâğıda çekip hemen ardından fark denklemi veya ayrık Faltung (konvolüsyon) sorusu çöz. Aynı gün ET 3 ile çalıştırma; bir gün arayla HöMa 3 veya İNFO 1 ile harmanla (Interleaving).',
      criticalRule:
        'ET 3 ≠ MMET Kuralı: İkisi de Fourier, Örnekleme ve z-Dönüşümü içerir; aynı gün çalışmak proaktif girişim (hafıza karışması) yaratır. MMET en erken Klausur (10 Şub) ve İNFO 1\'den 1 gün önce — Altklausurları Ocak ortasında kilitle.',
      examFormat: 'Klausur 10 Şub · MATLAB mantığı + Ayrık Faltung / DFT / z-Transform / Gauß',
      portalLinks: [
        { label: 'Planlayıcı v3', href: '../planner/index.html', kind: 'PLAN' }
      ],
      phasePlaybook: {
        FOUNDATION: 'Her Vorlesung sonrası 24 saat içinde dönüşüm tablosunu bakmadan yaz; Übung sorularını MATLAB mantığıyla elden çöz.',
        INTENSIVE: 'Son 5 yılın LFB MMET Altklausurlarına başla. Aliasing, ayrık Faltung ve z-dönüşümü hata günlüğünü aç.',
        CRUNCH: 'Süre tutarak (90 dk) tam MMET Altklausur çöz. Ertesi gün İNFO 1 sınavı olduğunu unutma — her ikisini paralel taze tut.',
        FINAL_SPRINT: 'Yeni konu KİLİTLİ. Sadece Korrespondenzen formül kartları, Kırmızı Alarm hataların ve 7.5+ saat uyku.'
      }
    },
    {
      id: 'INFO1',
      name: 'Grundgebiete der Informatik 1 (İNFO 1)',
      shortName: 'İNFO 1',
      chair: 'GGI 1 · Programlama & Veri Yapıları',
      category: 'Alttan Ders',
      examDate: '2027-02-11',
      lskDates: [],
      difficultyMultiplier: 1.0,
      baseIntervals: [1, 4, 9, 18, 30],
      masteryScore: 0.50,
      autoMastery: true,
      color: '#15803D',
      accentVar: 'var(--accent-green)',
      accentBgVar: 'var(--accent-green-bg)',
      cognitiveNature: 'Algoritmalar, Bellek/Pointer Mantığı & Sıfırdan Kodlama',
      shortMethod: 'IDE\'siz Kağıt Üzerinde Dry-Run & Bellek İzleme',
      recommendedStrategy:
        'IDE/derleyici yardımı olmadan boş kâğıda kod yaz ve pointer / rekürsiyon / bağlı liste bellek durumunu (Stack vs. Heap) satır satır elle takip et (Dry Run). Kod okumak değil, sıfırdan üretmek sınav performansını belirler.',
      criticalRule:
        'Yetkinlik Yanılsaması Uyarısı: Hazır çözümü veya kodu okuyup "anladım" demek sınavda kâğıt başında tıkanmaya yol açar. MMET sınavının ertesi günü (11 Şub) olduğundan son hafta yeni konu bırakma.',
      examFormat: 'Klausur 11 Şub · C/C++ Pointer, Heap/Stack, Rekursion, Linked List, Sıralama & Big-O',
      portalLinks: [
        { label: 'Planlayıcı v3', href: '../planner/index.html', kind: 'PLAN' }
      ],
      phasePlaybook: {
        FOUNDATION: 'Haftalık KGÜ kodlama görevlerini kâğıt-kalemle tasarla, sonra derleyicide kenar durumlarla (null pointer, boş liste) test et.',
        INTENSIVE: 'Sıralama/arama algoritmalarının (MergeSort, QuickSort, Binary Search) Big-O analizini ve Linked List/Tree fonksiyonlarını sıfırdan yaz.',
        CRUNCH: 'Süreli Probeklausur ve eski RWTH Info 1 sınavlarında kağıt üstü Dry-Run ve bug avlama pratiği yap.',
        FINAL_SPRINT: 'MMET sınavından çıktığın akşam kendini yakma! Sadece Pointer tuzak kartları, Big-O özeti ve Kırmızı Alarm kod hatalarına bak.'
      }
    },
    {
      id: 'ET1',
      name: 'Elektrotechnik 1 (ET 1 / GET1)',
      shortName: 'ET 1',
      chair: 'ISEA · Prof. Sauer',
      category: 'Alttan Ders',
      examDate: '2027-02-17',
      lskDates: [
        { label: 'LSK 2', date: '2027-01-13' },
        { label: 'LSK 3', date: '2027-02-03' }
      ],
      difficultyMultiplier: 1.1,
      baseIntervals: [1, 3, 7, 14, 30],
      masteryScore: 0.56,
      autoMastery: true,
      color: '#0F766E',
      accentVar: 'var(--accent-teal)',
      accentBgVar: 'var(--accent-teal-bg)',
      cognitiveNature: 'Devre Analizi, Fiziksel Sezgi & İşlem Hızı',
      shortMethod: 'Sıfırdan Devre Kurma + Error Log & Casio Hızlandırma',
      recommendedStrategy:
        'Kirchhoff, Maschenstrom/Knotenpotential, Thevenin/Norton ve VZS/EZS işaret kurallarını bakmadan sıfırdan kur. Hesap makinesi (Casio fx-991ES) kompleks sayı ve 3×3 matris rutinlerini refleks haline getir.',
      criticalRule:
        'Hesap Hatası Takibi (Error Log) zorunludur: ET 1\'de puanların çoğu konuyu bilmemekten değil VZS/EZS işaret hatası veya denklem sistemindeki küçük cebir kaçaklarından gider. 2 sayfalık DIN-A4 Formelsammlung\'u erken hazırla!',
      examFormat: 'LSK 2 (13 Oca) · LSK 3 (03 Şub) · Klausur 17 Şub · Casio fx-991ES & El Yazısı Formelsammlung',
      portalLinks: [
        { label: 'GET1 Portalı', href: '../get1/index.html', kind: 'DERS' },
        { label: 'GET1 Reçeteleri (12)', href: '../strategies/index.html?course=get1', kind: 'REÇETE' }
      ],
      phasePlaybook: {
        FOUNDATION: 'LSK 2 (13 Oca) ve LSK 3 (03 Şub) bonus puanlarını garantiye al; her devre çözümünde VZS/EZS ve birim kontrolü (plausibility check) yap.',
        INTENSIVE: 'El yazısı DIN-A4 Formelsammlung\'unu taslakla — özetlerken öğrenme gerçekleşir. Karmaşık ağ + RC/alan sorularını süreli çöz.',
        CRUNCH: 'ISEA Altklausurlarını gerçek sınav süresi ve kendi Formelsammlung\'unla çöz; her işaret hatasını Kırmızı Alarma ekle.',
        FINAL_SPRINT: 'Sadece Formelsammlung taraması, Casio kompleks/matris kısayol testi ve Kırmızı Alarm devre tuzakları.'
      }
    },
    {
      id: 'HOMA3',
      name: 'Höhere Mathematik 3 (HÖMA 3)',
      shortName: 'HÖMA 3',
      chair: 'MATH · Prof. Melcher',
      category: 'Dönem Dersi',
      examDate: '2027-02-22',
      lskDates: [],
      difficultyMultiplier: 1.2,
      baseIntervals: [1, 3, 6, 12, 24],
      masteryScore: 0.52,
      autoMastery: true,
      color: '#5B21B6',
      accentVar: 'var(--accent-purple)',
      accentBgVar: 'var(--accent-purple-bg)',
      cognitiveNature: 'Vektör Analizi, Çok Katlı İntegral, Fourier & Stokastik',
      shortMethod: '30 sn Yöntem Tanıma (Pattern Recognition) + El İle Tam Çözüm',
      recommendedStrategy:
        'Soruya baktığında ilk 30 saniyede doğru aracı seç (1. Hauptsatz mı, Poincaré-Lemma mı, Fubini/Normalbereich mı, 2D Stokes/Gauß mı, Weierstraß M-Test mi?). Ardından HESAP MAKİNESİZ en az 2 tam soruyu son satıra kadar elle çöz.',
      criticalRule:
        'Yalnızca Pzt–Çar Kuralı & Hesap Makinesi Yasağı: Çözüm okumak yasaktır! HöMa 3\'te en büyük düşman süredir; el ile türev/integral hızını ve sınır (Grenzen) kurma doğruluğunu her tekrar bloğunda keskinleştir.',
      examFormat: 'Klausur 22 Şub · HESAP MAKİNESİZ · Kap. 1–4 & 7–9 · Yalnızca Pzt–Çar Blokları',
      portalLinks: [
        { label: 'Skript', href: '../homa3/index.html', kind: 'SKRİPT' },
        { label: 'Übung & KGÜ', href: '../homa3/uebung-kgu/index.html', kind: 'PRATİK' },
        { label: 'İzlenecekler', href: '../homa3/izlenecekler/index.html', kind: 'VİDEO' },
        { label: 'Reçeteler (19)', href: '../strategies/index.html?course=homa3', kind: 'REÇETE' }
      ],
      phasePlaybook: {
        FOUNDATION: 'Pzt (Skript) → Sal (Globalübung) → Çar (KGÜ) 3\'lü zincirini bozma. Anlamadığın teoremleri İzlenecekler 3-seviye video sırasıyla kapat.',
        INTENSIVE: 'Soru Reçeteleri\'ndeki 19 kalıbı kapalı kitapla tanı. Kap. 1–4 (Vektör/İntegral) ile Kap. 7–9 (Diziler/Fourier/Stokastik) arasında karışık (interleaved) setler çöz.',
        CRUNCH: 'Son 5–8 yılın RWTH HöMa 3 Altklausurlarını hesap makinesiz, kronometreli çöz. Sınır kurma ve işaret hatalarını anında Error Log\'a at.',
        FINAL_SPRINT: 'Yeni ispat/konu ekleme. Sadece teorem önkoşul kontrol listesi (einfach zusammenhängend, C¹, M-Test) + Kırmızı Alarm soruları.'
      }
    },
    {
      id: 'ET3',
      name: 'Elektrotechnik 3 — Signale & Systeme',
      shortName: 'ET 3',
      chair: 'IENT · Prof. Raake',
      category: 'Dönem Dersi',
      examDate: '2027-03-17',
      lskDates: [
        { label: 'LSK 1', date: '2027-01-14' }
      ],
      difficultyMultiplier: 1.3,
      baseIntervals: [1, 2, 5, 10, 21],
      masteryScore: 0.44,
      autoMastery: true,
      color: '#00549F',
      accentVar: 'var(--rwth-blue)',
      accentBgVar: 'var(--rwth-blue-light)',
      cognitiveNature: 'Soyut Sistem Teorisi, Dönüşüm Uzayları & Spektral Sezgi',
      shortMethod: 'Feynman Özeti + KB/ROC & Kutup-Sıfır / Bode Türetme',
      recommendedStrategy:
        'Formülleri körü körüne ezberlemek yerine fiziksel/sistem anlamını (nedensellik, kararlılık, KB/ROC şeridi, kutup-sıfır geometrisi) Feynman tekniğiyle boş kâğıda özetle; ardından Faltung, Laplace, Fourier ve Bode/DFT sorularını aktif türet.',
      criticalRule:
        'İlk 48 Saat Kritik + ET 3 ≠ MMET: Soyut sinyal kavramları en hızlı unutulan sınıftadır (1-2-5-10-21 döngüsü). Zor bir Laplace/Hilbert bloğundan sonra Dağınık Mod (mola/uyku) verip ertesi gün 15 dk geri çağırma yap. MMET ile aynı güne koyma!',
      examFormat: 'LSK 1 (14 Oca) · Klausur 17 Mar · En Geç Ana Sınav · Casio fx-991ES Destekli',
      portalLinks: [
        { label: 'Vorlesung (V01–V12)', href: '../et3/index.html', kind: 'DERS' },
        { label: 'Übung (66)', href: '../et3/uebung/index.html', kind: 'ÜBUNG' },
        { label: 'KGÜ (68)', href: '../et3/kgu/index.html', kind: 'KGÜ' },
        { label: 'Reçeteler (18)', href: '../strategies/index.html?course=et3', kind: 'REÇETE' }
      ],
      phasePlaybook: {
        FOUNDATION: '14 Ocak LSK 1\'e kadar V01–V08 temellerini (Faltung, Laplace KB/ROC, RLC, Fourier) sağlamlaştır; Şubat sınav fırtınasında %5 Starvation Guard ile bağı koparma.',
        INTENSIVE: '22 Şubat HÖMA 3 biter bitmez tam güç ET 3\'e dön! V09–V12 (Hilbert, PN-Bode, Abtasttheorem, DTFT/z/FFT) + Übung/KGÜ 134 çözümü tara.',
        CRUNCH: 'IENT Altklausurlarını süre tutarak çöz: grafiksel Faltung, tek/çift taraflı Laplace KB/ROC, Butterworth sentezi ve Radix-2 FFT kelebekleri.',
        FINAL_SPRINT: 'Yeni türetme yok! Sadece dönüşüm çiftleri kontrolü, Bode eğim/faz tuzakları ve Kırmızı Alarm soruların.'
      }
    }
  ];

  function createDefaultTopics(todayISO) {
    var add = global.SmartSRSEngine ? global.SmartSRSEngine.addDays : function (d) { return d; };
    return [
      // ===================== MMET (6) =====================
      {
        id: 'top_mmet_1',
        courseId: 'MMET',
        title: 'Kompleks Sinüs Sinyalleri, Euler & Spektral Gösterim',
        moduleTag: 'MMET · Kap. 1–2',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: todayISO,
        intervalDays: 2,
        easeFactor: 2.0,
        stability: 5.8,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'A·cos(ωt + φ) ifadesini iki zıt dönen kompleks fazöre ayırıp çift taraflı spektrumu çiz.'
      },
      {
        id: 'top_mmet_2',
        courseId: 'MMET',
        title: 'Örnekleme Teoremi (Abtasttheorem), A/D–D/A & Aliasing',
        moduleTag: 'MMET · Kap. 3',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, -1),
        intervalDays: 2,
        easeFactor: 1.85,
        stability: 4.5,
        repetitionCount: 1,
        isErrorLogItem: true,
        notes: 'Kırmızı Alarm: f_s < 2·f_max durumunda katlanan (aliased) frekansı ve faz terslenmesini mutlaka işaretle!'
      },
      {
        id: 'top_mmet_3',
        courseId: 'MMET',
        title: 'LSI Sistemler, Ayrık Faltung (Konvolüsyon) & Fark Denklemleri',
        moduleTag: 'MMET · Kap. 4',
        lastReviewedAt: add(todayISO, -1),
        nextReviewAt: add(todayISO, 1),
        intervalDays: 2,
        easeFactor: 2.05,
        stability: 6.4,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Tablo/kaydırma yöntemiyle y[n] = x[n] * h[n] sonucunun başlangıç-bitiş indislerini kontrol et.'
      },
      {
        id: 'top_mmet_4',
        courseId: 'MMET',
        title: 'Polinom Kökleri, Sıfır-Kutup & z-Dönüşümü (Korrespondenzen)',
        moduleTag: 'MMET · Kap. 5',
        lastReviewedAt: add(todayISO, -5),
        nextReviewAt: todayISO,
        intervalDays: 5,
        easeFactor: 1.95,
        stability: 12.2,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'Birim çember |z| = 1 kararlılık koşulu + H(z) frekans yanıtını geometrik uzaklıklardan okuma.'
      },
      {
        id: 'top_mmet_5',
        courseId: 'MMET',
        title: 'DFT, FFT & Dönüşümlerin Matris Gösterimi (F_N Matrisi)',
        moduleTag: 'MMET · Kap. 6',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 3),
        intervalDays: 5,
        easeFactor: 2.0,
        stability: 14.0,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'W_N = e^(-j2π/N) twiddle faktörlerinin simetrisi ve ters DFT 1/N ölçekleme katsayısı.'
      },
      {
        id: 'top_mmet_6',
        courseId: 'MMET',
        title: 'Fourier Serisi (Fourier-Reihe) & Lineer Sistemler (Gauß / Cramer)',
        moduleTag: 'MMET · Kap. 2 & 6',
        lastReviewedAt: add(todayISO, -4),
        nextReviewAt: add(todayISO, 7),
        intervalDays: 11,
        easeFactor: 2.15,
        stability: 28.0,
        repetitionCount: 3,
        isErrorLogItem: false,
        notes: 'Periyodik sinyalde çift/tek simetri ile a_k / b_k sıfırlamaları + 3×3 denklem sistemi kontrolü.'
      },

      // ===================== INFO1 (6) =====================
      {
        id: 'top_info1_1',
        courseId: 'INFO1',
        title: 'Pointer Aritmetiği, Referanslar & Call-by-Value / Reference',
        moduleTag: 'İNFO 1 · Bellek',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, -1),
        intervalDays: 1,
        easeFactor: 1.8,
        stability: 3.2,
        repetitionCount: 0,
        isErrorLogItem: true,
        notes: 'Kırmızı Alarm: int* p, &x, *p++ ve fonksiyon içi pointer değişimi (int** vs int*&) kâğıt üstü kutu-ok diyagramı çiz!'
      },
      {
        id: 'top_info1_2',
        courseId: 'INFO1',
        title: 'Dinamik Bellek Yönetimi (Stack vs. Heap, new/delete, Memory Leak)',
        moduleTag: 'İNFO 1 · Bellek',
        lastReviewedAt: add(todayISO, -4),
        nextReviewAt: todayISO,
        intervalDays: 4,
        easeFactor: 2.0,
        stability: 10.5,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'delete vs delete[], dangling pointer ve kopya kurucuda (Deep Copy vs Shallow Copy) bellek çizimi.'
      },
      {
        id: 'top_info1_3',
        courseId: 'INFO1',
        title: 'Rekursion & Kağıt Üzerinde Call-Stack Dry Run',
        moduleTag: 'İNFO 1 · Kontrol',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 2),
        intervalDays: 4,
        easeFactor: 2.05,
        stability: 12.0,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Her çağrıda yerel değişken + dönüş adresini çerçeve (frame) halinde alt alta yaz; taban durumu (Abbruchbedingung) doğrula.'
      },
      {
        id: 'top_info1_4',
        courseId: 'INFO1',
        title: 'Bağlı Listeler (Linked List), Stack & Queue Pointer Manipülasyonu',
        moduleTag: 'İNFO 1 · Veri Yapıları',
        lastReviewedAt: add(todayISO, -4),
        nextReviewAt: todayISO,
        intervalDays: 4,
        easeFactor: 1.95,
        stability: 9.8,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Başa/ortaya/sona ekleme ve silmede head == nullptr ve tek elemanlı liste kenar durumlarını sıfırdan kodla.'
      },
      {
        id: 'top_info1_5',
        courseId: 'INFO1',
        title: 'Sıralama & Arama Algoritmaları (Binary Search, MergeSort, QuickSort) & Big-O',
        moduleTag: 'İNFO 1 · Algoritmalar',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, 6),
        intervalDays: 9,
        easeFactor: 2.1,
        stability: 24.0,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'Best/Average/Worst-Case karmaşıklık tablosu + QuickSort pivot seçimi ve in-place partition adımları.'
      },
      {
        id: 'top_info1_6',
        courseId: 'INFO1',
        title: 'İkili Arama Ağaçları (BST Traversals: Pre/In/Post) & Hash Tabloları',
        moduleTag: 'İNFO 1 · Ağaçlar',
        lastReviewedAt: add(todayISO, -5),
        nextReviewAt: add(todayISO, 4),
        intervalDays: 9,
        easeFactor: 2.05,
        stability: 22.5,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'BST silme (0/1/2 çocuk) + In-Order sıralı çıktı özelliği + çakışma çözümü (Chaining vs Linear Probing).'
      },

      // ===================== ET1 / GET1 (6) =====================
      {
        id: 'top_et1_1',
        courseId: 'ET1',
        title: 'VZS / EZS İşaret Kuralları, Gerilim & Akım Bölücü',
        moduleTag: 'GET1 · Kap. 04',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: todayISO,
        intervalDays: 3,
        easeFactor: 2.0,
        stability: 8.6,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Pasif elemanda VZS (U ve I aynı yön) → P = U·I > 0; kaynakta EZS dikkat!',
        portalHref: '../strategies/index.html?course=get1',
        portalLabel: 'GET1 Reçeteleri'
      },
      {
        id: 'top_et1_2',
        courseId: 'ET1',
        title: 'Kirchhoff, Maschenstrom- & Knotenpotentialverfahren',
        moduleTag: 'GET1 · Kap. 05',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, -1),
        intervalDays: 2,
        easeFactor: 1.9,
        stability: 5.0,
        repetitionCount: 1,
        isErrorLogItem: true,
        notes: 'Kırmızı Alarm: Ortak koldaki çevre akımlarının zıt/aynı yön işaretini matrisin köşegen dışı terimlerinde iki kez kontrol et!',
        portalHref: '../get1/index.html',
        portalLabel: 'GET1 Portalı'
      },
      {
        id: 'top_et1_3',
        courseId: 'ET1',
        title: 'Thevenin / Norton Eşdeğer Kaynak Dönüşümleri & Zweipole',
        moduleTag: 'GET1 · Kap. 05',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 1),
        intervalDays: 3,
        easeFactor: 2.05,
        stability: 9.2,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'R_i bulurken bağımsız gerilim kaynakları kısa devre, akım kaynakları açık devre; bağımlı kaynak varsa test kaynağı bağla.',
        portalHref: '../strategies/index.html?course=get1',
        portalLabel: 'GET1 Reçeteleri'
      },
      {
        id: 'top_et1_4',
        courseId: 'ET1',
        title: 'Karmaşık Sayılar (Euler, 4 Bölge) & Dönen Fazör (Casio fx-991ES)',
        moduleTag: 'GET1 · Mat. 1',
        lastReviewedAt: add(todayISO, -4),
        nextReviewAt: add(todayISO, 3),
        intervalDays: 7,
        easeFactor: 2.15,
        stability: 21.0,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: '2. ve 3. bölgede arctan(b/a) ± π düzeltmesi; Casio CMPLX modunda r∠φ ↔ a+bi hızlı doğrulama.',
        portalHref: '../get1/index.html',
        portalLabel: 'GET1 Portalı'
      },
      {
        id: 'top_et1_5',
        courseId: 'ET1',
        title: 'Lineer Cebir & 16 Adımlı Gauß-Jordan / Determinant',
        moduleTag: 'GET1 · Mat. 2',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, 4),
        intervalDays: 7,
        easeFactor: 2.1,
        stability: 19.5,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'Pivot seçimi, satır değişiminde determinant işaret değişimi ve çözüm kümesi (tek / sonsuz / yok) kontrolü.',
        portalHref: '../get1/index.html',
        portalLabel: 'GET1 Portalı'
      },
      {
        id: 'top_et1_6',
        courseId: 'ET1',
        title: 'Elektrik Alan, Potansiyel, Kondansatör & RC Geçici Rejim',
        moduleTag: 'GET1 · Kap. 02–03',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 5),
        intervalDays: 7,
        easeFactor: 2.0,
        stability: 18.0,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'τ = R_eq·C zaman sabiti, t=0+ ve t→∞ sınır değerleri (u_C sürekliliği) + SI birim tutarlılığı.',
        portalHref: '../get1/index.html',
        portalLabel: 'GET1 Portalı'
      },

      // ===================== HOMA3 (6) =====================
      {
        id: 'top_homa3_1',
        courseId: 'HOMA3',
        title: 'Vektoranalysis: Jacobi Matrisi, Gradient, Divergenz & Rotation',
        moduleTag: 'HÖMA 3 · Kap. 1',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: todayISO,
        intervalDays: 3,
        easeFactor: 2.05,
        stability: 9.0,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'div(rot v) = 0 ve rot(grad f) = 0 özdeşliklerini + zincir kuralı J(f∘g) = Jf(g(x))·Jg(x) el ile hızlıca uygula.',
        portalHref: '../homa3/index.html',
        portalLabel: 'HÖMA 3 Skript'
      },
      {
        id: 'top_homa3_2',
        courseId: 'HOMA3',
        title: 'Kurvenintegrale: 1. Hauptsatz, Potansiyel & Poincaré-Lemma',
        moduleTag: 'HÖMA 3 · Kap. 2',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: todayISO,
        intervalDays: 3,
        easeFactor: 1.95,
        stability: 7.6,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Önce Integrabilitätsbedingung + tanım kümesi einfach zusammenhängend (delik yok!) mı kontrol et, sonra φ(x,y) bul.',
        portalHref: '../strategies/index.html?course=homa3',
        portalLabel: 'HÖMA 3 Reçeteleri'
      },
      {
        id: 'top_homa3_3',
        courseId: 'HOMA3',
        title: 'Çok Katlı İntegraller: Fubini, Normalbereiche & Kutupsal / Silindirik',
        moduleTag: 'HÖMA 3 · Kap. 3',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 1),
        intervalDays: 3,
        easeFactor: 2.0,
        stability: 8.5,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Bölgeyi mutlaka 2D çiz! Blatt 6–7: Fubini sınırları (A21: ∬|f|=∞), Cavalieri koni (A22), Schwerpunkt (B14), 4 parçalı halka (B15) ve 3B Normalbereich (A25–26, B16).',
        portalHref: '../homa3/uebung-kgu/index.html#sec-huk-b6',
        portalLabel: 'Übung & KGÜ (Blatt 6–7)'
      },
      {
        id: 'top_homa3_4',
        courseId: 'HOMA3',
        title: 'Düzlemde İntegral Teoremleri: 2D Stokes / Green & Gauß',
        moduleTag: 'HÖMA 3 · Kap. 4',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, -1),
        intervalDays: 2,
        easeFactor: 1.8,
        stability: 4.4,
        repetitionCount: 0,
        isErrorLogItem: true,
        notes: 'Kırmızı Alarm: Eğrinin yönelimini (pozitif = saat yönü tersi) ve dış normal vektörü ν yönünü çizimle doğrula; delikli bölgede iç sınır CW (Blatt 6 A24 üçgen = 2, Blatt 7 B17 iki delik = 17π/2)!',
        portalHref: '../homa3/uebung-kgu/index.html#sec-huk-b7/auf-b17',
        portalLabel: 'Blatt 6–7 Stokes/Green'
      },
      {
        id: 'top_homa3_5',
        courseId: 'HOMA3',
        title: 'Fonksiyon Dizileri: Gleichmäßige Konvergenz, Weierstraß M-Test & Cauchy-Hadamard',
        moduleTag: 'HÖMA 3 · Kap. 7',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 4),
        intervalDays: 6,
        easeFactor: 2.0,
        stability: 15.6,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'Önce punktweise sınır f(x) bul, sonra sup |f_n(x) - f(x)| → 0 (türevle maksimum ara!) testini çalıştır.',
        portalHref: '../homa3/izlenecekler/index.html',
        portalLabel: 'İzlenecekler'
      },
      {
        id: 'top_homa3_6',
        courseId: 'HOMA3',
        title: 'Fourier Polinomları, Parseval & Stokastik (Bayes, Poisson, Tschebyschew)',
        moduleTag: 'HÖMA 3 · Kap. 8–9',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, 9),
        intervalDays: 12,
        easeFactor: 2.1,
        stability: 30.0,
        repetitionCount: 3,
        isErrorLogItem: false,
        notes: 'Blatt 7–9: Dirichlet çekirdeği (B18), Faltung & 2L-ölçekleme (A30–31), Gibbs ~%8,95 aşımı (B21), Borel–Cantelli (A33), 2 vs 4 motor (B23), Pólya (A35) & ★ Ziegenproblem 1/(1+q).',
        portalHref: '../homa3/uebung-kgu/index.html#sec-huk-b8',
        portalLabel: 'Blatt 8–9 Fourier & Stokastik'
      },

      // ===================== ET3 (6) =====================
      {
        id: 'top_et3_1',
        courseId: 'ET3',
        title: 'LTI Sistemler, Dirac δ(t) & Grafiksel Faltung (V01–V02)',
        moduleTag: 'ET 3 · V01–V02',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: todayISO,
        intervalDays: 2,
        easeFactor: 2.0,
        stability: 5.6,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 'Faltungda ters çevir + kaydır + bölge aralıklarını (Fallunterscheidung) t üzerinden açıkça yaz; sınırda süreklilik testi yap.',
        portalHref: '../et3/index.html',
        portalLabel: 'ET3 Vorlesung'
      },
      {
        id: 'top_et3_2',
        courseId: 'ET3',
        title: 'Laplace Dönüşümü, Yakınsama Bölgesi (KB/ROC) & Kutup-Sıfır (V03–V04)',
        moduleTag: 'ET 3 · V03–V04',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, -1),
        intervalDays: 2,
        easeFactor: 1.78,
        stability: 4.1,
        repetitionCount: 0,
        isErrorLogItem: true,
        notes: 'Kırmızı Alarm: Çift taraflı Laplace\'ta KB/ROC belirtilmeden ters dönüşüm tek değildir! Nedensel → sağ yarı düzlem; kararlı → jω eksenini içerir.',
        portalHref: '../et3/index.html',
        portalLabel: 'ET3 Vorlesung'
      },
      {
        id: 'top_et3_3',
        courseId: 'ET3',
        title: 'RLC Ağ Analizi, OpAmp & Butterworth Filtre Sentezi (V04–V06)',
        moduleTag: 'ET 3 · V04–V06',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: todayISO,
        intervalDays: 2,
        easeFactor: 1.95,
        stability: 5.4,
        repetitionCount: 1,
        isErrorLogItem: false,
        notes: 's-alanında Z_L = sL, Z_C = 1/(sC) + başlangıç koşulları kaynak eşdeğeri; Butterworth kutupları sol yarı çemberde eşit açılı.',
        portalHref: '../et3/uebung/index.html',
        portalLabel: 'ET3 Übung'
      },
      {
        id: 'top_et3_4',
        courseId: 'ET3',
        title: 'Fourier Dönüşümü (FT), Dualite, Hilbert & STFT (V07–V09)',
        moduleTag: 'ET 3 · V07–V09',
        lastReviewedAt: add(todayISO, -3),
        nextReviewAt: add(todayISO, 2),
        intervalDays: 5,
        easeFactor: 2.0,
        stability: 13.5,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'rect ↔ si, zaman kaydırma → faz çarpımı, modülasyon → spektrum kayması; Hilbert dönüşümü −j·sgn(ω) ile 90° faz kaydırır.',
        portalHref: '../et3/index.html',
        portalLabel: 'ET3 Vorlesung'
      },
      {
        id: 'top_et3_5',
        courseId: 'ET3',
        title: 'PN-Diyagramı & Bode Diyagramı Asimptotik Çizim (V10)',
        moduleTag: 'ET 3 · V10',
        lastReviewedAt: add(todayISO, -2),
        nextReviewAt: add(todayISO, 3),
        intervalDays: 5,
        easeFactor: 2.05,
        stability: 14.2,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 'Her tekil kutup −20 dB/dekad ve −90° faz; minimum fazlı sistemlerde tüm sıfırlar sol yarı düzlemde!',
        portalHref: '../strategies/index.html?course=et3',
        portalLabel: 'ET3 Reçeteleri'
      },
      {
        id: 'top_et3_6',
        courseId: 'ET3',
        title: 'Abtasttheorem, LSI/FIR/IIR, DTFT, z-Dönüşümü & Radix-2 FFT (V11–V12)',
        moduleTag: 'ET 3 · V11–V12',
        lastReviewedAt: add(todayISO, -4),
        nextReviewAt: add(todayISO, 6),
        intervalDays: 10,
        easeFactor: 2.0,
        stability: 26.0,
        repetitionCount: 2,
        isErrorLogItem: false,
        notes: 's-düzlemi sol yarısı ↔ z-düzlemi birim çember içi (z = e^(sT)); Radix-2 FFT bit-reversal sırası ve N/2·log₂(N) karmaşıklık.',
        portalHref: '../et3/kgu/index.html',
        portalLabel: 'ET3 KGÜ'
      }
    ];
  }

  var SCIENCE_PILLARS = [
    {
      id: 'fsrs',
      researcher: 'Hermann Ebbinghaus · Piotr Woźniak · Jarrett Ye (FSRS-5)',
      title: 'Aralıklı Tekrar & DSR Unutma Eğrisi',
      badge: 'R(t) = e^(-t/S)',
      accent: 'var(--rwth-blue)',
      summary:
        'Modern FSRS (Free Spaced Repetition Scheduler), hafızayı üç değişkenle modeller: Zorluk (Difficulty), Kararlılık (Stability — hatırlamanın %100\'den %90\'a düşme süresi) ve Hatırlanabilirlik (Retrievability).',
      application:
        'Bilgiyi henüz çok tazeyken değil, tam unutulmak üzereyken (%80–%90 bandında) geri çağırmak nöral bağı en verimli şekilde güçlendirir ve gereksiz tekrar süresini %20–%40 azaltır.'
    },
    {
      id: 'recall',
      researcher: 'Henry Roediger · Jeffrey Karpicke · John Dunlosky',
      title: 'Aktif Hatırlama (Testing Effect)',
      badge: 'Yüksek Verim',
      accent: 'var(--accent-teal)',
      summary:
        'Dunlosky\'nin kapsamlı meta-analizine göre ders notlarını tekrar okumak ve fosforlu kalemle çizmek en düşük verimli yöntemlerdir; çünkü beynin aşinalığını "öğrendim" sanmasına (yetkinlik yanılsaması) yol açar.',
      application:
        'Her tekrar bloğunda slaytı kapat, boş kâğıda türetme veya soru çözümü yap. Yapamadığın her adım gerçek öğrenmenin başladığı noktadır ve doğrudan Kırmızı Alarm (Error Log) kartına dönüşür.'
    },
    {
      id: 'interleaving',
      researcher: 'Robert & Elizabeth Bjork (UCLA)',
      title: 'İstenen Zorluk (Desirable Difficulty) & Interleaving',
      badge: 'Karışık Pratik',
      accent: 'var(--accent-purple)',
      summary:
        'Tek bir konudan art arda 30 benzer soru çözmek (blok çalışma) kısa vadede rahat hissettirir ama sınavda "hangi yöntemi seçeceğim?" kasını geliştirmez. Interleaving farklı soru tiplerini karıştırarak yöntem tanımayı (discrimination) eğitir.',
      application:
        'Aynı gün tek derse 8 saat gömülme; kuyruk aynı dersten arka arkaya 2\'den fazla ağır blok koymaz. Kritik istisna: ET 3 ve MMET çok benzer sinyal konularını paylaştığı için aynı güne konmaz (proaktif girişim koruması).'
    },
    {
      id: 'oakley',
      researcher: 'Prof. Barbara Oakley (A Mind for Numbers)',
      title: 'Odaklanmış & Dağınık Mod + Chunking',
      badge: 'STEM Beyni',
      accent: 'var(--accent-amber)',
      summary:
        'Mühendislik ve matematik beyni iki modda çalışır: Odaklanmış Mod (adım adım cebir/devre analizi) ve Dağınık Mod (mola, yürüyüş, uyku sırasında arka planda büyük resmi ve bağlantıları kurma).',
      application:
        'ET 3 ve HÖMA 3 gibi soyut derslerde 2 saatlik bloktan sonra mutlaka Dağınık Mod molası ve ertesi gün 15 dakikalık aktif geri çağırma uygula; zor soruda 20 dk takılınca mola verip uyku konsolidasyonundan yararlan.'
    },
    {
      id: 'newport_sung',
      researcher: 'Cal Newport · Dr. Justin Sung',
      title: 'Derin Çalışma, Kavramsal Haritalama & Altklausur Odak',
      badge: 'RWTH Sınav Gücü',
      accent: 'var(--accent-green)',
      summary:
        'Justin Sung ezber kartlarından önce kavramsal yapıyı (mental model) kurmayı; Cal Newport ise dikkat dağınıklığından arındırılmış derin çalışma bloklarında problem-set ve çıkmış sınav simülasyonuna erken geçmeyi savunur.',
      application:
        'RWTH sınavlarında (özellikle HÖMA 3, MMET, ET 1) konu %100 bitmeden, müfredatın yarısında Altklausur formatıyla tanış; Pareto ilkesiyle en çok puan getiren soru kalıplarını ve kendi Hata Defterini merkeze al.'
    }
  ];

  global.SMART_SRS_DATA = {
    COURSE_ORDER: COURSE_ORDER,
    DEFAULT_COURSES: DEFAULT_COURSES,
    createDefaultTopics: createDefaultTopics,
    SCIENCE_PILLARS: SCIENCE_PILLARS
  };
})(window);
