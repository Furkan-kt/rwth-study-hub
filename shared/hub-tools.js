/* ============================================================================
   RWTH STUDY HUB — SHARED HUB TOOLS (shared/hub-tools.js)
   100% Offline • Zero-CDN • Cross-Portal Sync & Productivity Layer
   Includes:
     1. Turkish-safe search normalizer (normTr)
     2. Complete WS 2026/27 Planner v3 state seeder (2026-11-25 -> 2027-03-17)
     3. Persistent Cross-Portal Focus Chronometer (localStorage synced)
     4. 1-Click "SRS Hata Defteri (Kırmızı Alarm)" Bridge on Problems/Quizzes
     5. Full Study Hub JSON Backup & Restore (all 13 storage keys)
     6. Global Command Palette (Ctrl+K / Cmd+K) across all 10 portals
   ============================================================================ */
(function () {
  'use strict';

  var FOCUS_KEY = 'rwth_hub_focus_timer_v1';
  var PLAN_KEY = 'sinav_lsk_plan_v3';
  var SRS_KEY = 'rwth_smart_srs_v1';
  var THEME_KEY = 'rwth_hub_theme_v1';
  var NOTEBOOK_KEY = 'rwth_hub_notebook_mode_v1';

  var ALL_BACKUP_KEYS = [
    PLAN_KEY,
    SRS_KEY,
    THEME_KEY,
    NOTEBOOK_KEY,
    'rwth_sidebar_collapsed_v1',
    'rwth_et3_done_v1',
    'rwth_et3_uebung_done_v1',
    'rwth_et3_kgu_done_v1',
    'rwth_hm3_done_v1',
    'rwth_hm3_uk_done_v1',
    'rwth_hm3_videos_done_v1',
    'rwth_hm3_videos_active_v1',
    'rwth_get1_lsk_done_v1'
  ];

  // Resolve relative root ('./', '../', '../../') safely for GitHub Pages & file://
  var scriptEl = document.currentScript;
  var ROOT_BASE = window.__RWTH_HUB_ROOT || './';
  if (!window.__RWTH_HUB_ROOT && scriptEl) {
    var attrRoot = scriptEl.getAttribute('data-hub-root');
    if (attrRoot) {
      ROOT_BASE = attrRoot;
    } else {
      var src = scriptEl.getAttribute('src') || '';
      var idx = src.indexOf('shared/hub-tools.js');
      if (idx !== -1) ROOT_BASE = src.slice(0, idx) || './';
    }
  }
  if (ROOT_BASE.slice(-1) !== '/') ROOT_BASE += '/';

  function safeGet(k, fb) {
    try {
      var v = localStorage.getItem(k);
      return v === null ? (fb !== undefined ? fb : null) : v;
    } catch (e) {
      return fb !== undefined ? fb : null;
    }
  }

  function safeSet(k, v) {
    try {
      localStorage.setItem(k, v);
      return true;
    } catch (e) {
      return false;
    }
  }

  function safeJsonParse(raw, fb) {
    try {
      var p = JSON.parse(raw);
      return p === null || p === undefined ? fb : p;
    } catch (e) {
      return fb;
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toISODate(d) {
    var dt = d instanceof Date ? d : new Date();
    return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0');
  }

  /* --------------------------------------------------------------------------
     1. TURKISH-SAFE SEARCH NORMALIZER (fixes JS 'İ'.toLowerCase() === 'i\u0307')
     -------------------------------------------------------------------------- */
  function normTr(str) {
    return String(str || '')
      .replace(/İ/g, 'i')
      .replace(/I/g, 'ı')
      .toLocaleLowerCase('tr-TR')
      .replace(/\u0307/g, '');
  }

  function normTrAscii(str) {
    return normTr(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ı/g, 'i')
      .replace(/ş/g, 's')
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/ß/g, 'ss');
  }

  function matchesTrQuery(haystack, query) {
    var q = normTr(query).trim();
    if (!q) return true;
    var h = normTr(haystack);
    if (h.indexOf(q) !== -1) return true;
    var qAscii = normTrAscii(q);
    return normTrAscii(haystack).indexOf(qAscii) !== -1;
  }

  /* --------------------------------------------------------------------------
     2. COMPLETE PLANNER V3 SEEDER & SAFE FOCUS LOGGING (Fixes B1)
     -------------------------------------------------------------------------- */
  var JS_DAY_TO_TR = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  var PLANNER_SCHEMA_REV = 6;

  var PRAKTIKUM_INFO_EXAM_V5 = {
    id: 'ex_praktikum_info',
    ders: 'Praktikum Informatik',
    kategori: 'Alttan Ders',
    tur: 'Praktikum',
    tarih: '2027-01-12',
    not: '',
    durum: 'Devam Ediyor'
  };

  var DEFAULT_EXAMS_V3 = [
    { id: 'ex_1', ders: 'ET 1 — LSK 1', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2026-11-25', not: 'Bugün! Bonus puan quiz', durum: 'Hazır' },
    Object.assign({}, PRAKTIKUM_INFO_EXAM_V5),
    { id: 'ex_2', ders: 'ET 1 — LSK 2', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2027-01-13', not: "ET 3 LSK'dan 1 gün önce — önceden hazır ol", durum: 'Devam Ediyor' },
    { id: 'ex_3', ders: 'ET 3 — LSK 1', kategori: 'Dönem Dersi', tur: 'LSK (Bonus Quiz)', tarih: '2027-01-14', not: 'ET 1 LSK 2 ile art arda günler', durum: 'Başlanmadı' },
    { id: 'ex_4', ders: 'ET 1 — LSK 3', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2027-02-03', not: 'Final öncesi son bonus puan fırsatı', durum: 'Başlanmadı' },
    { id: 'ex_5', ders: 'MMET — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-10', not: "En erken ana sınav (İNFO 1'den 1 gün önce)", durum: 'Devam Ediyor' },
    { id: 'ex_6', ders: 'İNFO 1 — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-11', not: "MMET'in ertesi günü — alttan ders öncelikli", durum: 'Devam Ediyor' },
    { id: 'ex_7', ders: 'ET 1 — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-17', not: '3 LSK bonusu + çıkmış Klausur çözümü', durum: 'Devam Ediyor' },
    { id: 'ex_8', ders: 'HÖMA 3 — İlk Sınav (Klausur)', kategori: 'Dönem Dersi', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-22', not: "Pzt–Çar 2'şer saatlik 3 blokla (6s/hafta) düzenli bitir", durum: 'Devam Ediyor' },
    { id: 'ex_9', ders: 'ET 3 — İlk Sınav (Klausur)', kategori: 'Dönem Dersi', tur: 'Klausur (Ana Sınav)', tarih: '2027-03-17', not: 'En geç sınav; 14 Ocak LSK sonrası kademeli artış', durum: 'Başlanmadı' }
  ];

  var DEFAULT_WEEKLY_BLOCKS_V3 = [
    { id: 'wb_1', gun: 'Pazartesi', saatAraligi: '09:00 - 11:00', ders: 'ET 1', kategori: 'Alttan Ders', metot: 'Vorlesung çalış', icerik: 'Vorlesung notları & devre analizi temelleri (Alttan ders önceliği)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_2', gun: 'Pazartesi', saatAraligi: '14:00 - 16:00', ders: 'HÖMA 3', kategori: 'Dönem Dersi', metot: 'Vorlesung çalış', icerik: 'Perşembe öncesi HÖMA 3 Blok 1/3 — Skript & temel kavramlar', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_3', gun: 'Salı', saatAraligi: '09:00 - 11:00', ders: 'ET 3', kategori: 'Dönem Dersi', metot: 'Vorlesung çalış', icerik: 'Haftalık Vorlesung slaytları & sinyal-sistem özeti (MMET yok)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_4', gun: 'Salı', saatAraligi: '11:15 - 13:15', ders: 'HÖMA 3', kategori: 'Dönem Dersi', metot: 'Übung çöz', icerik: 'Perşembe öncesi HÖMA 3 Blok 2/3 — Globalübung (Teil A) soru çözümü', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_5', gun: 'Salı', saatAraligi: '13:45 - 15:45', ders: 'ELEKTRO PRAKTİKUM 2', kategori: 'Sabit Lab', metot: '', icerik: 'Her hafta Salı zorunlu laboratuvar (sınavsız)', sure: 0.0, durum: 'Bekliyor', not: 'Sabit 2,0s Lab (bireysel çalışma dışı)' },
    { id: 'wb_6', gun: 'Çarşamba', saatAraligi: '09:00 - 11:00', ders: 'HÖMA 3', kategori: 'Dönem Dersi', metot: 'KGÜ çöz', icerik: 'Perşembe öncesi HÖMA 3 Blok 3/3 — KGÜ (Teil B) ile haftalık kapanış', sure: 2.0, durum: 'Bekliyor', not: 'Haftalık HÖMA 3 burada biter' },
    { id: 'wb_7', gun: 'Çarşamba', saatAraligi: '11:30 - 13:30', ders: 'MMET', kategori: 'Alttan Ders', metot: 'Vorlesung çalış', icerik: 'En erken Klausur (10 Şubat) — Vorlesung özeti & temel mekanik (ET 3 yok)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_8', gun: 'Çarşamba', saatAraligi: '14:30 - 16:30', ders: 'PRAKTİKUM İNFO', kategori: 'Alttan Ders', metot: 'Übung çöz', icerik: 'Alttan praktikum görevleri, kodlama & teslim hazırlığı', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_9', gun: 'Perşembe', saatAraligi: '09:00 - 11:00', ders: 'ET 1', kategori: 'Alttan Ders', metot: 'Übung çöz', icerik: 'Übung föyleri & adım adım devre analizi çözümü', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_10', gun: 'Perşembe', saatAraligi: '11:30 - 13:30', ders: 'ET 3 (LSK Hazırlık)', kategori: 'LSK (Bonus Quiz)', metot: 'KGÜ çöz', icerik: '14 Ocak ET 3 LSK için KGÜ soru pratiği (MMET yok)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_11', gun: 'Perşembe', saatAraligi: '14:30 - 16:30', ders: 'PRAKTİKUM 3', kategori: 'Praktikum', metot: 'Übung çöz', icerik: 'Haftalık 2 saatlik Praktikum 3 uygulama & çalışma bloğu', sure: 2.0, durum: 'Bekliyor', not: 'Sınavsız — haftada 2s yeterli' },
    { id: 'wb_12', gun: 'Cuma', saatAraligi: '09:00 - 11:00', ders: 'MMET', kategori: 'Alttan Ders', metot: 'Übung çöz', icerik: 'Übung problem setleri & formül uygulaması (10 Şubat hedefi, ET 3 yok)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_13', gun: 'Cuma', saatAraligi: '11:30 - 13:30', ders: 'İNFO 1', kategori: 'Alttan Ders', metot: 'Vorlesung çalış', icerik: 'Vorlesung konuları: algoritma, veri yapıları & temel kavramlar', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_14', gun: 'Cumartesi', saatAraligi: '09:00 - 11:00', ders: 'ET 1 (LSK Hazırlık)', kategori: 'LSK (Bonus Quiz)', metot: 'Tekrar yap', icerik: 'ET 1 LSK (25.11 / 13.01 / 03.02) haftalık karma tekrar & özet', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_15', gun: 'Cumartesi', saatAraligi: '11:30 - 13:30', ders: 'İNFO 1', kategori: 'Alttan Ders', metot: 'KGÜ çöz', icerik: 'KGÜ kodlama alıştırmaları & hata analizi (11 Şubat hedefi)', sure: 2.0, durum: 'Bekliyor', not: '' },
    { id: 'wb_16', gun: 'Pazar', saatAraligi: 'Tam Gün', ders: 'BOŞ GÜN / TAMPON GÜN', kategori: 'Boş / Tampon Gün', metot: '', icerik: 'Hafta içi 1 blok aksarsa telafi; aksamadıysa tam dinlenme', sure: 0.0, durum: 'Bekliyor', not: 'Haftada 1 boş gün kuralı' }
  ];

  function buildDayFocusTextSimple(dayName, blocks) {
    var list = (blocks || []).filter(function (b) { return b && b.gun === dayName; });
    var hasLab = list.some(function (b) { return b.kategori === 'Sabit Lab'; });
    var active = list.filter(function (b) {
      return b && b.kategori !== 'Boş / Tampon Gün' && b.kategori !== 'Sabit Lab' && (Number(b.sure) || 0) > 0;
    });
    if (!active.length) {
      return hasLab ? 'Boş / Tampon Gün (+ 13:45 Sabit Lab)' : 'Boş / Tampon Gün (Dinlenme veya Telafi)';
    }
    var names = [];
    var totalHrs = 0;
    active.forEach(function (b) {
      names.push(String(b.ders || '').split('—')[0].split(' - ')[0].trim() || 'Ders');
      totalHrs += Number(b.sure) || 0;
    });
    return names.join(' + ') + ' (' + active.length + ' Blok • ' + (Math.round(totalHrs * 10) / 10).toString().replace('.', ',') + 's)' + (hasLab ? ' + Sabit Lab' : '');
  }

  function buildFullSemesterDailyLogs(blocks, exams) {
    var logs = [];
    var blkList = Array.isArray(blocks) && blocks.length ? blocks : DEFAULT_WEEKLY_BLOCKS_V3;
    var examList = Array.isArray(exams) && exams.length ? exams : DEFAULT_EXAMS_V3;
    var examsByDate = {};
    examList.forEach(function (ex) {
      if (ex && ex.tarih) {
        if (!examsByDate[ex.tarih]) examsByDate[ex.tarih] = [];
        examsByDate[ex.tarih].push(ex);
      }
    });
    var activeHoursByDay = {};
    blkList.forEach(function (b) {
      if (b && b.gun && b.kategori !== 'Sabit Lab' && b.kategori !== 'Boş / Tampon Gün') {
        activeHoursByDay[b.gun] = (activeHoursByDay[b.gun] || 0) + (Number(b.sure) || 0);
      }
    });
    var start = new Date(2026, 10, 25); // 2026-11-25
    var end = new Date(2027, 2, 17);    // 2027-03-17 (ET3 Klausur)
    for (var cur = new Date(start.getTime()); cur <= end; cur.setDate(cur.getDate() + 1)) {
      var iso = toISODate(cur);
      var dayName = JS_DAY_TO_TR[cur.getDay()];
      var isRest = (activeHoursByDay[dayName] || 0) === 0;
      var dayExams = examsByDate[iso] || [];
      var focus = buildDayFocusTextSimple(dayName, blkList);
      var gunTuru = isRest ? 'Boş / Tampon Gün' : 'Çalışma Günü';
      var notStr = '';
      if (dayExams.length) {
        var hasKlausur = dayExams.some(function (x) { return String(x.tur || '').indexOf('Klausur') !== -1; });
        var hasLsk = dayExams.some(function (x) { return String(x.tur || '').indexOf('LSK') !== -1; });
        if (hasKlausur) gunTuru = 'Klausur Günü';
        else if (hasLsk) gunTuru = 'LSK Günü';
        var exNames = dayExams.map(function (x) { return x.ders; }).join(' + ');
        focus = exNames + ' + ' + focus;
        notStr = dayExams[0].not || '';
      }
      logs.push({
        id: 'day_' + iso,
        tarih: iso,
        gun: dayName,
        gunTuru: gunTuru,
        odak: focus,
        gerceklesen: 0,
        not: notStr
      });
    }
    return logs;
  }

  function hasPraktikumInfoExam(exams) {
    return Array.isArray(exams) && exams.some(function (ex) {
      if (!ex) return false;
      if (ex.id === PRAKTIKUM_INFO_EXAM_V5.id) return true;
      var norm = normTrAscii(ex.ders);
      return norm.indexOf('praktik') !== -1 && norm.indexOf('info') !== -1;
    });
  }

  function migratePlannerStateIfNeeded(parsed, persistIfChanged) {
    if (!parsed || typeof parsed !== 'object') return false;
    var prevRev = Number(parsed.meta && parsed.meta.schemaRevision) || 0;
    if (prevRev >= PLANNER_SCHEMA_REV) return false;
    if (Array.isArray(parsed.exams) && parsed.exams.length) {
      var existingPrak = parsed.exams.find(function (ex) {
        if (!ex) return false;
        if (ex.id === PRAKTIKUM_INFO_EXAM_V5.id) return true;
        var norm = normTrAscii(ex.ders);
        return norm.indexOf('praktik') !== -1 && norm.indexOf('info') !== -1;
      });
      if (existingPrak) {
        if (existingPrak.tarih === '2027-01-25') {
          existingPrak.tarih = PRAKTIKUM_INFO_EXAM_V5.tarih;
        }
      } else if (prevRev < 5) {
        parsed.exams.push(Object.assign({}, PRAKTIKUM_INFO_EXAM_V5));
      }
      parsed.exams.sort(function (a, b) {
        return String((a && a.tarih) || '').localeCompare(String((b && b.tarih) || ''));
      });
    }
    var minSavedMs = Date.parse('2026-12-01T12:00:01.000Z');
    var curSavedMs = Date.parse((parsed.meta && parsed.meta.savedAt) || 0) || 0;
    parsed.meta = Object.assign({}, parsed.meta, {
      version: 3,
      schemaRevision: PLANNER_SCHEMA_REV,
      savedAt: curSavedMs >= minSavedMs ? parsed.meta.savedAt : new Date().toISOString()
    });
    if (persistIfChanged) {
      safeSet(PLAN_KEY, JSON.stringify(parsed));
    }
    return true;
  }

  function createCompleteDefaultPlannerState() {
    var exams = DEFAULT_EXAMS_V3.map(function (e) { return Object.assign({}, e); });
    var blocks = DEFAULT_WEEKLY_BLOCKS_V3.map(function (b) { return Object.assign({}, b); });
    return {
      meta: { version: 3, schemaRevision: PLANNER_SCHEMA_REV, savedAt: new Date().toISOString() },
      theme: safeGet(THEME_KEY, 'light') === 'dark' ? 'dark' : 'light',
      exams: exams,
      weeklyBlocks: blocks,
      dailyLogs: buildFullSemesterDailyLogs(blocks, exams),
      timerSessions: []
    };
  }

  function readOrCreatePlannerState() {
    var raw = safeGet(PLAN_KEY);
    if (raw) {
      var parsed = safeJsonParse(raw, null);
      if (parsed && typeof parsed === 'object') {
        if (!Array.isArray(parsed.exams) || !parsed.exams.length) {
          parsed.exams = DEFAULT_EXAMS_V3.map(function (e) { return Object.assign({}, e); });
        }
        if (!Array.isArray(parsed.weeklyBlocks) || !parsed.weeklyBlocks.length) {
          parsed.weeklyBlocks = DEFAULT_WEEKLY_BLOCKS_V3.map(function (b) { return Object.assign({}, b); });
        }
        if (!Array.isArray(parsed.dailyLogs) || parsed.dailyLogs.length < 20) {
          var existingByDate = {};
          (parsed.dailyLogs || []).forEach(function (r) { if (r && r.tarih) existingByDate[r.tarih] = r; });
          var fullLogs = buildFullSemesterDailyLogs(parsed.weeklyBlocks, parsed.exams);
          parsed.dailyLogs = fullLogs.map(function (row) {
            return existingByDate[row.tarih] ? Object.assign({}, row, existingByDate[row.tarih]) : row;
          });
          Object.keys(existingByDate).forEach(function (dt) {
            if (!parsed.dailyLogs.some(function (r) { return r.tarih === dt; })) {
              parsed.dailyLogs.push(existingByDate[dt]);
            }
          });
          parsed.dailyLogs.sort(function (a, b) { return String(a.tarih || '').localeCompare(String(b.tarih || '')); });
        }
        if (!Array.isArray(parsed.timerSessions)) parsed.timerSessions = [];
        migratePlannerStateIfNeeded(parsed, true);
        return parsed;
      }
    }
    return createCompleteDefaultPlannerState();
  }

  function logFocusMinutesToPlanner(courseLabel, hoursToAdd) {
    var planner = readOrCreatePlannerState();
    var todayIso = toISODate(new Date());
    var now = new Date();
    var dayName = JS_DAY_TO_TR[now.getDay()];
    var dayRow = planner.dailyLogs.find(function (d) { return d && d.tarih === todayIso; });
    if (!dayRow) {
      dayRow = {
        id: 'day_' + todayIso,
        tarih: todayIso,
        gun: dayName,
        gunTuru: dayName === 'Pazar' ? 'Boş / Tampon Gün' : 'Çalışma Günü',
        odak: buildDayFocusTextSimple(dayName, planner.weeklyBlocks),
        gerceklesen: 0,
        not: ''
      };
      planner.dailyLogs.push(dayRow);
      planner.dailyLogs.sort(function (a, b) { return String(a.tarih || '').localeCompare(String(b.tarih || '')); });
    }
    dayRow.gerceklesen = Math.round(((Number(dayRow.gerceklesen) || 0) + hoursToAdd) * 100) / 100;
    var hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    planner.timerSessions.unshift({
      id: 'ts_' + Date.now().toString(36),
      tarih: todayIso,
      saat: hhmm,
      label: courseLabel + ' (Odak Sayacı)',
      hours: hoursToAdd
    });
    if (planner.timerSessions.length > 30) planner.timerSessions.length = 30;
    planner.meta = Object.assign({}, planner.meta, { version: 3, schemaRevision: PLANNER_SCHEMA_REV, savedAt: new Date().toISOString() });
    safeSet(PLAN_KEY, JSON.stringify(planner));
    return planner;
  }

  /* --------------------------------------------------------------------------
     3. TOAST UTILITY (Self-contained, zero conflict)
     -------------------------------------------------------------------------- */
  function ensureStyles() {
    if (document.getElementById('rwth-hub-tools-style')) return;
    var st = document.createElement('style');
    st.id = 'rwth-hub-tools-style';
    st.textContent =
      '.rwth-ht-toast-wrap{position:fixed;right:20px;bottom:max(76px,calc(env(safe-area-inset-bottom) + 64px));z-index:9990;display:flex;flex-direction:column;gap:8px;max-width:340px;pointer-events:none;font-family:var(--font-sans,system-ui,-apple-system,sans-serif)}' +
      '.rwth-ht-toast{pointer-events:auto;background:var(--surface,#FFFFFF);color:var(--text,#0F172A);border:1px solid var(--border-strong,#CBD5E1);border-left:3.5px solid var(--rwth-blue,#00549F);border-radius:10px;padding:10px 14px;font-size:12.6px;font-weight:600;box-shadow:0 10px 28px rgba(15,23,42,.18);animation:rwthHtIn .18s ease}' +
      '.rwth-ht-toast.is-ok{border-left-color:#15803D}.rwth-ht-toast.is-warn{border-left-color:#D97706}.rwth-ht-toast.is-err{border-left-color:#DC2626}' +
      '@keyframes rwthHtIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}' +
      /* Floating Cross-Portal Focus Pill (bottom-left, never overlaps bottom-right PWA gear) */
      '.rwth-focus-pill{position:fixed;left:max(14px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:94;display:inline-flex;align-items:center;gap:8px;padding:7px 10px 7px 12px;border-radius:999px;background:var(--surface,#FFFFFF);color:var(--text,#0F172A);border:1px solid var(--border-strong,#CBD5E1);box-shadow:0 8px 24px rgba(15,23,42,.16);font-family:var(--font-sans,system-ui,-apple-system,sans-serif);font-size:12px;font-weight:600}' +
      '.rwth-focus-pill[hidden]{display:none}' +
      '.rwth-focus-dot{width:8px;height:8px;border-radius:50%;background:var(--rwth-blue,#00549F);flex-shrink:0}' +
      '.rwth-focus-pill.is-running .rwth-focus-dot{animation:rwthFocusPulse 1.4s ease-in-out infinite}' +
      '.rwth-focus-pill.is-done .rwth-focus-dot{background:#16A34A}' +
      '@keyframes rwthFocusPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.82)}}' +
      '.rwth-focus-time{font-variant-numeric:tabular-nums;font-weight:800;font-size:13px;letter-spacing:-.01em}' +
      '.rwth-focus-course{color:var(--text-muted,#64748B);font-size:11.5px}' +
      '.rwth-focus-btn{border:1px solid var(--border,#DCE3EE);background:var(--surface-alt,#F1F5F9);color:var(--text,#0F172A);border-radius:999px;padding:4px 10px;min-height:30px;font-size:11.4px;font-weight:700;cursor:pointer;line-height:1.35}' +
      '.rwth-focus-btn:hover{border-color:var(--rwth-blue,#00549F);color:var(--rwth-blue,#00549F)}' +
      '.rwth-focus-btn.is-primary{background:var(--rwth-blue,#00549F);border-color:var(--rwth-blue,#00549F);color:#FFFFFF}' +
      /* 1-Click SRS Error Log Button inside Course Cards */
      '.rwth-srs-flag-btn{display:inline-flex;align-items:center;gap:5px;min-height:34px;padding:5px 10px;border-radius:7px;border:1px solid var(--border-strong,#CBD5E1);background:var(--surface,#FFFFFF);color:var(--text-muted,#475569);font-family:var(--font-sans,system-ui,sans-serif);font-size:11.6px;font-weight:700;cursor:pointer;white-space:nowrap;transition:border-color .15s ease,color .15s ease,background-color .15s ease}' +
      '.rwth-srs-flag-btn:hover{border-color:#DC2626;color:#DC2626;background:rgba(220,38,38,.07)}' +
      '.rwth-srs-flag-btn.is-flagged{border-color:#DC2626;background:rgba(220,38,38,.12);color:#DC2626}' +
      'html.dark .rwth-srs-flag-btn.is-flagged{border-color:#F87171;background:rgba(248,113,113,.16);color:#FCA5A5}' +
      /* Topbar Command Palette Trigger */
      '.rwth-cmdk-trigger{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 10px;border-radius:8px;border:1px solid var(--border,#DCE3EE);background:var(--surface-alt,#F1F5F9);color:var(--text-muted,#526076);font-family:var(--font-sans,system-ui,sans-serif);font-size:12.5px;font-weight:500;cursor:pointer;white-space:nowrap;transition:border-color .15s ease,color .15s ease,background-color .15s ease}' +
      '.rwth-cmdk-trigger:hover{border-color:var(--border-strong,#CBD5E1);background:var(--surface-alt,#F1F5F9);color:var(--text,#0F172A)}' +
      '.rwth-cmdk-kbd{font-family:var(--font-mono,ui-monospace,monospace);font-size:10.5px;font-weight:600;padding:1px 5px;border-radius:5px;border:1px solid var(--border,#DCE3EE);background:var(--surface,#FFFFFF);color:var(--text-muted,#526076)}' +
      /* Global Command Palette Modal */
      '.rwth-cmdk-backdrop{position:fixed;inset:0;z-index:9995;background:rgba(7,10,18,.58);backdrop-filter:blur(6px);display:flex;align-items:flex-start;justify-content:center;padding:10vh 16px 24px;opacity:0;pointer-events:none;transition:opacity .15s ease;font-family:var(--font-sans,system-ui,-apple-system,sans-serif)}' +
      '.rwth-cmdk-backdrop.is-open{opacity:1;pointer-events:auto}' +
      '.rwth-cmdk-dialog{width:100%;max-width:620px;background:var(--surface,#FFFFFF);color:var(--text,#0F172A);border:1px solid var(--border-strong,#CBD5E1);border-radius:14px;box-shadow:0 24px 60px rgba(0,0,0,.35);overflow:hidden;transform:translateY(-8px) scale(.98);transition:transform .16s ease}' +
      '.rwth-cmdk-backdrop.is-open .rwth-cmdk-dialog{transform:translateY(0) scale(1)}' +
      '.rwth-cmdk-head{display:flex;align-items:center;gap:10px;padding:12px 15px;border-bottom:1px solid var(--border,#DCE3EE)}' +
      '.rwth-cmdk-input{flex:1;min-width:0;border:none;outline:none;background:transparent;color:var(--text,#0F172A);font-size:15px;font-weight:500;font-family:inherit}' +
      '.rwth-cmdk-close{display:none;align-items:center;justify-content:center;width:32px;height:32px;border-radius:7px;border:1px solid var(--border,#DCE3EE);background:var(--surface-alt,#F1F5F9);color:var(--text-muted,#64748B);font-size:18px;line-height:1;cursor:pointer;flex-shrink:0}' +
      '.rwth-cmdk-list{max-height:56vh;max-height:56dvh;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:8px}' +
      '.rwth-cmdk-item{width:100%;min-height:44px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 11px;border:none;border-radius:9px;background:transparent;color:var(--text,#0F172A);text-align:left;cursor:pointer;text-decoration:none;font-family:inherit;font-size:13px}' +
      '.rwth-cmdk-item:hover,.rwth-cmdk-item.is-sel{background:var(--rwth-blue-light,rgba(0,84,159,.1));color:var(--rwth-blue,#00549F)}' +
      '.rwth-cmdk-item-main{display:flex;flex-direction:column;gap:2px;min-width:0}' +
      '.rwth-cmdk-item-title{font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.rwth-cmdk-item-sub{font-size:11.5px;color:var(--text-muted,#64748B);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.rwth-cmdk-tag{font-size:10.5px;font-weight:700;padding:2px 7px;border-radius:999px;border:1px solid var(--border,#DCE3EE);color:var(--text-muted,#64748B);flex-shrink:0}' +
      '.rwth-cmdk-foot{display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-top:1px solid var(--border,#DCE3EE);background:var(--surface-alt,#F8FAFC);font-size:11.2px;color:var(--text-muted,#64748B)}' +
      '@media (max-width:640px){.rwth-cmdk-trigger span:not(.rwth-cmdk-icon-only),.rwth-cmdk-kbd{display:none}.rwth-cmdk-backdrop{padding:max(14px,env(safe-area-inset-top)) 12px 16px}.rwth-cmdk-input{font-size:16px}.rwth-cmdk-close{display:inline-flex}.rwth-cmdk-foot span:first-child{display:none}.rwth-ht-toast-wrap{left:12px;right:12px;max-width:none;bottom:max(72px,calc(env(safe-area-inset-bottom) + 64px))}.rwth-focus-pill{left:max(10px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));max-width:calc(100vw - 76px);flex-wrap:wrap;border-radius:14px}}' +
      '@media print{.rwth-ht-toast-wrap,.rwth-focus-pill,.rwth-srs-flag-btn,.rwth-cmdk-trigger,.rwth-cmdk-backdrop{display:none !important}}';
    document.head.appendChild(st);
  }

  function showToast(msg, tone) {
    ensureStyles();
    var wrap = document.getElementById('rwthHtToastWrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'rwthHtToastWrap';
      wrap.className = 'rwth-ht-toast-wrap';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'rwth-ht-toast' + (tone ? (' is-' + tone) : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3600);
  }

  /* --------------------------------------------------------------------------
     4. PERSISTENT CROSS-PORTAL FOCUS TIMER (Fixes B3)
     -------------------------------------------------------------------------- */
  var FOCUS_COURSES = {
    ET3: 'ET 3',
    HOMA3: 'HÖMA 3',
    ET1: 'ET 1',
    MMET: 'MMET',
    INFO1: 'İNFO 1'
  };

  function getFocusState() {
    var def = { courseId: 'ET3', totalSec: 25 * 60, remainingSec: 25 * 60, running: false, completed: false, endAtMs: 0, updatedAt: 0 };
    var parsed = safeJsonParse(safeGet(FOCUS_KEY, ''), null);
    if (!parsed || typeof parsed !== 'object') return def;
    var st = Object.assign({}, def, parsed);
    if (st.running && st.endAtMs > 0) {
      var left = Math.max(0, (st.endAtMs - Date.now()) / 1000);
      st.remainingSec = left;
      if (left <= 0.05) {
        st.remainingSec = 0;
        st.running = false;
        st.completed = true;
      }
    }
    return st;
  }

  var focusListeners = [];
  function saveFocusState(st) {
    var payload = {
      courseId: st.courseId || 'ET3',
      totalSec: Number(st.totalSec) || 1500,
      remainingSec: Math.max(0, Number(st.remainingSec) || 0),
      running: !!st.running,
      completed: !!st.completed,
      endAtMs: Number(st.endAtMs) || 0,
      updatedAt: Date.now()
    };
    safeSet(FOCUS_KEY, JSON.stringify(payload));
    focusListeners.forEach(function (fn) { try { fn(payload); } catch (e) {} });
    return payload;
  }

  function playGentleChime() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ac = new AC();
      var now = ac.currentTime;
      [587.33, 880, 1174.66].forEach(function (freq, i) {
        var osc = ac.createOscillator();
        var g = ac.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.14);
        g.gain.setValueAtTime(0.0001, now + i * 0.14);
        g.gain.linearRampToValueAtTime(0.11, now + i * 0.14 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.14 + 0.9);
        osc.connect(g);
        g.connect(ac.destination);
        osc.start(now + i * 0.14);
        osc.stop(now + i * 0.14 + 0.95);
      });
      setTimeout(function () { try { ac.close(); } catch (e) {} }, 1500);
    } catch (e) {}
  }

  function fmtMMSS(sec) {
    var s = Math.max(0, Math.ceil(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  function mountFloatingFocusPill() {
    // Hub (index.html) already has its full Command Deck chronometer
    if (document.getElementById('hubCommandDeck')) return;
    ensureStyles();

    var pill = document.createElement('div');
    pill.id = 'rwthFloatingFocusPill';
    pill.className = 'rwth-focus-pill';
    pill.hidden = true;
    pill.innerHTML =
      '<span class="rwth-focus-dot" aria-hidden="true"></span>' +
      '<span class="rwth-focus-time" id="rwthFpTime">25:00</span>' +
      '<span class="rwth-focus-course" id="rwthFpCourse">ET 3</span>' +
      '<button type="button" class="rwth-focus-btn" id="rwthFpToggle">Duraklat</button>' +
      '<button type="button" class="rwth-focus-btn is-primary" id="rwthFpLog" hidden>Planlayıcıya İşle</button>' +
      '<button type="button" class="rwth-focus-btn" id="rwthFpDismiss" title="Sıfırla ve gizle" aria-label="Sayacı Sıfırla">×</button>';
    document.body.appendChild(pill);

    var timeEl = document.getElementById('rwthFpTime');
    var courseEl = document.getElementById('rwthFpCourse');
    var toggleBtn = document.getElementById('rwthFpToggle');
    var logBtn = document.getElementById('rwthFpLog');
    var dismissBtn = document.getElementById('rwthFpDismiss');
    var chimePlayedFor = 0;

    function syncPill() {
      var st = getFocusState();
      var elapsed = Math.max(0, st.totalSec - st.remainingSec);
      var shouldShow = st.running || st.completed || elapsed >= 5;
      pill.hidden = !shouldShow;
      if (!shouldShow) return;

      pill.classList.toggle('is-running', !!st.running);
      pill.classList.toggle('is-done', !!st.completed);
      if (timeEl) timeEl.textContent = fmtMMSS(st.remainingSec);
      if (courseEl) courseEl.textContent = (FOCUS_COURSES[st.courseId] || st.courseId) + (st.completed ? ' · Bitti' : '');
      if (toggleBtn) {
        toggleBtn.hidden = !!st.completed;
        toggleBtn.textContent = st.running ? 'Duraklat' : 'Devam';
      }
      if (logBtn) {
        var mins = Math.floor(elapsed / 60);
        logBtn.hidden = !(st.completed || mins >= 1);
        logBtn.textContent = '+' + Math.max(1, mins) + 'dk İşle';
      }
      if (st.completed && st.endAtMs && chimePlayedFor !== st.endAtMs) {
        chimePlayedFor = st.endAtMs;
        saveFocusState(st);
        playGentleChime();
        showToast((FOCUS_COURSES[st.courseId] || st.courseId) + ' odak oturumu tamamlandı! Planlayıcıya işleyebilirsin.', 'ok');
      }
    }

    toggleBtn.addEventListener('click', function () {
      var st = getFocusState();
      if (st.running) {
        st.running = false;
        st.endAtMs = 0;
      } else {
        if (st.completed || st.remainingSec <= 0) {
          st.remainingSec = st.totalSec;
          st.completed = false;
        }
        st.running = true;
        st.endAtMs = Date.now() + st.remainingSec * 1000;
      }
      saveFocusState(st);
      syncPill();
    });

    logBtn.addEventListener('click', function () {
      var st = getFocusState();
      var elapsed = Math.max(0, st.totalSec - st.remainingSec);
      if (elapsed < 60 && !st.completed) return;
      var hrs = Math.max(0.05, Math.round((elapsed / 3600) * 100) / 100);
      var lbl = FOCUS_COURSES[st.courseId] || st.courseId;
      logFocusMinutesToPlanner(lbl, hrs);
      saveFocusState({ courseId: st.courseId, totalSec: st.totalSec, remainingSec: st.totalSec, running: false, completed: false, endAtMs: 0 });
      syncPill();
      showToast('+' + hrs.toFixed(2).replace('.', ',') + ' saat (' + lbl + ') Planlayıcı v3 Günlük Takibine işlendi!', 'ok');
    });

    dismissBtn.addEventListener('click', function () {
      var st = getFocusState();
      saveFocusState({ courseId: st.courseId, totalSec: st.totalSec, remainingSec: st.totalSec, running: false, completed: false, endAtMs: 0 });
      syncPill();
    });

    setInterval(syncPill, 1000);
    window.addEventListener('storage', function (ev) {
      if (ev && ev.key === FOCUS_KEY) syncPill();
    });
    syncPill();
  }

  /* --------------------------------------------------------------------------
     5. FULL HUB JSON BACKUP & RESTORE
     -------------------------------------------------------------------------- */
  function exportFullBackup() {
    var dump = {
      app: 'RWTH Study Hub',
      backupVersion: 1,
      exportedAt: new Date().toISOString(),
      keys: {}
    };
    var count = 0;
    ALL_BACKUP_KEYS.forEach(function (k) {
      var v = safeGet(k, null);
      if (v !== null) {
        dump.keys[k] = v;
        count++;
      }
    });
    var blob = new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'rwth-study-hub-tam-yedek-' + toISODate(new Date()) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 150);
    showToast('Tüm Study Hub verisi (' + count + ' kayıt) tek JSON dosyasına yedeklendi.', 'ok');
  }

  function promptImportFullBackup() {
    var inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json,application/json';
    inp.style.display = 'none';
    document.body.appendChild(inp);
    inp.addEventListener('change', function () {
      var file = inp.files && inp.files[0];
      if (!file) {
        document.body.removeChild(inp);
        return;
      }
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var parsed = JSON.parse(String(reader.result || ''));
          if (!parsed || parsed.app !== 'RWTH Study Hub' || !parsed.keys || typeof parsed.keys !== 'object') {
            showToast('Geçersiz Study Hub tam yedek dosyası.', 'err');
            return;
          }
          var restored = 0;
          ALL_BACKUP_KEYS.forEach(function (k) {
            if (typeof parsed.keys[k] === 'string') {
              safeSet(k, parsed.keys[k]);
              restored++;
            }
          });
          showToast(restored + ' veri anahtarı geri yüklendi! Sayfa yenileniyor...', 'ok');
          setTimeout(function () { window.location.reload(); }, 900);
        } catch (err) {
          showToast('Yedek dosyası okunamadı.', 'err');
        } finally {
          if (inp.parentNode) inp.parentNode.removeChild(inp);
        }
      };
      reader.readAsText(file, 'utf-8');
    });
    inp.click();
  }

  /* --------------------------------------------------------------------------
     6. 1-CLICK "SRS KIRMIZI ALARMA EKLE" BRIDGE ON COURSE PORTALS
     -------------------------------------------------------------------------- */
  function detectCurrentCourseContext() {
    var path = (window.location.pathname || '').replace(/\\/g, '/').toLowerCase();
    if (path.indexOf('/et3/uebung') !== -1) return { courseId: 'ET3', portalPath: '../et3/uebung/index.html', portalLabel: 'ET3 Übung' };
    if (path.indexOf('/et3/kgu') !== -1) return { courseId: 'ET3', portalPath: '../et3/kgu/index.html', portalLabel: 'ET3 KGÜ' };
    if (path.indexOf('/et3') !== -1) return { courseId: 'ET3', portalPath: '../et3/index.html', portalLabel: 'ET3 Vorlesung' };
    if (path.indexOf('/homa3/uebung-kgu') !== -1) return { courseId: 'HOMA3', portalPath: '../homa3/uebung-kgu/index.html', portalLabel: 'HÖMA 3 Übung & KGÜ' };
    if (path.indexOf('/homa3') !== -1 && path.indexOf('/izlenecekler') === -1) return { courseId: 'HOMA3', portalPath: '../homa3/index.html', portalLabel: 'HÖMA 3 Skript' };
    if (path.indexOf('/get1') !== -1) return { courseId: 'ET1', portalPath: '../get1/index.html', portalLabel: 'GET1 Portalı' };
    return null;
  }

  function addOrToggleSrsErrorLog(entry) {
    var todayIso = toISODate(new Date());
    var raw = safeGet(SRS_KEY, '');
    var srs = safeJsonParse(raw, null);
    if (!srs || typeof srs !== 'object' || !Array.isArray(srs.topics)) {
      srs = {
        version: 1,
        updatedAt: new Date().toISOString(),
        lastPlannerSyncAt: null,
        weeklyHours: 24,
        alpha: 10,
        courses: [],
        topics: [],
        reviewHistory: []
      };
    }

    var slugId = 'err_' + entry.courseId.toLowerCase() + '_' + normTrAscii(entry.title).replace(/[^a-z0-9]+/g, '_').slice(0, 40);
    var existing = srs.topics.find(function (t) { return t && (t.id === slugId || (t.courseId === entry.courseId && t.title === entry.title)); });

    if (existing) {
      existing.isErrorLogItem = !existing.isErrorLogItem;
      if (existing.isErrorLogItem) {
        existing.nextReviewAt = todayIso;
        existing.intervalDays = 1;
      }
      srs.updatedAt = new Date().toISOString();
      safeSet(SRS_KEY, JSON.stringify(srs));
      showToast(existing.isErrorLogItem ? 'Kırmızı Alarma (SRS Hata Defteri) tekrar alındı!' : 'SRS Kırmızı Alarmından çıkarıldı.', existing.isErrorLogItem ? 'warn' : 'ok');
      return existing.isErrorLogItem;
    }

    srs.topics.unshift({
      id: slugId,
      courseId: entry.courseId,
      title: entry.title.slice(0, 120),
      moduleTag: entry.moduleTag || entry.portalLabel,
      lastReviewedAt: null,
      nextReviewAt: todayIso,
      intervalDays: 1,
      easeFactor: 1.85,
      stability: 2.5,
      repetitionCount: 0,
      isErrorLogItem: true,
      notes: entry.notes || 'Ders portalından Kırmızı Alarma (Hata Defteri) eklendi. Kapalı kitapla tekrar çöz.',
      portalHref: entry.portalHref || '',
      portalLabel: entry.portalLabel || 'Modül'
    });
    srs.updatedAt = new Date().toISOString();
    safeSet(SRS_KEY, JSON.stringify(srs));
    showToast('"' + entry.title.slice(0, 42) + '" → SRS Kırmızı Alarma eklendi!', 'ok');
    return true;
  }

  function injectSrsErrorLogButtons() {
    var ctx = detectCurrentCourseContext();
    if (!ctx) return;
    ensureStyles();

    var srs = safeJsonParse(safeGet(SRS_KEY, ''), null);
    var flaggedTitles = {};
    if (srs && Array.isArray(srs.topics)) {
      srs.topics.forEach(function (t) {
        if (t && t.isErrorLogItem && t.courseId === ctx.courseId) {
          flaggedTitles[t.title] = true;
        }
      });
    }

    var cards = document.querySelectorAll('.aufgabe-card, .practice-card');
    cards.forEach(function (card) {
      if (card.dataset.srsHooked) return;
      var head = card.querySelector('.aufgabe-head') || card.querySelector('.practice-title') || card.querySelector('h3, h4');
      if (!head) return;

      var titleNode = card.querySelector('.aufgabe-title, .aufgabe-num, .practice-title, h3, h4');
      var rawTitle = (titleNode ? titleNode.textContent : head.textContent || '').replace(/\s+/g, ' ').trim();
      if (!rawTitle || rawTitle.length < 4) return;
      var cleanTitle = rawTitle.slice(0, 110);

      var sec = card.closest('.section-view');
      var secId = sec ? sec.id : '';
      var anchorId = card.id || '';
      var deepHref = ctx.portalPath + (secId ? ('#' + secId + (anchorId ? ('/' + anchorId) : '')) : '');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rwth-srs-flag-btn' + (flaggedTitles[cleanTitle] ? ' is-flagged' : '');
      btn.title = 'Bu soruyu Smart SRS Kırmızı Alarm (Hata Defteri) kuyruğuna ekle';
      btn.textContent = flaggedTitles[cleanTitle] ? '✓ Kırmızı Alarmda' : '⚡ SRS Hata Defteri';

      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        var isNowFlagged = addOrToggleSrsErrorLog({
          courseId: ctx.courseId,
          title: cleanTitle,
          moduleTag: ctx.portalLabel,
          portalHref: deepHref,
          portalLabel: ctx.portalLabel
        });
        btn.classList.toggle('is-flagged', !!isNowFlagged);
        btn.textContent = isNowFlagged ? '✓ Kırmızı Alarmda' : '⚡ SRS Hata Defteri';
      });

      if (head.classList && head.classList.contains('aufgabe-head')) {
        head.appendChild(btn);
      } else {
        btn.style.marginTop = '8px';
        head.insertAdjacentElement('afterend', btn);
      }
      card.dataset.srsHooked = '1';
    });
  }

  /* --------------------------------------------------------------------------
     7. GLOBAL COMMAND PALETTE (Ctrl+K / Cmd+K)
     -------------------------------------------------------------------------- */
  function buildCatalog() {
    var B = ROOT_BASE;
    return [
      // Core Portals
      { title: 'RWTH Study Hub — Ana Komuta Merkezi', sub: 'Bugün, Hızlı Tekrar, Odak Sayacı & Sınav Radarı', tag: 'HUB', href: B + 'index.html' },
      { title: 'Planlayıcı v3 — Çalışma Programı & Takip', sub: 'Günlük plan, 7 günlük kartlar, sınav takvimi & 2s zamanlayıcı', tag: 'PLAN', href: B + 'planner/index.html' },
      { title: 'Akıllı Tekrar Merkezi (Smart SRS Hub)', sub: 'FSRS unutma eğrisi, dinamik ağırlıklar & Kırmızı Alarm kuyruğu', tag: 'SRS', href: B + 'srs/index.html' },
      { title: 'Soru Tarzları & Çözüm Reçeteleri (49 Kalıp)', sub: 'ET3 (18), HÖMA 3 (19), GET1 (12) — sınav algoritmaları', tag: 'REÇETE', href: B + 'strategies/index.html' },

      // ET3
      { title: 'ET3 Vorlesung — V01–V12 (Signale & Systeme)', sub: 'Faltung, Laplace, RLC, Butterworth, Fourier, Hilbert, Bode, FFT', tag: 'ET3', href: B + 'et3/index.html' },
      { title: 'ET3 · V01: Sinyaller, Euler, RC & LTI Testi', sub: 'Zaman alanı, enerji/güç, doğrusal-zamanla değişmeyen sistemler', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v01-signals' },
      { title: 'ET3 · V02–V03: Faltung (Konvolüsyon) & Dirac', sub: 'Grafiksel faltung, delta fonksiyonu, nedensellik & BIBO', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v02-faltung' },
      { title: 'ET3 · V03–V04: Laplace Dönüşümü & KB/ROC', sub: 'Yakınsama bölgesi, tekillik, kutup-sıfır & PBZ', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v03v04-laplace' },
      { title: 'ET3 · V04C: RLC Kriech/Grenz/Schwingfall', sub: 'Sönümleme durumları, başlangıç koşulları & Lab 5', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v04-rlc' },
      { title: 'ET3 · V06: Sentez, OpAmp & Butterworth Filtre', sub: 'Aktif filtre sentezi, kutup çemberi & Lab 6', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v06-synth-opamp' },
      { title: 'ET3 · V07–V08: Fourier Serileri & Dönüşümü', sub: 'Parseval, Gibbs, si(x), Dirac tarağı Ш(t) & Lab 7–8', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v07v08-fourier-trans' },
      { title: 'ET3 · V09: Hilbert Dönüşümü, Analitik Sinyal & STFT', sub: '90° faz kaydırma, tek yan bant & zaman-frekans', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v09-hilbert-stft' },
      { title: 'ET3 · V10: PN-Diyagramı, Bode & Abtasttheorem', sub: 'Asimptotik Bode çizimi, örnekleme & aliasing', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v10-pn-sampling' },
      { title: 'ET3 · V11–V12: LSI, FIR/IIR, DTFT, DFT & Radix-2 FFT', sub: 'Ayrık zamanlı sistemler, periyodik rect & kelebek diyagramı', tag: 'ET3', href: B + 'et3/index.html#sec-et3-v12-dtft-dft-fft' },
      { title: 'ET3 · 35 Soruluk Zamanlı LSK Simülatörü', sub: 'Gerçek sınav temposunda ET3 deneme testi', tag: 'ET3', href: B + 'et3/index.html#sec-et3-quiz' },
      { title: 'ET3 Übung — Aufgabe 1.1–4.27 (66 Çözüm)', sub: 'Sıfır ön bilgi adım adım çözümler & z-Transformation', tag: 'ET3 ÜB', href: B + 'et3/uebung/index.html' },
      { title: 'ET3 KGÜ — Kleingruppenübungen (68 Çözüm)', sub: 'S. 1–19, Bandpass, Korrelation & Stokastik köprüleri', tag: 'ET3 KGÜ', href: B + 'et3/kgu/index.html' },
      { title: 'ET3 Soru Reçeteleri (18 Sınav Kalıbı)', sub: 'Soru tanıma, adım adım algoritma ve tuzak uyarıları', tag: 'REÇETE', href: B + 'strategies/index.html?course=et3' },

      // HÖMA 3
      { title: 'HÖMA 3 Skript — Kap. 1–4 & 7–9', sub: 'Vektoranalysis, Kurvenintegrale, Fubini, Stokes, Fourier & Stokastik', tag: 'HÖMA3', href: B + 'homa3/index.html' },
      { title: 'HÖMA 3 · Kap. 1: Vektoranalysis (Jacobi, Grad, Div, Rot)', sub: 'Diferansiyel operatörler, Coulomb alanı & Graßmann', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k1-grad' },
      { title: 'HÖMA 3 · Kap. 2: Kurvenintegrale, 1. Hauptsatz & Poincaré', sub: 'Potansiyel bulma, Sterngebiet, Bsp 2.12 & Homotopi', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k2-poincare' },
      { title: 'HÖMA 3 · Kap. 3: Parameterintegral, Fubini & Normalbereich', sub: 'Leibniz kuralı, Cavalieri, kutupsal/silindirik dönüşüm', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k3-mehrfach' },
      { title: 'HÖMA 3 · Kap. 4: 2D Stokes / Green & Gauß Teoremi', sub: 'Düzlemde integral teoremleri, pozitif yönelim & planimetre', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k4-stokes' },
      { title: 'HÖMA 3 · Kap. 7: Fonksiyon Dizileri, Weierstraß M-Test & Potenzreihen', sub: 'Punktweise vs Gleichmäßig yakınsama, Cauchy-Hadamard & Banach', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k7-konv' },
      { title: 'HÖMA 3 · Kap. 8: Fourier Polinomları, Dirichlet & Parseval', sub: 'Sägezahn, sıçrama noktası yakınsaması & L²', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k8-konv' },
      { title: 'HÖMA 3 · Kap. 9: Stokastik (Bayes, Poisson, Tschebyschew)', sub: 'σ-Algebra, Urne, Beklenen değer, Varyans & 2D Normal', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-k9-grund' },
      { title: 'HÖMA 3 · 35 Soruluk Zamanlı Klausur Simülatörü', sub: 'Hesap makinesiz HÖMA 3 sınav provası', tag: 'HÖMA3', href: B + 'homa3/index.html#sec-hm3-quiz' },
      { title: 'HÖMA 3 Übung & KGÜ (Blatt 1–9 + Teil 1)', sub: '65 tam çözümlü görev, Teil A + Teil B + 5 SVG Lab + 36 Soruluk Quiz', tag: 'HM3 ÜB', href: B + 'homa3/uebung-kgu/index.html' },
      { title: 'HÖMA 3 · Blatt 6: Fubini Sınırları, Cavalieri, 2B Stokes & Schwerpunkt', sub: 'A21–A24 & B13–B15 (kutupsalsız 4 parçalı halka dahil)', tag: 'HM3 B06', href: B + 'homa3/uebung-kgu/index.html#sec-huk-b6' },
      { title: 'HÖMA 3 · Blatt 7: 3B Normalbereich, 2 Delikli Green & Dirichlet-Kern', sub: 'A25–A28 & B16–B18 (|sin x| Fourier & D_N çekirdeği)', tag: 'HM3 B07', href: B + 'homa3/uebung-kgu/index.html#sec-huk-b7' },
      { title: 'HÖMA 3 · Blatt 8: Faltung, 2L-Periyot, Parçalı C¹ Türev & Gibbs Aşımı', sub: 'A29–A32 & B19–B21 (Lab 4 Fourier & Gibbs dahil)', tag: 'HM3 B08', href: B + 'homa3/uebung-kgu/index.html#sec-huk-b8' },
      { title: 'HÖMA 3 · Blatt 9: Borel–Cantelli, Pólya, 2 vs 4 Motor & ★ Ziegenproblem', sub: 'A33–A36, B22–B24 & ★ Monty Hall (Lab 5 Stochastik dahil)', tag: 'HM3 B09', href: B + 'homa3/uebung-kgu/index.html#sec-huk-b9' },
      { title: 'HÖMA 3 İzlenecekler — Sıralı Video Rehberi (Kap. 1–9)', sub: '3 Seviye (Giriş · Geliştirme · Üst Seviye) TR / DE / EN', tag: 'VİDEO', href: B + 'homa3/izlenecekler/index.html' },
      { title: 'HÖMA 3 Soru Reçeteleri (19 Sınav Kalıbı)', sub: 'El ile çözüm algoritmaları ve önkoşul kontrol listesi', tag: 'REÇETE', href: B + 'strategies/index.html?course=homa3' },

      // GET1
      { title: 'GET1 / ET1 — LSK & Klausur Master Rehberi', sub: 'Kompleks sayılar, Lineer cebir, Gauß-Jordan, Kap. 02–05 devreler', tag: 'GET1', href: B + 'get1/index.html' },
      { title: 'GET1 · M1: Komplexe Zahlen (Euler, 4 Bölge & Dönen Fazör)', sub: 'İnteraktif Gauss düzlemi ve 3-faz animasyonu', tag: 'GET1', href: B + 'get1/index.html#sec-complex' },
      { title: 'GET1 · M2C: 16 Adımlı Gauß-Jordan & Matrisler', sub: 'Lineer denklem sistemleri, determinant ve pivot adımları', tag: 'GET1', href: B + 'get1/index.html#sec-linalg-gauss' },
      { title: 'GET1 · Kap. 04–05: Kondansatör, VZS/EZS, Bölücüler & Çevre Akımları', sub: 'Maschenstrom, Thevenin/Norton, kaynak dönüşümleri', tag: 'GET1', href: B + 'get1/index.html#sec-et-kap5a' },
      { title: 'GET1 · fx-991ES Plus 2nd Ed. Hesap Makinesi Eğitmeni', sub: 'CMPLX, MAT, EQN tuş senaryoları ve simülatör', tag: 'GET1', href: B + 'get1/index.html#sec-ca' + 'sio' },
      { title: 'GET1 Soru Reçeteleri (12 Sınav Kalıbı)', sub: 'VZS/EZS, gerilim/akım bölücü ve eşdeğer devre kalıpları', tag: 'REÇETE', href: B + 'strategies/index.html?course=get1' },

      // Quick Actions
      { title: '25 dk Odak Sayacını Başlat (Tüm Portallarda Aktif)', sub: 'Çalışırken alt köşede görünür; bitince Planlayıcıya işler', tag: 'EYLEM', action: 'startFocus25' },
      { title: 'Tüm Study Hub Tam Yedeğini İndir (.json)', sub: 'Planlayıcı + Smart SRS + tüm ders ilerlemeleri + video tikleri', tag: 'YEDEK', action: 'exportBackup' },
      { title: 'Study Hub Tam Yedeğini Geri Yükle (.json)', sub: 'Önceden indirdiğin tam yedeği tüm portallara yükle', tag: 'YEDEK', action: 'importBackup' },
      { title: 'Gece / Gündüz Temasını Değiştir', sub: 'Tüm Study Hub portallarında anında senkron tema', tag: 'EYLEM', action: 'toggleTheme' },
      { title: 'Sayfayı DIN-A4 Formül Özeti Olarak Yazdır / PDF', sub: 'Yan menü ve butonları gizleyip temiz baskı görünümü açar', tag: 'BASKI', action: 'printPage' }
    ];
  }

  function mountCommandPalette() {
    ensureStyles();
    var backdrop = document.createElement('div');
    backdrop.className = 'rwth-cmdk-backdrop';
    backdrop.id = 'rwthCmdkBackdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML =
      '<div class="rwth-cmdk-dialog" role="dialog" aria-modal="true" aria-label="RWTH Study Hub Hızlı Arama">' +
        '<div class="rwth-cmdk-head">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<input type="search" class="rwth-cmdk-input" id="rwthCmdkInput" placeholder="Ders, konu, teorem, reçete veya eylem ara... (ör. integral, laplace, yedek)" autocomplete="off" />' +
          '<span class="rwth-cmdk-kbd">ESC</span>' +
          '<button type="button" class="rwth-cmdk-close" id="rwthCmdkCloseBtn" aria-label="Aramayı kapat">×</button>' +
        '</div>' +
        '<div class="rwth-cmdk-list" id="rwthCmdkList" role="listbox"></div>' +
        '<div class="rwth-cmdk-foot">' +
          '<span>↑↓ seç · Enter aç · Esc kapat</span>' +
          '<span>RWTH Study Hub · %100 Çevrimdışı</span>' +
        '</div>' +
      '</div>';
    document.body.appendChild(backdrop);

    var inputEl = document.getElementById('rwthCmdkInput');
    var listEl = document.getElementById('rwthCmdkList');
    var catalog = buildCatalog();
    var filtered = catalog.slice();
    var selIdx = 0;

    function closePalette() {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }

    function runItem(item) {
      if (!item) return;
      closePalette();
      if (item.action === 'exportBackup') { exportFullBackup(); return; }
      if (item.action === 'importBackup') { promptImportFullBackup(); return; }
      if (item.action === 'printPage') { setTimeout(function () { window.print(); }, 80); return; }
      if (item.action === 'toggleTheme') {
        var btn = document.getElementById('hubThemeBtn') || document.getElementById('themeBtn') || document.getElementById('srsThemeBtn') || document.getElementById('btn-theme-toggle');
        if (btn) btn.click();
        return;
      }
      if (item.action === 'startFocus25') {
        var ctx = detectCurrentCourseContext();
        var cid = (ctx && ctx.courseId) || 'ET3';
        saveFocusState({
          courseId: cid,
          totalSec: 25 * 60,
          remainingSec: 25 * 60,
          running: true,
          completed: false,
          endAtMs: Date.now() + 25 * 60 * 1000
        });
        showToast('25 dk ' + (FOCUS_COURSES[cid] || cid) + ' odak sayacı başlatıldı!', 'ok');
        return;
      }
      if (item.href) {
        window.location.href = item.href;
      }
    }

    function renderList() {
      var q = inputEl.value || '';
      filtered = catalog.filter(function (it) {
        return matchesTrQuery(it.title + ' ' + it.sub + ' ' + it.tag, q);
      });
      if (selIdx >= filtered.length) selIdx = 0;
      if (!filtered.length) {
        listEl.innerHTML = '<div style="padding:18px;text-align:center;font-size:13px;color:var(--text-muted,#64748B)">Eşleşen ders, konu veya eylem bulunamadı.</div>';
        return;
      }
      listEl.innerHTML = filtered.slice(0, 14).map(function (it, idx) {
        return (
          '<button type="button" class="rwth-cmdk-item' + (idx === selIdx ? ' is-sel' : '') + '" data-cmdk-idx="' + idx + '">' +
            '<span class="rwth-cmdk-item-main">' +
              '<span class="rwth-cmdk-item-title">' + esc(it.title) + '</span>' +
              '<span class="rwth-cmdk-item-sub">' + esc(it.sub) + '</span>' +
            '</span>' +
            '<span class="rwth-cmdk-tag">' + esc(it.tag) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function openPalette() {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
      inputEl.value = '';
      selIdx = 0;
      renderList();
      setTimeout(function () { inputEl.focus(); }, 20);
    }

    inputEl.addEventListener('input', function () {
      selIdx = 0;
      renderList();
    });

    inputEl.addEventListener('keydown', function (ev) {
      var maxVis = Math.min(14, filtered.length);
      if (ev.key === 'ArrowDown') {
        ev.preventDefault();
        if (maxVis > 0) { selIdx = (selIdx + 1) % maxVis; renderList(); }
      } else if (ev.key === 'ArrowUp') {
        ev.preventDefault();
        if (maxVis > 0) { selIdx = (selIdx - 1 + maxVis) % maxVis; renderList(); }
      } else if (ev.key === 'Enter') {
        ev.preventDefault();
        runItem(filtered[selIdx]);
      } else if (ev.key === 'Escape') {
        ev.preventDefault();
        closePalette();
      }
    });

    listEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-cmdk-idx]');
      if (!btn) return;
      var i = parseInt(btn.getAttribute('data-cmdk-idx'), 10);
      runItem(filtered[i]);
    });

    backdrop.addEventListener('click', function (ev) {
      if (ev.target === backdrop) closePalette();
    });

    var closeBtn = document.getElementById('rwthCmdkCloseBtn');
    if (closeBtn) {
      closeBtn.addEventListener('click', closePalette);
    }

    document.addEventListener('keydown', function (ev) {
      if ((ev.ctrlKey || ev.metaKey) && String(ev.key || '').toLowerCase() === 'k') {
        ev.preventDefault();
        if (backdrop.classList.contains('is-open')) closePalette();
        else openPalette();
      }
    });

    // Inject subtle Ctrl+K button into topbar if space allows
    var themeAnchor =
      document.getElementById('hubThemeBtn') ||
      document.getElementById('themeBtn') ||
      document.getElementById('srsThemeBtn') ||
      document.getElementById('plannerTopThemeBtn') ||
      document.getElementById('btn-theme-toggle');
    if (themeAnchor && themeAnchor.parentNode && !document.getElementById('rwthCmdkTriggerBtn')) {
      var trig = document.createElement('button');
      trig.type = 'button';
      trig.id = 'rwthCmdkTriggerBtn';
      trig.className = 'rwth-cmdk-trigger';
      trig.setAttribute('aria-label', 'Tüm Hub içinde hızlı ara (Ctrl+K)');
      trig.setAttribute('title', 'Hızlı Arama & Tam Yedek (Ctrl+K)');
      trig.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
        '<span>Ara</span>' +
        '<span class="rwth-cmdk-kbd">Ctrl+K</span>';
      trig.addEventListener('click', openPalette);
      themeAnchor.parentNode.insertBefore(trig, themeAnchor);
    }

    window.RWTHHub.openCommandPalette = openPalette;
  }

  window.RWTHHub = {
    normTr: normTr,
    normTrAscii: normTrAscii,
    matchesTrQuery: matchesTrQuery,
    showToast: showToast,
    exportFullBackup: exportFullBackup,
    importFullBackup: promptImportFullBackup,
    addOrToggleSrsErrorLog: addOrToggleSrsErrorLog,
    planner: {
      SCHEMA_REVISION: PLANNER_SCHEMA_REV,
      DEFAULT_EXAMS_V3: DEFAULT_EXAMS_V3,
      DEFAULT_WEEKLY_BLOCKS_V3: DEFAULT_WEEKLY_BLOCKS_V3,
      buildFullSemesterDailyLogs: buildFullSemesterDailyLogs,
      createCompleteDefaultPlannerState: createCompleteDefaultPlannerState,
      readOrCreatePlannerState: readOrCreatePlannerState,
      migratePlannerStateIfNeeded: migratePlannerStateIfNeeded,
      logFocusMinutesToPlanner: logFocusMinutesToPlanner
    },
    focus: {
      KEY: FOCUS_KEY,
      get: getFocusState,
      set: saveFocusState,
      subscribe: function (fn) {
        if (typeof fn === 'function') focusListeners.push(fn);
      }
    }
  };

  function mountAutoHideTopbar() {
    var topbar = document.querySelector('.topbar');
    var layout = document.querySelector('.layout');
    if (!topbar || !layout) return;

    var root = document.documentElement;
    root.classList.add('rwth-autohide-bar');

    function syncHeaderHeight() {
      var h = Math.ceil(topbar.getBoundingClientRect().height || 60);
      if (h > 40) {
        root.style.setProperty('--header-h', h + 'px');
      }
    }
    syncHeaderHeight();
    if (typeof ResizeObserver === 'function') {
      try {
        new ResizeObserver(syncHeaderHeight).observe(topbar);
      } catch (e) {}
    }
    window.addEventListener('resize', syncHeaderHeight, { passive: true });

    var hoverCapable = window.matchMedia && window.matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)');
    var sensor = document.getElementById('rwthTopbarSensor');
    if (!sensor) {
      sensor = document.createElement('div');
      sensor.id = 'rwthTopbarSensor';
      sensor.className = 'rwth-topbar-sensor';
      sensor.setAttribute('aria-hidden', 'true');
      sensor.innerHTML = '<span class="rwth-topbar-pill"></span>';
      document.body.appendChild(sensor);
    }

    var openThreshold = 18;

    function getCloseThreshold() {
      var h = topbar.offsetHeight || 64;
      return Math.max(h + 12, 76);
    }

    function openBar() {
      if (!root.classList.contains('rwth-topbar-open')) {
        root.classList.add('rwth-topbar-open');
      }
    }

    function closeBar() {
      if (topbar.querySelector('.hub-jump-menu[open]')) return;
      if (root.classList.contains('rwth-topbar-open')) {
        root.classList.remove('rwth-topbar-open');
      }
    }

    sensor.addEventListener('mouseenter', function () {
      if (hoverCapable && !hoverCapable.matches) return;
      openBar();
    });

    document.addEventListener('mousemove', function (ev) {
      if (hoverCapable && !hoverCapable.matches) return;
      var y = ev.clientY;
      if (y >= 0 && y <= openThreshold) {
        openBar();
      } else if (root.classList.contains('rwth-topbar-open') && y > getCloseThreshold()) {
        closeBar();
      }
    }, { passive: true });

    topbar.addEventListener('mouseleave', function (ev) {
      if (hoverCapable && !hoverCapable.matches) return;
      var y = typeof ev.clientY === 'number' ? ev.clientY : 9999;
      if (y <= 0 || y > getCloseThreshold() - 10) {
        closeBar();
      }
    });

    document.addEventListener('mouseleave', closeBar);
    window.addEventListener('blur', closeBar);

    topbar.addEventListener('focusin', function (ev) {
      try {
        if (ev.target && ev.target.matches(':focus-visible')) openBar();
      } catch (e) {}
    });
    topbar.addEventListener('focusout', function (ev) {
      if (!ev.relatedTarget || !topbar.contains(ev.relatedTarget)) {
        closeBar();
      }
    });
  }

  function mountBackButtonAndMenus() {
    var TRAIL_KEY = 'rwth_nav_trail_v2';
    var TRAIL_PREFIX = '__RWTH_TRAIL__:';
    var isFileProto = window.location.protocol === 'file:';

    function cleanUrl(href) {
      try {
        var u = new URL(href || window.location.href);
        // Strip ?intro=1 when comparing pages so trail stays clean
        if (u.searchParams.get('intro') === '1') {
          u.searchParams.delete('intro');
        }
        return u.toString();
      } catch (e) {
        return String(href || window.location.href);
      }
    }

    function readTrailState() {
      var fallback = { stack: [], goingBack: false };
      try {
        if (!isFileProto) {
          var rawS = sessionStorage.getItem(TRAIL_KEY);
          if (rawS) {
            var parsedS = JSON.parse(rawS);
            if (parsedS && Array.isArray(parsedS.stack)) return parsedS;
          }
        }
      } catch (e) {}
      try {
        if (typeof window.name === 'string' && window.name.indexOf(TRAIL_PREFIX) === 0) {
          var parsedN = JSON.parse(window.name.slice(TRAIL_PREFIX.length));
          if (parsedN && Array.isArray(parsedN.stack)) return parsedN;
        }
      } catch (e) {}
      return fallback;
    }

    function writeTrailState(st) {
      var trimmed = {
        stack: (st.stack || []).slice(-40),
        goingBack: !!st.goingBack
      };
      var payload = JSON.stringify(trimmed);
      try {
        if (!isFileProto) sessionStorage.setItem(TRAIL_KEY, payload);
      } catch (e) {}
      try {
        window.name = TRAIL_PREFIX + payload;
      } catch (e) {}
    }

    // Record current page into cross-page trail
    var currentUrl = cleanUrl(window.location.href);
    var trail = readTrailState();
    if (trail.goingBack) {
      trail.goingBack = false;
      if (trail.stack.length === 0 || trail.stack[trail.stack.length - 1] !== currentUrl) {
        trail.stack.push(currentUrl);
      }
    } else {
      if (trail.stack[trail.stack.length - 1] !== currentUrl) {
        trail.stack.push(currentUrl);
      }
    }
    writeTrailState(trail);

    // Track in-page steps (course sections, SRS tabs, Planner tabs/days, Strategies course tabs, Hub deck tabs)
    var inPageStack = [];
    var restoringStep = false;

    function pushStep(step) {
      if (restoringStep || !step || !step.kind || !step.val) return;
      var last = inPageStack[inPageStack.length - 1];
      if (last && last.kind === step.kind && last.val === step.val) return;
      inPageStack.push(step);
      if (inPageStack.length > 60) inPageStack.shift();
    }

    function detectInitialStep() {
      var activeSec = document.querySelector('.nav-item.active[data-sec]');
      if (activeSec) return { kind: 'sec', val: activeSec.getAttribute('data-sec') };
      var activeSrs = document.querySelector('.srs-tab.is-active[data-view]');
      if (activeSrs) return { kind: 'srsView', val: activeSrs.getAttribute('data-view') };
      var activePlannerTab = document.querySelector('.tab-btn.active[data-tab]');
      if (activePlannerTab) return { kind: 'plannerTab', val: activePlannerTab.getAttribute('data-tab') };
      var activeStrat = document.querySelector('.course-tab.is-active[data-course]');
      if (activeStrat) return { kind: 'stratCourse', val: activeStrat.getAttribute('data-course') };
      var activeDeck = document.querySelector('.deck-tab.is-active[data-deck-tab]');
      if (activeDeck) return { kind: 'deckTab', val: activeDeck.getAttribute('data-deck-tab') };
      return null;
    }

    setTimeout(function () {
      var initStep = detectInitialStep();
      if (initStep && inPageStack.length === 0) pushStep(initStep);
    }, 120);

    document.addEventListener('click', function (ev) {
      if (restoringStep || !ev.target || !ev.target.closest) return;
      var el;
      if ((el = ev.target.closest('.nav-item[data-sec]'))) {
        pushStep({ kind: 'sec', val: el.getAttribute('data-sec') });
      } else if ((el = ev.target.closest('.srs-tab[data-view]'))) {
        pushStep({ kind: 'srsView', val: el.getAttribute('data-view') });
      } else if ((el = ev.target.closest('[data-jump-view]'))) {
        pushStep({ kind: 'srsView', val: el.getAttribute('data-jump-view') });
      } else if ((el = ev.target.closest('.tab-btn[data-tab]'))) {
        pushStep({ kind: 'plannerTab', val: el.getAttribute('data-tab') });
      } else if ((el = ev.target.closest('.day-pill-card[data-day]'))) {
        pushStep({ kind: 'plannerDay', val: el.getAttribute('data-day') });
      } else if ((el = ev.target.closest('.course-tab[data-course]'))) {
        pushStep({ kind: 'stratCourse', val: el.getAttribute('data-course') });
      } else if ((el = ev.target.closest('.deck-tab[data-deck-tab]'))) {
        pushStep({ kind: 'deckTab', val: el.getAttribute('data-deck-tab') });
      }
    }, true);

    function activateStep(step) {
      if (!step) return false;
      var sel = null;
      if (step.kind === 'sec') sel = '.nav-item[data-sec="' + step.val + '"]';
      else if (step.kind === 'srsView') sel = '.srs-tab[data-view="' + step.val + '"]';
      else if (step.kind === 'plannerTab') sel = '.tab-btn[data-tab="' + step.val + '"]';
      else if (step.kind === 'plannerDay') sel = '.day-pill-card[data-day="' + step.val + '"]';
      else if (step.kind === 'stratCourse') sel = '.course-tab[data-course="' + step.val + '"]';
      else if (step.kind === 'deckTab') sel = '.deck-tab[data-deck-tab="' + step.val + '"]';
      if (!sel) return false;
      var target = document.querySelector(sel);
      if (!target) return false;
      restoringStep = true;
      try {
        target.click();
      } finally {
        setTimeout(function () { restoringStep = false; }, 50);
      }
      return true;
    }

    function goBack() {
      // 1. Step back inside the current page first (previous module / tab / day)
      if (inPageStack.length > 1) {
        inPageStack.pop();
        var prevStep = inPageStack[inPageStack.length - 1];
        if (activateStep(prevStep)) return;
      }

      // 2. Step back to the exact previous page in our cross-page session trail
      var st = readTrailState();
      if (st.stack.length > 0 && st.stack[st.stack.length - 1] === currentUrl) {
        st.stack.pop();
      }
      if (st.stack.length > 0) {
        var prevUrl = st.stack[st.stack.length - 1];
        st.goingBack = true;
        writeTrailState(st);
        window.location.href = prevUrl;
        return;
      }

      // 3. If at the very start on the main Hub, return to the Welcome Screen
      var replayBtn = document.getElementById('replayIntroBtn');
      if (replayBtn) {
        replayBtn.click();
        return;
      }

      // 4. Fallback if opened directly in a fresh tab
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.href = ROOT_BASE + 'index.html';
      }
    }

    window.RWTHHub.goBack = goBack;

    // 1. Insert or bind the Back button left of the R logo on ALL 11 pages
    var existingBack = document.getElementById('rwthBackBtn');
    if (existingBack) {
      existingBack.addEventListener('click', goBack);
    } else {
      var logoLink = document.querySelector('.brand-logo-link');
      if (logoLink && logoLink.parentNode) {
        var backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.id = 'rwthBackBtn';
        backBtn.className = 'rwth-back-btn';
        backBtn.setAttribute('aria-label', 'Önceki adıma dön');
        backBtn.setAttribute('title', 'Önceki adıma dön');
        backBtn.innerHTML =
          '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">' +
            '<line x1="19" y1="12" x2="5" y2="12"></line>' +
            '<polyline points="12 19 5 12 12 5"></polyline>' +
          '</svg>';
        backBtn.addEventListener('click', goBack);
        logoLink.parentNode.insertBefore(backBtn, logoLink);
      }
    }

    // Wire Planner's sleek icon-only topbar theme toggle to its internal theme toggle
    var plannerTopTheme = document.getElementById('plannerTopThemeBtn');
    var plannerMenuTheme = document.getElementById('btn-theme-toggle');
    if (plannerTopTheme && plannerMenuTheme) {
      plannerTopTheme.addEventListener('click', function () {
        plannerMenuTheme.click();
      });
    }

    // 2. Inject calm center links + compact mobile menu into course portal topbars
    var topbarEl = document.querySelector('header.topbar:not(.rwth-nav)');
    var topbarRight = topbarEl ? topbarEl.querySelector('.topbar-right') : null;
    if (topbarEl && topbarRight) {
      if (!topbarEl.querySelector('.rwth-course-nav')) {
        var cnav = document.createElement('nav');
        cnav.className = 'rwth-course-nav';
        cnav.setAttribute('aria-label', 'Ana Bölümler');
        cnav.innerHTML =
          '<a href="' + ROOT_BASE + 'index.html" aria-current="page">Dersler</a>' +
          '<a href="' + ROOT_BASE + 'srs/index.html">Tekrar</a>' +
          '<a href="' + ROOT_BASE + 'planner/index.html">Planlayıcı</a>' +
          '<a href="' + ROOT_BASE + 'strategies/index.html">Reçeteler</a>';
        topbarEl.insertBefore(cnav, topbarRight);
      }

      if (!topbarRight.querySelector('.hub-jump-menu')) {
        var jump = document.createElement('details');
        jump.className = 'hub-jump-menu';
        jump.innerHTML =
          '<summary class="rwth-back-btn" aria-label="Tüm Portallar" title="Portallar">' +
            '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>' +
          '</summary>' +
          '<div class="hub-jump-panel" role="menu">' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'index.html" role="menuitem"><span>Ders Portalları</span><small>Ana Sayfa</small></a>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'srs/index.html" role="menuitem"><span>Akıllı Tekrar</span><small>SRS</small></a>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'planner/index.html" role="menuitem"><span>Planlayıcı v3</span><small>Takvim</small></a>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'strategies/index.html" role="menuitem"><span>Soru Reçeteleri</span><small>49 Kalıp</small></a>' +
            '<div class="hub-jump-sep" role="separator"></div>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'et3/index.html" role="menuitem"><span>ET3</span><small>Signale</small></a>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'homa3/index.html" role="menuitem"><span>HÖMA 3</span><small>Math</small></a>' +
            '<a class="hub-jump-item" href="' + ROOT_BASE + 'get1/index.html" role="menuitem"><span>GET1</span><small>LSK</small></a>' +
          '</div>';
        topbarRight.appendChild(jump);
      }
    }

    // 3. Smart viewport alignment & outside-click close for Portallar & Mobile dropdowns
    function alignJumpPanel(menu) {
      var panel = menu.querySelector('.hub-jump-panel, .planner-jump-panel, .rwth-mobile-sheet, .rule-pills');
      if (!panel) return;
      panel.classList.remove('is-align-left');
      panel.style.left = '';
      panel.style.right = '';
      var rect = panel.getBoundingClientRect();
      var vw = window.innerWidth;
      if (rect.left < 8) {
        panel.classList.add('is-align-left');
        panel.style.left = '0';
        panel.style.right = 'auto';
        rect = panel.getBoundingClientRect();
        if (rect.right > vw - 8) {
          var shift = Math.round(rect.right - (vw - 8));
          panel.style.left = Math.max(-rect.left + 8, -shift) + 'px';
        }
      } else if (rect.right > vw - 8) {
        panel.style.right = '0';
        panel.style.left = 'auto';
        rect = panel.getBoundingClientRect();
        if (rect.left < 8) {
          var shiftR = Math.round(8 - rect.left);
          panel.style.right = (-shiftR) + 'px';
        }
      }
    }

    document.querySelectorAll('.hub-jump-menu, .rwth-mobile-menu, .header-rules-details').forEach(function (menu) {
      menu.addEventListener('toggle', function () {
        if (menu.open) alignJumpPanel(menu);
      });
    });

    window.addEventListener('resize', function () {
      document.querySelectorAll('.hub-jump-menu[open], .rwth-mobile-menu[open], .header-rules-details[open]').forEach(alignJumpPanel);
    }, { passive: true });

    document.addEventListener('click', function (ev) {
      document.querySelectorAll('.hub-jump-menu[open], .rwth-mobile-menu[open], .header-rules-details[open]').forEach(function (menu) {
        if (!menu.contains(ev.target)) menu.removeAttribute('open');
      });
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        document.querySelectorAll('.hub-jump-menu[open], .rwth-mobile-menu[open], .header-rules-details[open]').forEach(function (menu) {
          menu.removeAttribute('open');
        });
      }
    });
  }

  function mountAwwwardsMotion() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Subtle enter settle (skip when cosmic intro overlay is active on Hub)
    if (!reduced) {
      var intro = document.getElementById('cosmicIntro');
      var introVisible = intro && !document.documentElement.classList.contains('intro-skipped');
      if (!introVisible) {
        document.documentElement.classList.add('rwth-page-entering');
        setTimeout(function () {
          document.documentElement.classList.remove('rwth-page-entering');
        }, 280);
      }

      // Smooth cross-page settle on internal portal navigation
      document.addEventListener('click', function (ev) {
        if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
        var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
        if (!a) return;
        if (a.closest && a.closest('#cosmicIntro')) return;
        if (a.target && a.target !== '_self') return;
        if (a.hasAttribute('download')) return;
        var href = a.getAttribute('href') || '';
        if (!href || href.charAt(0) === '#' || /^(https?:|mailto:|tel:|javascript:)/i.test(href)) return;
        if (href.indexOf('intro=1') !== -1) return;
        ev.preventDefault();
        document.documentElement.classList.add('rwth-page-leaving');
        setTimeout(function () {
          window.location.href = a.href;
        }, 125);
      });

      // Restore opacity on bfcache restore
      window.addEventListener('pageshow', function () {
        document.documentElement.classList.remove('rwth-page-leaving');
      });
    }

    // 2. Calibrated sliding active-tab indicator across SRS, Planner & Strategies
    function attachSlidingInk(containerSelector, itemSelector, activeSelector) {
      var box = document.querySelector(containerSelector);
      if (!box) return;
      box.classList.add('rwth-sliding-tabs');
      var ink = box.querySelector('.rwth-tab-ink');
      if (!ink) {
        ink = document.createElement('span');
        ink.className = 'rwth-tab-ink';
        ink.setAttribute('aria-hidden', 'true');
        box.appendChild(ink);
      }

      function syncInk() {
        var active = box.querySelector(activeSelector);
        if (!active) {
          box.classList.remove('has-ink');
          ink.style.opacity = '0';
          return;
        }
        var br = box.getBoundingClientRect();
        var ar = active.getBoundingClientRect();
        if (ar.width <= 0) {
          box.classList.remove('has-ink');
          ink.style.opacity = '0';
          return;
        }
        var x = Math.round(ar.left - br.left + box.scrollLeft);
        var w = Math.round(ar.width);
        // Gracefully fall back to per-tab underline if wrapped onto multiple lines
        var bottomDist = Math.abs(br.bottom - ar.bottom);
        if (bottomDist > 12) {
          box.classList.remove('has-ink');
          ink.style.opacity = '0';
          return;
        }
        box.classList.add('has-ink');
        ink.style.opacity = '1';
        ink.style.width = w + 'px';
        ink.style.transform = 'translateX(' + x + 'px)';
      }

      syncInk();
      setTimeout(syncInk, 120);
      box.addEventListener('click', function () {
        requestAnimationFrame(function () { setTimeout(syncInk, 20); });
      });
      if (typeof MutationObserver !== 'undefined') {
        var mo = new MutationObserver(function () {
          requestAnimationFrame(syncInk);
        });
        mo.observe(box, { subtree: true, attributes: true, attributeFilter: ['class'] });
      }
      window.addEventListener('resize', syncInk, { passive: true });
    }

    attachSlidingInk('#srsViewTabs', '.srs-tab', '.srs-tab.is-active');
    attachSlidingInk('#main-tabs', '.tab-btn', '.tab-btn.active');

    // 3. Calibrated 2px top reading-progress hairline on Course Portals
    if (document.querySelector('.layout') && document.querySelector('.main')) {
      var bar = document.getElementById('rwthReadProgress');
      if (!bar) {
        bar = document.createElement('div');
        bar.id = 'rwthReadProgress';
        bar.className = 'rwth-read-progress';
        bar.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bar);
      }
      var rafPending = false;
      function updateProgress() {
        rafPending = false;
        var docEl = document.documentElement;
        var scrollTop = window.scrollY || docEl.scrollTop || 0;
        var maxScroll = Math.max(1, docEl.scrollHeight - window.innerHeight);
        var ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
        bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        bar.style.opacity = scrollTop > 24 ? '1' : '0';
      }
      window.addEventListener('scroll', function () {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateProgress);
        }
      }, { passive: true });
      updateProgress();
    }
    // 4. Machined-instrument pointer sheen on key cards (desktop fine pointer only)
    var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (finePointer && !reduced) {
      var sheenTargets = document.querySelectorAll('[data-sheen], .command-deck, .signal-bench, .srs-kpi-row, .grid-kpi, .strat-intro');
      sheenTargets.forEach(function (el) {
        el.classList.add('rwth-sheen-surface');
        el.addEventListener('pointermove', function (ev) {
          var r = el.getBoundingClientRect();
          el.style.setProperty('--mx', Math.round(ev.clientX - r.left) + 'px');
          el.style.setProperty('--my', Math.round(ev.clientY - r.top) + 'px');
        }, { passive: true });
      });
    }

    // 5. Editorial viewport scroll choreography (never hides anything already in view)
    if (!reduced && typeof IntersectionObserver === 'function') {
      var introNode = document.getElementById('cosmicIntro');
      var introBlocking = introNode && !document.documentElement.classList.contains('intro-skipped');
      if (!introBlocking) {
        var revealNodes = Array.prototype.slice.call(
          document.querySelectorAll('.course-band, .exam-radar-band, .srs-section, .recipes-section, .hub-footer')
        );
        var vh = window.innerHeight || 900;
        var pending = [];
        revealNodes.forEach(function (node) {
          var rect = node.getBoundingClientRect();
          if (rect.top > vh * 0.94) {
            node.classList.add('rwth-reveal-pending');
            pending.push(node);
          }
        });
        if (pending.length) {
          var revealIo = new IntersectionObserver(function (entries, obs) {
            entries.forEach(function (entry) {
              if (!entry.isIntersecting) return;
              entry.target.classList.remove('rwth-reveal-pending');
              entry.target.classList.add('rwth-reveal-in');
              obs.unobserve(entry.target);
            });
          }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
          pending.forEach(function (node) { revealIo.observe(node); });
        }
      }
    }
  }

  function wrapBareTables() {
    var tables = document.querySelectorAll('.main table');
    tables.forEach(function (tbl) {
      if (tbl.closest('.table-wrap, .m-mat')) return;
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      tbl.parentNode.insertBefore(wrap, tbl);
      wrap.appendChild(tbl);
    });
    document.querySelectorAll('.main .gauss-matrix').forEach(function (gm) {
      if (gm.closest('.table-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'table-wrap';
      gm.parentNode.insertBefore(wrap, gm);
      wrap.appendChild(gm);
    });
  }

  function mountMobileErgonomics() {
    // 1. Mobile sidebar drawer dim backdrop + scroll lock + Escape close
    var sidebar = document.getElementById('sidebar');
    if (sidebar && !document.getElementById('rwthSidebarBackdrop')) {
      var backdrop = document.createElement('div');
      backdrop.id = 'rwthSidebarBackdrop';
      backdrop.className = 'rwth-sidebar-backdrop';
      backdrop.setAttribute('aria-hidden', 'true');
      document.body.appendChild(backdrop);

      function syncBackdrop() {
        var isOpen = sidebar.classList.contains('open') && window.innerWidth <= 960;
        backdrop.classList.toggle('is-open', isOpen);
        document.body.classList.toggle('rwth-drawer-open', isOpen);
      }

      backdrop.addEventListener('click', function () {
        sidebar.classList.remove('open');
        syncBackdrop();
      });

      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && sidebar.classList.contains('open')) {
          sidebar.classList.remove('open');
          syncBackdrop();
        }
      });

      window.addEventListener('resize', syncBackdrop, { passive: true });
      if (typeof MutationObserver === 'function') {
        new MutationObserver(syncBackdrop).observe(sidebar, { attributes: true, attributeFilter: ['class'] });
      }
      syncBackdrop();
    }

    // 2. Auto-dismiss fixed .de-popover tooltip on scroll so it never floats detached on mobile
    var lastScrollY = window.scrollY || 0;
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      if (Math.abs(y - lastScrollY) > 14) {
        var pop = document.getElementById('dePopover');
        if (pop && pop.style.display !== 'none') {
          pop.style.display = 'none';
          document.querySelectorAll('.de-term.active').forEach(function (el) { el.classList.remove('active'); });
        }
      }
      lastScrollY = y;
    }, { passive: true });
  }

  function boot() {
    mountCommandPalette();
    mountFloatingFocusPill();
    mountAutoHideTopbar();
    mountBackButtonAndMenus();
    mountAwwwardsMotion();
    mountMobileErgonomics();
    wrapBareTables();
    // Course portals mount sections in DOMContentLoaded; run slightly after to ensure .aufgabe-card & tables exist
    setTimeout(function () {
      injectSrsErrorLogButtons();
      wrapBareTables();
    }, 80);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
