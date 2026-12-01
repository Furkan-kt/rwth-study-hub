# RWTH Study Hub — Teknik İnceleme & Yükseltme Planı (`UPGRADE_PLAN.md`)

**Proje Kökü:** `C:\Users\hp victus\.gemini\antigravity\scratch\rwth-study-hub`
**Durum:** Yalnızca salt-okunur tarama yapıldı; hiçbir kaynak dosya değiştirilmedi.

---

## 1. Dizin Haritası, Tam Dosya Yolları ve Ortak CSS/JS Kullanımı

Kök dizin: `ROOT = C:\Users\hp victus\.gemini\antigravity\scratch\rwth-study-hub`

### 1.1 Portal Giriş Dosyaları ve Ortak Bağımlılık Matrisi

| Modül / Dizin | Giriş Dosyası | Ortak / Harici CSS | Ortak / Modüler JS | Notlar |
|---|---|---|---|---|
| **Ana Sayfa** | `index.html` | Yok (tamamen inline `<style>`) | Yok (inline `<script>`) | `localStorage` üzerinden `sinav_lsk_plan_v3` okur (canlı planlayıcı kartı) ve `rwth_hub_theme_v1` tema anahtarını kullanır. |
| **Planner (`planner/`)** | `planner/index.html` | Yok (tamamen inline `<style>`) | Yok (inline `<script id="app-script">`) | Tek dosyalı offline uygulama; gömülü varsayılan veri `#embedded-state` içinde. |
| **Shared (`shared/`)** | `shared/math.css`<br>`shared/math-render.js` | — | — | Tüm ders portalları (`et3`, `et3/uebung`, `et3/kgu`, `homa3`, `homa3/uebung-kgu`, `get1`) tarafından ortak kullanılır. |
| **ET3 Vorlesung (`et3/`)** | `et3/index.html` | `../shared/math.css`<br>`et3/styles.css` | `../shared/math-render.js`<br>12 adet `et3/js/section-*.js` + `et3/js/app.js` | 22 bölüm (`sec-et3-*`). Derlenmiş çıktı: `et3/ET3-Master.html`. |
| **ET3 Übung (`et3/uebung/`)** | `et3/uebung/index.html` | `../../shared/math.css`<br>`../styles.css` (`et3/styles.css`)<br>`et3/uebung/uebung.css` | `../../shared/math-render.js`<br>7 adet `et3/uebung/js/section-u*.js` + `et3/uebung/js/app.js` | 7 bölüm (`sec-u-*`). Derlenmiş çıktı: `et3/ET3-Uebung-Master.html`. |
| **ET3 KGÜ (`et3/kgu/`)** | `et3/kgu/index.html` | `../../shared/math.css`<br>`../styles.css` (`et3/styles.css`)<br>`../uebung/uebung.css` | `../../shared/math-render.js`<br>8 adet `et3/kgu/js/section-k*.js` + `et3/kgu/js/app.js` | 8 bölüm (`sec-k-*`). Kendi CSS'i yok; `et3/uebung/uebung.css` paylaşır. Derlenmiş çıktı: `et3/ET3-KGU-Master.html`. |
| **HÖMA 3 Skript (`homa3/`)** | `homa3/index.html` | `../shared/math.css`<br>`homa3/styles.css` | `../shared/math-render.js`<br>10 adet `homa3/js/section-*.js` + `homa3/js/app.js` | 19 bölüm (`sec-hm3-*`). Derlenmiş çıktı: `homa3/HOMA3-Master.html`. |
| **HÖMA 3 Übung+KGÜ (`homa3/uebung-kgu/`)** | `homa3/uebung-kgu/index.html` | `../../shared/math.css`<br>`../styles.css` (`homa3/styles.css`)<br>`homa3/uebung-kgu/uebung-kgu.css` | `../../shared/math-render.js`<br>5 adet `homa3/uebung-kgu/js/section-uk*.js` + `homa3/uebung-kgu/js/app.js` | 8 bölüm (`sec-huk-*`). Derlenmiş çıktı: `homa3/HOMA3-Uebung-KGU-Master.html`. |
| **GET1 (`get1/`)** | `get1/index.html` | `../shared/math.css`<br>`get1/styles.css` | 10 adet `get1/js/section-*.js`<br>`../shared/math-render.js` + `get1/js/app.js` | 17 bölüm (`sec-*`). Derlenmiş çıktı: `get1/GET1-LSK-Master.html`. |

### 1.2 Modül Bazlı Alt Dosya Listesi (Kısaltılmış Tam Yollar)
- **`shared/`**: `shared/math.css`, `shared/math-render.js`
- **`planner/`**: `planner/index.html`
- **`et3/`**: `et3/index.html`, `et3/styles.css`, `et3/build.py`, `et3/ET3-Master.html`, `et3/ET3-Uebung-Master.html`, `et3/ET3-KGU-Master.html`, `et3/js/{app,section-overview-detector,section-casio,section-glossary-compare,section-v01-signals,section-v02-faltung,section-v0304-laplace,section-v04-rlc,section-v05v06-synth,section-v07v08-fourier,section-v09v10-hilbert-pn,section-v11v12-discrete-dft,section-practice-quiz}.js`
- **`et3/uebung/`**: `et3/uebung/index.html`, `et3/uebung/uebung.css`, `et3/uebung/build.py`, `et3/uebung/js/{app,section-u0-overview,section-u1-kap1,section-u2-kap2,section-u3-kap3,section-u4a-sampling-dtft,section-u4b-ztrans-dft,section-u5-labs-quiz}.js`
- **`et3/kgu/`**: `et3/kgu/index.html`, `et3/kgu/build.py`, `et3/kgu/js/{app,section-k0-overview,section-k1-kap1,section-k2-kap2,section-k3-kap3,section-k4-kap4,section-k5-kap5,section-k67-kap67,section-k6-labs-quiz}.js`
- **`homa3/`**: `homa3/index.html`, `homa3/styles.css`, `homa3/build.py`, `homa3/HOMA3-Master.html`, `homa3/HOMA3-Uebung-KGU-Master.html`, `homa3/js/{app,section-overview-detector,section-glossary-compare,section-k1-vektoranalysis,section-k2-kurvenintegrale,section-k3-integrale,section-k4-ebene,section-k7-folgen,section-k8-fourier,section-k9-stochastik,section-practice-quiz}.js`
- **`homa3/uebung-kgu/`**: `homa3/uebung-kgu/index.html`, `homa3/uebung-kgu/uebung-kgu.css`, `homa3/uebung-kgu/build.py`, `homa3/uebung-kgu/js/{app,section-uk0-overview,section-uk1-blatt12,section-uk2-blatt34,section-uk3-blatt5-t1,section-uk4-labs-quiz}.js`
- **`get1/`**: `get1/index.html`, `get1/styles.css`, `get1/build.py`, `get1/GET1-LSK-Master.html`, `get1/js/{app,section-overview,section-glossary,section-compare,section-casio,section-complex,section-linalg,section-et1-kap234,section-et1-kap5a,section-et1-kap5b,section-extra-quiz}.js`

---

## 2. Yeşil Kep Simgesi / Favicon, `ders-anlatim-neon` ve Emoji Yoğunluklu Bölümler

### 2.1 Yeşil/Teal Kep Simgesi ve Favicon Durumu
- **Favicon (`<link rel="icon">`):** Projedeki hiçbir HTML dosyasında ve hiçbir `build.py` şablonunda şu an favicon tanımlı değildir (sıfır eşleşme). Eklenecekse tüm `index.html` dosyalarına ve tüm `build.py` `<head>` şablonlarına tutarlı biçimde eklenmelidir.
- **Yeşil/Teal Kep Simgesi (`.brand-icon`):**
  - `planner/index.html` **L164–174**: `.brand-icon { background: linear-gradient(135deg, #14B8A6, #0F766E); ... }`
  - `planner/index.html` **L1092–1097**: `<div class="brand-icon" aria-hidden="true">` içinde beyaz çizgili mezuniyet kepi SVG'si (`<path d="M22 10v6M2 10l10-5 10 5-10 5z">` + `<path d="M6 12v5c3 3 9 3 12 0v-5">`).
- **Mezuniyet Kepi Emojisi (`🎓`):**
  - `et3/js/section-overview-detector.js` **L10** (`.hero-tag`) ve **L20** (`.callout-title`).

### 2.2 `ders-anlatim-neon` Geçen Tüm Kaynak Dosyalar
1. `index.html` — **L464, L465, L501** (3 geçiş; ET3 Übung, ET3 KGÜ ve HÖMA 3 Übung+KGÜ madde açıklamalarında).
2. `et3/uebung/index.html` — **L6** (`<title>`), **L19** (`<span class="badge cyan">ders-anlatim-neon • Sıfır Ön Bilgi</span>`).
3. `et3/uebung/build.py` — **L102** (hata/assert metni), **L121** (gömülü `<title>` şablonu).
4. `et3/uebung/js/section-u0-overview.js` — **L16, L166** (2 geçiş).
5. `et3/kgu/index.html` — **L6** (`<title>`), **L19** (`<span class="badge cyan">ders-anlatim-neon • Sıfır Ön Bilgi</span>`).
6. `et3/kgu/build.py` — **L103** (hata/assert metni), **L122** (gömülü `<title>` şablonu).
7. `homa3/uebung-kgu/build.py` — **L182** (`fail(...)` mesajı).
8. `homa3/uebung-kgu/js/section-uk0-overview.js` — **L25, L163** (2 geçiş).
- *(Ayrıca derlenmiş çıktılar `et3/ET3-Uebung-Master.html`, `et3/ET3-KGU-Master.html`, `homa3/HOMA3-Uebung-KGU-Master.html` rebuild edilince güncellenir.)*

### 2.3 Emoji Yoğunluklu AI-Slop Bölümleri (Tarama Özeti)
`planner/index.html` yalnızca 1 adet `✓` içerip temiz inline SVG kullanırken, diğer tüm portalların hem HTML kabuğu (`.nav-group-title`, `.nav-hub-link`, `.nav-vorlesung-link`, `.hero-tag`, `.theme-btn`, `.btn`) hem de JS içerik dosyaları yüksek emoji yoğunluğuna sahiptir (`🧠`, `💡`, `✅`, `❌`, `🎯`, `🚀`, `🚨`, `📝`, `📗`, `🧩`, `🇩🇪`, `🇹🇷`):
- **Arayüz kabukları (HTML):** `index.html` (45), `et3/index.html` (43), `homa3/index.html` (36), `get1/index.html` (26), `homa3/uebung-kgu/index.html` (20), `et3/kgu/index.html` (19), `et3/uebung/index.html` (18).
- **En yoğun içerik modülleri (JS):**
  - `et3/kgu/js/`: `section-k4-kap4.js` (210), `section-k1-kap1.js` (166), `section-k67-kap67.js` (103), `section-k3-kap3.js` (90), `section-k2-kap2.js` (68), `section-k5-kap5.js` (68).
  - `et3/uebung/js/`: `section-u1-kap1.js` (169), `section-u4b-ztrans-dft.js` (147), `section-u2-kap2.js` (122), `section-u4a-sampling-dtft.js` (91), `section-u3-kap3.js` (71).
  - `homa3/uebung-kgu/js/`: `section-uk1-blatt12.js` (167), `section-uk3-blatt5-t1.js` (158), `section-uk2-blatt34.js` (152), `app.js` (61).
  - `homa3/js/`: `section-k9-stochastik.js` (103), `app.js` (78), `section-k2-kurvenintegrale.js` (67), `section-k1-vektoranalysis.js` (63), `section-k8-fourier.js` (45), `section-k3-integrale.js` (44), `section-k7-folgen.js` (43).
  - `et3/js/`: `app.js` (68), `section-v01-signals.js` (43), `section-overview-detector.js` (38), `section-v09v10-hilbert-pn.js` (36), `section-v05v06-synth.js` (35), `section-v11v12-discrete-dft.js` (32).
  - `get1/js/`: `section-et1-kap234.js` (60), `section-et1-kap5a.js` (32), `section-linalg.js` (30), `section-et1-kap5b.js` (28).

---

## 3. Sol Menü (Sidebar) Yapısı: `V01–V12`, Vorlesung, Übung ve KGÜ

Tüm ders portalları (`et3`, `et3/uebung`, `et3/kgu`, `homa3`, `homa3/uebung-kgu`, `get1`) aynı iskeleti paylaşır:

### 3.1 HTML Yapısı
```html
<div class="layout">
  <aside class="sidebar" id="sidebar">
    <!-- 1. Portallar arası geçiş linkleri -->
    <a class="nav-hub-link" href="../index.html">...</a>
    <a class="nav-vorlesung-link" href="../index.html">...</a> <!-- übung/kgu alt portallarında -->

    <!-- 2. Canlı arama kutusu -->
    <input type="search" id="navSearch" class="sidebar-search" ... />

    <!-- 3. Düz (açılır-kapanır olmayan) gruplar -->
    <div class="nav-group">
      <div class="nav-group-title">V01: Zaman Alanı &amp; LTI</div>
      <button class="nav-item active" data-sec="sec-et3-v01-signals" type="button">
        <span>V01A: Sinyaller, Euler, Dönüşümler &amp; Lab 1</span>
        <span class="nav-check">✓</span>
      </button>
    </div>
  </aside>
  <main class="main-content">
    <section class="section-view" id="sec-..."></section>
  </main>
</div>
```

### 3.2 CSS Sınıfları ve Dosya Konumları
- **Ana layout & sidebar sınıfları** (`et3/styles.css` L152–255, `homa3/styles.css` L167–270, `get1/styles.css` L140–213):
  - `.layout` (`display: flex; padding-top: var(--header-h);`)
  - `.sidebar` (`position: fixed; top: var(--header-h); left: 0; bottom: 0; width: var(--sidebar-w); overflow-y: auto;`; mobilde `transform: translateX(-100%)` ve `.sidebar.open { transform: translateX(0); }`)
  - `.sidebar-search` (arama alanı)
  - `.nav-group` (`margin-bottom: 14px`) ve `.nav-group-title` (11px, uppercase, `font-weight: 800`, `color: var(--text-muted)`)
  - `.nav-item` (`display: flex; justify-content: space-between; min-height: 44px;`), durum sınıfları `.nav-item.active` ve `.nav-item.done .nav-check`
  - `.nav-hub-link` (Study Hub dönüş butonu; üst barda `.top-hub-link` ile yeniden kullanılır)
- **Vorlesung / Übung / KGÜ geçiş link sınıfları:**
  - `et3/index.html` (L23–25, L36–38) ve `homa3/index.html` (L23–24, L35–36): `.nav-hub-link` (+ `.top-hub-link`) üzerine inline `style="border-color:...;color:...;background:..."` ile Übung ve KGÜ butonları verilir.
  - `et3/uebung/uebung.css` (L7–25) ve `homa3/uebung-kgu/uebung-kgu.css` (L8–30): `.nav-vorlesung-link` (+ `.top-vorlesung-link`) tanımlıdır; `et3/uebung/index.html`, `et3/kgu/index.html` ve `homa3/uebung-kgu/index.html` içinde Vorlesung/Skript ve kardeş Übung/KGÜ bağlantıları için kullanılır.
  - `homa3/uebung-kgu/uebung-kgu.css` (L147–170): sidebar altındaki `.future-pill` etiketi.
- **ET3 Vorlesung Gruplandırması (`et3/index.html` L73–159):** `V01`, `V02–V03`, `V03–V04` (`V04B`, `V04C`), `V05–V06`, `V06–V08`, `V09–V10`, `V11–V12` grupları `.nav-group` + `.nav-group-title` altında `button.nav-item[data-sec]` olarak yer alır.

---

## 4. `planner/index.html` — `sinav_lsk_plan_v3` Şeması, Günlük Dersler, Metotlar ve Üst Butonlar

### 4.1 `sinav_lsk_plan_v3` Veri Şeması
- **Anahtar & Kaynaklar:** `STORAGE_KEY = 'sinav_lsk_plan_v3'` (L1252), gömülü JSON `<script id="embedded-state" type="application/json">` (L1243), varsayılan üretici `createDefaultState()` (L1303) ve `buildInitialDailyLogs()` (L1270).
- **Üst Düzey Yapı:**
  - `meta`: `{ version: 3, savedAt: string (ISO) }`
  - `theme`: `'light' | 'dark'`
  - `exams[]` *(9 varsayılan sınav)*: `{ id, ders, kategori, tur, tarih, not, durum }`
    - Kategoriler: `Alttan Ders`, `Dönem Dersi`
    - Türler: `Klausur (Ana Sınav)`, `LSK (Bonus Quiz)`
    - Durumlar: `Başlanmadı`, `Devam Ediyor`, `Tekrar Aşamasında`, `Hazır`, `Tamamlandı`
  - `weeklyBlocks[]` *(23 varsayılan blok)*: `{ id, gun, saatAraligi, ders, kategori, icerik, sure, durum, not }`
    - Kategoriler: `Alttan Ders`, `Dönem Dersi`, `LSK (Bonus Quiz)`, `Praktikum`, `Sabit Lab`, `Boş / Tampon Gün`
    - Durumlar: `Bekliyor`, `Tamamlandı`, `Telafiye Alındı`
  - `dailyLogs[]` *(28 günlük kayıt, 2026-11-25 başlangıç)*: `{ id, tarih, gun, gunTuru, odak, gerceklesen, not }`
    - Gün türleri: `Çalışma Günü`, `Boş / Tampon Gün`, `LSK Günü`, `Klausur Günü`
  - `timerSessions[]`: Zamanlayıcıdan kaydedilen odak oturumları listesi (varsayılan `[]`).

### 4.2 Günlük Ders Listeleri (Varsayılan v3 — 42s/Hafta, 2s Bloklar)
Sabit kurallar: `HOMA_FORBIDDEN_DAYS = ['Perşembe', 'Cuma', 'Cumartesi', 'Pazar']` (HÖMA 3 yalnızca Pzt–Çar) ve `ET 3 ≠ MMET` aynı gün çakışma kontrolü.
- **Pazartesi (4 blok, 8s):** `09:00–11:00` ET 1 · `11:30–13:30` MMET · `14:30–16:30` İNFO 1 · `17:00–19:00` HÖMA 3
- **Salı (4 blok, 6s + Sabit Lab):** `09:00–11:00` ET 3 · `11:15–13:15` HÖMA 3 · `13:45–15:45` ELEKTRO PRAKTİKUM 2 (0s Sabit Lab) · `16:30–18:30` PRAKTİKUM İNFO
- **Çarşamba (4 blok, 8s):** `09:00–11:00` HÖMA 3 · `11:30–13:30` MMET · `14:30–16:30` İNFO 1 · `17:00–19:00` ET 1 (LSK Hazırlık)
- **Perşembe (3 blok, 6s):** `09:00–11:00` ET 1 · `11:30–13:30` ET 3 (LSK Hazırlık) · `14:30–16:30` PRAKTİKUM 3
- **Cuma (4 blok, 8s):** `09:00–11:00` MMET · `11:30–13:30` İNFO 1 · `14:30–16:30` ET 1 · `17:00–19:00` MMET
- **Cumartesi (3 blok, 6s):** `09:00–11:00` ET 1 · `11:30–13:30` İNFO 1 · `14:30–16:30` ET 3
- **Pazar (1 blok, 0s):** Tam Gün `BOŞ GÜN / TAMPON GÜN`

### 4.3 Mevcut Çalışma Metotları ve Sekmeler
- **6 Ana Sekme (`<nav class="nav-bar">`, L1166–1211):** `dailyPlan`, `weekly`, `dashboard`, `exams`, `dailyLog`, `timer`.
- **Odak Zamanlayıcısı Metotları (`applyTimerPreset` L3586–3609, arayüz L3767–3772):**
  1. `single120` — `120 dk Tek Blok (2s)`
  2. `split2x50` — `2 × 50 dk (+10 dk Mola)`
  3. `pomo25` — `25 / 5 Pomodoro`
  4. `stopwatch` — `Serbest Kronometre`
- *(Not: Active Recall, Feynman, Leitner vb. ayrı bir çalışma metodu seçicisi veya rehberi henüz yoktur; yalnızca zamanlayıcı preset'leri ve `.rule-pills` kural rozetleri mevcuttur.)*

### 4.4 Üst Kısımdaki Aksiyon Butonlarının Konumları
`planner/index.html` içinde `<header class="app-header">` → `<div class="header-actions">` (**L1111–1159**), olay dinleyicileri **L4019–4047**:
- `← RWTH Study Hub` (`a.btn.btn-header-ghost`, `href="../index.html"`) — **L1112**
- `Bilgisayara İndir (.html)` (`#btn-download-html` → `downloadStandaloneHtml`) — **L1113–1120** (event: **L4019**)
- `CSV (Excel)` (`#btn-export-csv` → `exportActiveCsv`) — **L1122–1129** (event: **L4020**)
- `JSON Yedek` (`#btn-export-json` → `exportJsonBackup`) — **L1131–1137** (event: **L4021**)
- `JSON Yükle` (`#btn-import-json` + gizli `<input type="file" id="json-file-input">`) — **L1139–1146** (event: **L4024**)
- `Varsayılana Sıfırla` (`#btn-reset-default`) — **L1148–1154** (event: **L4030**)
- Tema değiştirici (`#btn-theme-toggle`) — **L1156–1158**

---

## 5. Tek-Dosya Offline Paket Üreten Build Scriptleri ve Kritik Dikkat Noktaları

### 5.1 Build Scriptleri ve Çıktıları

| Script Yolu | Okunan Kaynaklar | Üretilen Standalone Paket |
|---|---|---|
| `et3/build.py` | `et3/index.html`, `shared/math.css`, `et3/styles.css`, `et3/js/*.js` (sabit `js_order`) | `et3/ET3-Master.html` |
| `et3/uebung/build.py` | `et3/uebung/index.html`, `shared/math.css`, `et3/styles.css`, `et3/uebung/uebung.css`, `et3/uebung/js/*.js` (+ `et3/build.py` math motoru) | `et3/ET3-Uebung-Master.html` |
| `et3/kgu/build.py` | `et3/kgu/index.html`, `shared/math.css`, `et3/styles.css`, `et3/uebung/uebung.css`, `et3/kgu/js/*.js` (+ `et3/build.py` math motoru) | `et3/ET3-KGU-Master.html` |
| `homa3/build.py` | `homa3/index.html`, `shared/math.css`, `homa3/styles.css`, `homa3/js/*.js` (sabit `js_order`) | `homa3/HOMA3-Master.html` |
| `homa3/uebung-kgu/build.py` | `homa3/uebung-kgu/index.html` (dinamik `section-uk*.js` keşfi), `shared/math.css`, `homa3/styles.css`, `homa3/uebung-kgu/uebung-kgu.css`, `js/app.js` (+ `homa3/build.py` math motoru) | `homa3/HOMA3-Uebung-KGU-Master.html` |
| `get1/build.py` | **DİKKAT:** `root` hâlâ eski `...\scratch\get1-lsk-prep` yoluna sabitli! `styles.css` + gömülü `math_css` + `js/*.js` | `get1-lsk-prep\GET1-LSK-Master.html` *(düzeltilmeli)* |

*(Ayrıca `planner/index.html` kendi içinde `downloadStandaloneHtml()` ile `Sinav_ve_LSK_Calisma_Uygulamasi_v3.html` indirir.)*

### 5.2 Değişikliklerde Bozulmaması İçin Kritik Kurallar
1. **`<!-- Modular content scripts` İşaretçisi Korunmalı:** Tüm 6 `build.py` scripti `re.search(r'<body>(.*?)<!-- Modular content scripts', idx_html, re.S)` ile gövdeyi keser. Bu HTML yorumu silinir veya değiştirilirse build kırılır.
2. **Hardcoded `<head>` Şablonları Senkron Tutulmalı:** Hiçbir `build.py` scripti kaynak `index.html`'in `<head>` bloğunu kopyalamaz; kendi f-string `<head>` bloğunu yazar. Yeni favicon, `<title>` değişikliği (ör. `(ders-anlatim-neon)` temizliği) veya ortak yeni CSS dosyası eklenirken **hem `index.html` hem ilgili `build.py`** güncellenmelidir.
3. **Bölüm Sayısı & Eşleşme Assertion'ları:**
   - `et3/build.py` (`len == 22`), `et3/uebung/build.py` (`len == 7`), `et3/kgu/build.py` (`len == 8`), `homa3/build.py` (`len == 19`) sabit bölüm sayısı ve `html_secs == nav_secs == js_secs` (`data-sec` ↔ `<section id>` ↔ JS key) kontrolü yapar. Sidebar düzenlenirken `data-sec` değerleri bozulmamalıdır.
4. **Tam `href="..."` String Değişimleri:**
   - Build scriptleri portallar arası geçişleri `body_inner.replace('href="uebung/index.html"', 'href="ET3-Uebung-Master.html"')` gibi birebir string eşleşmesiyle dönüştürür. Linklerdeki `href="..."` tırnak tipi veya göreli yol formatı değiştirilmemelidir.
5. **Sabit Mutlak Yollar ve Eski Artifact Yolları:**
   - Tüm `build.py` dosyaları `artifact_path` olarak eski conversation `brain/` dizinlerine de kopya yazar.
   - `get1/build.py` (L3) hâlâ `rwth-study-hub\get1` yerine eski `get1-lsk-prep` klasörünü işaret etmekte ve `../shared/math.css` yerine kendi kopya `math_css` bloğunu gömmektedir; GET1 güncellenirse önce bu yol düzeltilmelidir.
6. **Sıkı Offline & İçerik Doğrulamaları:**
   - Çıktıda tam 1 `<script>...</script>` bloğu, sıfır `http(s)://` `<script>`/`<link>` referansı, `app.js` içinde sıfır ham LaTeX ayracı (`\(`, `\[`), sıfır çevrilmemiş `\cmd` ve `homa3*` altında sıfır yasaklı hesap makinesi kelimesi (`FORBIDDEN_CALC_WORD`) şartı vardır.
   - `et3/uebung/build.py`, `et3/kgu/build.py` ve `homa3/uebung-kgu/build.py` içindeki `BANNED_PHRASES` kontrolü `ders-anlatim-neon` metnini hata mesajında geçirmektedir; metin temizlenirken bu satırlar da güncellenmelidir.
