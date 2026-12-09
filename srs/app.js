/* ============================================================================
   RWTH STUDY HUB — SMART SRS & DYNAMIC WEIGHTING CONTROLLER (srs/app.js)
   Zero-dependency offline controller • Live sync with Planlayıcı v3
   ============================================================================ */
(function () {
  'use strict';

  var E = window.SmartSRSEngine;
  var D = window.SMART_SRS_DATA;
  if (!E || !D) return;

  var SRS_STORAGE_KEY = 'rwth_smart_srs_v1';
  var PLANNER_STORAGE_KEY = 'sinav_lsk_plan_v3';
  var THEME_KEY = 'rwth_hub_theme_v1';

  var ICON_SUN = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>';
  var ICON_MOON = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  var ICON_EXT = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

  var COURSE_CATALOG = {};
  D.DEFAULT_COURSES.forEach(function (c) { COURSE_CATALOG[c.id] = c; });

  var state = null;
  var ui = {
    activeView: 'cockpit', // 'cockpit' | 'plannerSync' | 'science'
    selectedCourse: 'MMET',
    queueMode: 'DUE', // 'DUE' | 'ERROR' | 'ALL'
    queueCourseFilter: 'ALL',
    simOffsetDays: 0,
    lastUndoSnapshot: null
  };

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeGet(k) {
    try { return localStorage.getItem(k); } catch (e) { return null; }
  }

  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }

  function fmtTRDate(isoStr) {
    var dt = E.parseISODate(isoStr);
    if (!dt) return isoStr || '—';
    return dt.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function fmtShortDate(isoStr) {
    var dt = E.parseISODate(isoStr);
    if (!dt) return isoStr || '—';
    return dt.toLocaleDateString('tr-TR', { day: '2-digit', month: 'short' });
  }

  function fmtNum(val, dec) {
    var d = dec === undefined ? 1 : dec;
    return (Number(val) || 0).toFixed(d).replace('.', ',');
  }

  function renderMath(str) {
    if (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function') {
      return window.RWTHMath.convertHtml(str);
    }
    return str;
  }

  function getRealTodayISO() {
    return E.toISODate(new Date());
  }

  function getEffectiveTodayISO() {
    return E.addDays(getRealTodayISO(), ui.simOffsetDays || 0);
  }

  function readPlannerSnapshot() {
    try {
      var raw = safeGet(PLANNER_STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.exams)) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function getPlannerInfo() {
    var snap = readPlannerSnapshot();
    if (typeof E.inspectPlannerConstraints === 'function') {
      return E.inspectPlannerConstraints(snap);
    }
    return {
      isLive: false,
      savedAt: null,
      restDay: 'Pazar',
      preservedBlocks: [],
      preservedByDay: {},
      dayNormalCapacity: { Pazartesi: 2, Salı: 2, Çarşamba: 2, Perşembe: 2, Cuma: 2, Cumartesi: 2, Pazar: 0 },
      totalCapacitySlots: 12,
      byCourseHours: { MMET: 4, INFO1: 4, ET1: 6, HOMA3: 6, ET3: 4 },
      totalNonPrakHours: 24,
      klausurDates: {},
      lskByCourse: { MMET: [], INFO1: [], ET1: [], HOMA3: [], ET3: [] }
    };
  }

  function syncFromPlannerSnapshot(opts) {
    var options = opts || {};
    var planner = readPlannerSnapshot();
    if (!planner || !state) return { synced: false, updatedDates: 0, updatedHours: false, hasPlanner: false };

    var info = E.inspectPlannerConstraints(planner);
    var plannerTime = Date.parse(info.savedAt || 0) || 0;
    var lastSyncTime = Date.parse(state.lastPlannerSyncAt || 0) || 0;

    if (!options.force && plannerTime > 0 && plannerTime <= lastSyncTime) {
      return { synced: false, updatedDates: 0, updatedHours: false, hasPlanner: true };
    }

    var updatedDates = 0;
    var updatedHours = false;
    var lskChanged = false;

    state.courses.forEach(function (c) {
      if (info.klausurDates[c.id] && info.klausurDates[c.id] !== c.examDate) {
        c.examDate = info.klausurDates[c.id];
        updatedDates++;
      }
      if (info.lskByCourse[c.id] && info.lskByCourse[c.id].length) {
        var prevJson = JSON.stringify(c.lskDates || []);
        var nextJson = JSON.stringify(info.lskByCourse[c.id]);
        if (prevJson !== nextJson) {
          c.lskDates = info.lskByCourse[c.id];
          lskChanged = true;
        }
      }
    });

    if (info.isLive && info.totalNonPrakHours >= 6 && info.totalNonPrakHours !== state.weeklyHours) {
      state.weeklyHours = Math.round(info.totalNonPrakHours * 2) / 2;
      updatedHours = true;
    }

    state.lastPlannerSyncAt = info.savedAt || new Date().toISOString();
    var changed = updatedDates > 0 || updatedHours || lskChanged;
    if (changed || options.force) {
      saveState();
    }
    return { synced: changed, updatedDates: updatedDates, updatedHours: updatedHours, hasPlanner: true };
  }

  function pushExamDateToPlanner(courseId, isoDate) {
    var planner = readPlannerSnapshot();
    if (!planner || !Array.isArray(planner.exams)) return false;

    var touched = false;
    planner.exams.forEach(function (ex) {
      var cid = E.normalizeCourseCodeFromPlanner(ex.ders);
      var isLsk = String(ex.tur || '').toLowerCase().indexOf('lsk') !== -1 ||
        String(ex.ders || '').toLowerCase().indexOf('lsk') !== -1;
      if (cid === courseId && !isLsk && ex.tarih !== isoDate) {
        ex.tarih = isoDate;
        touched = true;
      }
    });

    if (touched) {
      var nowIso = new Date().toISOString();
      planner.meta = Object.assign({}, planner.meta, {
        version: 3,
        schemaRevision: Math.max(6, Number(planner.meta && planner.meta.schemaRevision) || 6),
        savedAt: nowIso
      });
      safeSet(PLANNER_STORAGE_KEY, JSON.stringify(planner));
      state.lastPlannerSyncAt = nowIso;
    }
    return touched;
  }

  /* --------------------------------------------------------------------------
     STATE CREATION, LOAD & PERSISTENCE
     -------------------------------------------------------------------------- */
  function buildDefaultState() {
    var todayISO = getRealTodayISO();
    var info = getPlannerInfo();

    var courses = D.DEFAULT_COURSES.map(function (c) {
      var copy = Object.assign({}, c, {
        baseIntervals: c.baseIntervals.slice(),
        lskDates: (info.lskByCourse[c.id] && info.lskByCourse[c.id].length)
          ? info.lskByCourse[c.id]
          : (c.lskDates || []).slice()
      });
      if (info.klausurDates[c.id]) {
        copy.examDate = info.klausurDates[c.id];
      }
      return copy;
    });

    var topics = D.createDefaultTopics(todayISO);

    courses.forEach(function (c) {
      if (c.autoMastery !== false) {
        c.masteryScore = E.computeCourseAutoMastery(c.id, topics, todayISO);
      }
    });

    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      lastPlannerSyncAt: info.savedAt || null,
      weeklyHours: info.totalNonPrakHours || 24,
      alpha: 10,
      courses: courses,
      topics: topics,
      reviewHistory: []
    };
  }

  function hydrateState(raw) {
    var def = buildDefaultState();
    if (!raw || typeof raw !== 'object') return def;

    var courseById = {};
    (Array.isArray(raw.courses) ? raw.courses : []).forEach(function (c) {
      if (c && c.id) courseById[c.id] = c;
    });

    var mergedCourses = def.courses.map(function (dc) {
      var saved = courseById[dc.id];
      if (!saved) return dc;
      return Object.assign({}, dc, {
        examDate: saved.examDate || dc.examDate,
        difficultyMultiplier: typeof saved.difficultyMultiplier === 'number' ? saved.difficultyMultiplier : dc.difficultyMultiplier,
        masteryScore: typeof saved.masteryScore === 'number' ? saved.masteryScore : dc.masteryScore,
        autoMastery: saved.autoMastery !== undefined ? !!saved.autoMastery : true,
        baseIntervals: Array.isArray(saved.baseIntervals) && saved.baseIntervals.length ? saved.baseIntervals : dc.baseIntervals
      });
    });

    var mergedTopics = Array.isArray(raw.topics) ? raw.topics.filter(function (t) {
      return t && t.id && t.courseId && COURSE_CATALOG[t.courseId];
    }) : def.topics;

    return {
      version: 1,
      updatedAt: raw.updatedAt || new Date().toISOString(),
      lastPlannerSyncAt: raw.lastPlannerSyncAt || null,
      weeklyHours: typeof raw.weeklyHours === 'number' && raw.weeklyHours >= 6 ? raw.weeklyHours : def.weeklyHours,
      alpha: typeof raw.alpha === 'number' && raw.alpha > 0 ? raw.alpha : 10,
      courses: mergedCourses,
      topics: mergedTopics,
      reviewHistory: Array.isArray(raw.reviewHistory) ? raw.reviewHistory.slice(-120) : []
    };
  }

  function loadState() {
    try {
      var raw = safeGet(SRS_STORAGE_KEY);
      if (raw) {
        state = hydrateState(JSON.parse(raw));
        syncFromPlannerSnapshot({ force: false });
        return;
      }
    } catch (e) {}
    state = buildDefaultState();
    saveState();
  }

  function saveState() {
    if (!state) return;
    state.updatedAt = new Date().toISOString();
    safeSet(SRS_STORAGE_KEY, JSON.stringify(state));
  }

  function syncCourseAutoMasteries(effectiveToday) {
    var changed = false;
    state.courses.forEach(function (c) {
      if (c.autoMastery !== false) {
        var nextM = E.computeCourseAutoMastery(c.id, state.topics, effectiveToday);
        if (nextM !== c.masteryScore) {
          c.masteryScore = nextM;
          changed = true;
        }
      }
    });
    return changed;
  }

  function getComputedBundle() {
    var effectiveToday = getEffectiveTodayISO();
    var plannerInfo = getPlannerInfo();
    var masteryChanged = syncCourseAutoMasteries(effectiveToday);
    var weights = E.calculateDynamicWeights(state.courses, effectiveToday, {
      alpha: state.alpha,
      weeklyHours: state.weeklyHours,
      maxSlots: plannerInfo.totalCapacitySlots
    });
    var allocation = E.generateWeeklyAllocation(weights, COURSE_CATALOG, {
      restDay: plannerInfo.restDay,
      dayNormalCapacity: plannerInfo.dayNormalCapacity,
      preservedByDay: plannerInfo.preservedByDay
    });

    // Mirror currentWeightPercent onto CourseConfig objects & persist live values when not simulating future date
    var wByCourse = {};
    var weightChanged = false;
    weights.courses.forEach(function (w) { wByCourse[w.courseId] = w; });
    state.courses.forEach(function (c) {
      var nextPct = wByCourse[c.id] ? wByCourse[c.id].weightPercent : 0;
      if (c.currentWeightPercent !== nextPct) {
        c.currentWeightPercent = nextPct;
        weightChanged = true;
      }
    });
    if ((ui.simOffsetDays || 0) === 0 && (masteryChanged || weightChanged)) {
      saveState();
    }

    var dueAll = E.buildInterleavedQueue(state.topics, weights, effectiveToday, { mode: 'DUE', courseId: 'ALL' });
    var queue = E.buildInterleavedQueue(state.topics, weights, effectiveToday, {
      mode: ui.queueMode,
      courseId: ui.queueCourseFilter
    });
    var errorCount = state.topics.filter(function (t) { return !!t.isErrorLogItem; }).length;
    var reviewedTodayCount = state.reviewHistory.filter(function (h) { return h.date === effectiveToday; }).length;

    return {
      effectiveToday: effectiveToday,
      plannerInfo: plannerInfo,
      weights: weights,
      allocation: allocation,
      wByCourse: wByCourse,
      dueAll: dueAll,
      queue: queue,
      errorCount: errorCount,
      reviewedTodayCount: reviewedTodayCount
    };
  }

  /* --------------------------------------------------------------------------
     THEME, MODAL & TOASTS
     -------------------------------------------------------------------------- */
  function initTheme() {
    var btn = document.getElementById('srsThemeBtn');
    var isDarkInit = document.documentElement.classList.contains('dark') || safeGet(THEME_KEY) === 'dark';
    document.documentElement.classList.toggle('dark', isDarkInit);
    document.body.classList.toggle('dark', isDarkInit);

    function syncBtn() {
      if (!btn) return;
      var dark = document.documentElement.classList.contains('dark');
      btn.innerHTML = dark ? (ICON_SUN + '<span>Gündüz</span>') : (ICON_MOON + '<span>Gece</span>');
      btn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }

    syncBtn();
    if (btn) {
      btn.addEventListener('click', function () {
        var nextDark = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', nextDark);
        document.body.classList.toggle('dark', nextDark);
        safeSet(THEME_KEY, nextDark ? 'dark' : 'light');
        syncBtn();
      });
    }

    window.addEventListener('storage', function (ev) {
      if (!ev) return;
      if (ev.key === THEME_KEY) {
        var nextDark = ev.newValue === 'dark';
        document.documentElement.classList.toggle('dark', nextDark);
        document.body.classList.toggle('dark', nextDark);
        syncBtn();
      } else if (ev.key === PLANNER_STORAGE_KEY) {
        var res = syncFromPlannerSnapshot({ force: false });
        render();
        if (res.synced) {
          showToast('Planlayıcı v3 değişikliği otomatik senkronlandı.');
        }
      } else if (ev.key === SRS_STORAGE_KEY && ev.newValue) {
        try {
          state = hydrateState(JSON.parse(ev.newValue));
          render();
        } catch (e) {}
      }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        syncFromPlannerSnapshot({ force: false });
        render();
      }
    });
  }

  function showToast(message, opts) {
    var options = opts || {};
    var stack = document.getElementById('srsToastStack');
    if (!stack) return;

    var el = document.createElement('div');
    el.className = 'srs-toast' + (options.tone ? (' is-' + options.tone) : '');
    var undoHtml = options.onUndo ? '<button type="button" class="toast-undo-btn">Geri Al</button>' : '';
    el.innerHTML = '<span>' + esc(message) + '</span>' + undoHtml;
    stack.appendChild(el);

    if (options.onUndo) {
      var uBtn = el.querySelector('.toast-undo-btn');
      if (uBtn) {
        uBtn.addEventListener('click', function () {
          options.onUndo();
          if (el.parentNode) el.parentNode.removeChild(el);
        });
      }
    }

    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, options.duration || 4600);
  }

  function openModal(title, bodyHtml, buttons) {
    var backdrop = document.getElementById('srsModal');
    var titleEl = document.getElementById('srsModalTitle');
    var bodyEl = document.getElementById('srsModalBody');
    var footEl = document.getElementById('srsModalFoot');
    if (!backdrop || !titleEl || !bodyEl || !footEl) return;

    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    footEl.innerHTML = '';

    (buttons || []).forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'srs-btn' + (b.variant ? (' ' + b.variant) : '');
      btn.textContent = b.label;
      btn.addEventListener('click', function () {
        if (typeof b.onClick === 'function') b.onClick();
        if (!b.keepOpen) closeModal();
      });
      footEl.appendChild(btn);
    });

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    var backdrop = document.getElementById('srsModal');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  /* --------------------------------------------------------------------------
     SVG VISUALIZATIONS (100% OFFLINE: DONUT CHART + FORGETTING CURVE)
     -------------------------------------------------------------------------- */
  function buildDonutSvgHtml(weights) {
    var r = 64;
    var cx = 86;
    var cy = 86;
    var circ = 2 * Math.PI * r;
    var offset = 0;

    var circles = weights.courses.map(function (w) {
      if (w.weightPercent <= 0) return '';
      var meta = COURSE_CATALOG[w.courseId];
      var len = (w.weightPercent / 100) * circ;
      var seg =
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none"' +
        ' stroke="' + esc(meta.color) + '" stroke-width="22"' +
        ' stroke-dasharray="' + len.toFixed(2) + ' ' + circ.toFixed(2) + '"' +
        ' stroke-dashoffset="' + (-offset).toFixed(2) + '"' +
        ' transform="rotate(-90 ' + cx + ' ' + cy + ')"' +
        ' data-select-course="' + w.courseId + '" style="cursor:pointer"></circle>';
      offset += len;
      return seg;
    }).join('');

    return (
      '<svg class="donut-svg" viewBox="0 0 172 172" role="img" aria-label="Haftalık dinamik ders dağılımı">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="var(--border)" stroke-width="22"></circle>' +
        circles +
        '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" fill="var(--text)" font-size="22" font-weight="800" font-family="var(--font-mono)">' +
          esc(String(weights.weeklyHours)) + 's' +
        '</text>' +
        '<text x="' + cx + '" y="' + (cy + 15) + '" text-anchor="middle" fill="var(--text-muted)" font-size="10.5" font-weight="600">' +
          'haftalık hedef' +
        '</text>' +
      '</svg>'
    );
  }

  function buildForgettingCurveSvgHtml(courseCfg, courseWeight) {
    var meta = COURSE_CATALOG[courseCfg.id];
    var W = 540;
    var H = 228;
    var padL = 42;
    var padR = 18;
    var padT = 18;
    var padB = 34;
    var plotW = W - padL - padR;
    var plotH = H - padT - padB;
    var maxDay = Math.max(30, (courseCfg.baseIntervals[courseCfg.baseIntervals.length - 1] || 30));

    function xOf(day) { return padL + (day / maxDay) * plotW; }
    function yOf(rVal) { return padT + (1 - rVal) * plotH; }

    // 1. No-review Ebbinghaus decay curve: R(t) = exp(-t / 2.6)
    var rawPts = [];
    for (var d = 0; d <= maxDay; d += 0.5) {
      var rv = Math.exp(-d / 2.6);
      rawPts.push(xOf(d).toFixed(1) + ',' + yOf(rv).toFixed(1));
    }

    // 2. SRS sawtooth reinforcement curve along courseCfg.baseIntervals
    var intervals = courseCfg.baseIntervals.slice();
    var reviewDays = [0];
    var acc = 0;
    for (var k = 0; k < intervals.length; k++) {
      acc += intervals[k];
      if (acc <= maxDay) reviewDays.push(acc);
    }

    var srsPaths = [];
    var markers = [];
    for (var seg = 0; seg < reviewDays.length; seg++) {
      var startDay = reviewDays[seg];
      var endDay = seg + 1 < reviewDays.length ? reviewDays[seg + 1] : maxDay;
      var segInterval = seg < intervals.length ? intervals[seg] : intervals[intervals.length - 1];
      // Stability grows dramatically with each successful retrieval
      var S = Math.max(3.2, segInterval * (4.2 + seg * 1.1));
      var segPts = [];
      for (var t = startDay; t <= endDay; t += 0.4) {
        var rSrs = Math.exp(-(t - startDay) / S);
        segPts.push(xOf(t).toFixed(1) + ',' + yOf(rSrs).toFixed(1));
      }
      var rEnd = Math.exp(-(endDay - startDay) / S);
      segPts.push(xOf(endDay).toFixed(1) + ',' + yOf(rEnd).toFixed(1));
      srsPaths.push('<polyline fill="none" stroke="' + esc(meta.color) + '" stroke-width="2.4" stroke-linejoin="round" points="' + segPts.join(' ') + '"></polyline>');

      if (seg > 0) {
        // Vertical retrieval jump line at review day
        var prevEndR = Math.exp(-(startDay - reviewDays[seg - 1]) / Math.max(3.2, intervals[seg - 1] * (4.2 + (seg - 1) * 1.1)));
        srsPaths.push(
          '<line x1="' + xOf(startDay).toFixed(1) + '" y1="' + yOf(prevEndR).toFixed(1) + '"' +
          ' x2="' + xOf(startDay).toFixed(1) + '" y2="' + yOf(1.0).toFixed(1) + '"' +
          ' stroke="' + esc(meta.color) + '" stroke-width="1.3" stroke-dasharray="3 3" opacity="0.7"></line>'
        );
        markers.push(
          '<circle cx="' + xOf(startDay).toFixed(1) + '" cy="' + yOf(1.0).toFixed(1) + '" r="4" fill="' + esc(meta.color) + '"></circle>' +
          '<text x="' + xOf(startDay).toFixed(1) + '" y="' + (yOf(1.0) - 6).toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="700" font-family="var(--font-mono)" fill="var(--text)">' +
            '+' + intervals[seg - 1] + 'g' +
          '</text>'
        );
      }
    }

    // Horizontal grid lines (25%, 50%, 75%, 90% FSRS optimal, 100%)
    var yTicks = [0.25, 0.5, 0.75, 1.0];
    var gridHtml = yTicks.map(function (yv) {
      var py = yOf(yv).toFixed(1);
      return (
        '<line x1="' + padL + '" y1="' + py + '" x2="' + (W - padR) + '" y2="' + py + '" stroke="var(--border)" stroke-width="1"></line>' +
        '<text x="' + (padL - 6) + '" y="' + (Number(py) + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">' + Math.round(yv * 100) + '%</text>'
      );
    }).join('');

    var y90 = yOf(0.9).toFixed(1);
    var xTickDays = [0, 5, 10, 15, 20, 25, maxDay];
    var xAxisHtml = xTickDays.map(function (day) {
      var px = xOf(day).toFixed(1);
      return '<text x="' + px + '" y="' + (H - 10) + '" text-anchor="middle" font-size="10" font-family="var(--font-mono)" fill="var(--text-muted)">' + day + 'g</text>';
    }).join('');

    return (
      '<svg class="curve-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(courseCfg.shortName) + ' unutma eğrisi">' +
        gridHtml +
        '<line x1="' + padL + '" y1="' + y90 + '" x2="' + (W - padR) + '" y2="' + y90 + '" stroke="var(--accent-green)" stroke-width="1.3" stroke-dasharray="5 4"></line>' +
        '<text x="' + (W - padR - 2) + '" y="' + (Number(y90) - 4).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-green)">FSRS %90 Hedef</text>' +
        '<polyline fill="none" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.72" points="' + rawPts.join(' ') + '"></polyline>' +
        srsPaths.join('') +
        markers.join('') +
        '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="var(--border-strong)" stroke-width="1.2"></line>' +
        xAxisHtml +
      '</svg>'
    );
  }

  /* --------------------------------------------------------------------------
     VIEW 1: COCKPIT (4 CORE PANELS FROM MD SPEC)
     -------------------------------------------------------------------------- */
  function renderCockpitView(bundle) {
    var weights = bundle.weights;
    var selectedCfg = state.courses.find(function (c) { return c.id === ui.selectedCourse; }) || state.courses[0];
    var selectedMeta = COURSE_CATALOG[selectedCfg.id];
    var selectedWeight = bundle.wByCourse[selectedCfg.id];
    var avgMastery = Math.round(
      (state.courses.reduce(function (s, c) { return s + (c.masteryScore || 0); }, 0) / state.courses.length) * 100
    );

    // Top-priority course today
    var topCourse = weights.courses.slice().sort(function (a, b) { return b.weightPercent - a.weightPercent; })[0];

    // KPI Row
    var kpiHtml =
      '<section class="srs-kpi-row" aria-label="Özet Göstergeler">' +
        '<div class="srs-kpi" style="--kpi-tone:var(--rwth-blue)">' +
          '<div class="srs-kpi-label">Bugün Tekrar Kuyruğu</div>' +
          '<div class="srs-kpi-val">' + bundle.dueAll.entries.length + ' <span style="font-size:13px;font-weight:600;color:var(--text-muted)">konu</span></div>' +
          '<div class="srs-kpi-meta">Bugün tamamlanan: <strong>' + bundle.reviewedTodayCount + '</strong> tekrar</div>' +
        '</div>' +
        '<div class="srs-kpi" style="--kpi-tone:var(--accent-red)">' +
          '<div class="srs-kpi-label">Kırmızı Alarm (Error Log)</div>' +
          '<div class="srs-kpi-val">' + bundle.errorCount + ' <span style="font-size:13px;font-weight:600;color:var(--text-muted)">kayıt</span></div>' +
          '<div class="srs-kpi-meta">Yanlış/takılan konular en üst öncelikte</div>' +
        '</div>' +
        '<div class="srs-kpi" style="--kpi-tone:var(--accent-amber)">' +
          '<div class="srs-kpi-label">En Yüksek Ağırlıklı Ders</div>' +
          '<div class="srs-kpi-val">' + esc(topCourse ? topCourse.shortName : '—') + ' <span style="font-size:14px;color:var(--accent-amber)">%' + (topCourse ? fmtNum(topCourse.weightPercent, 1) : '0') + '</span></div>' +
          '<div class="srs-kpi-meta">' + (topCourse ? (topCourse.daysUntilExam >= 0 ? (topCourse.daysUntilExam + ' gün kaldı · ' + topCourse.phaseLabel) : 'Tamamlandı') : '') + '</div>' +
        '</div>' +
        '<div class="srs-kpi" style="--kpi-tone:var(--accent-teal)">' +
          '<div class="srs-kpi-label">Ortalama Hakimiyet (M)</div>' +
          '<div class="srs-kpi-val">%' + avgMastery + '</div>' +
          '<div class="srs-kpi-meta">' + (weights.starvationGuardApplied ? '%5 Starvation Guard aktif' : (weights.hasFinalSprint ? 'Son Düzlük modu (≤3g)' : '5 ders dengeli dağılımda')) + '</div>' +
        '</div>' +
      '</section>';

    // PANEL 1: Dynamic Weight & Exam Radar + Donut Chart
    var simMilestones = [
      { label: 'Bugün', offset: 0 },
      { label: '13 Oca (LSK)', target: '2027-01-13' },
      { label: '01 Şub (Kamp)', target: '2027-02-01' },
      { label: '08 Şub (MMET -2g)', target: '2027-02-08' },
      { label: '19 Şub (HÖMA -3g)', target: '2027-02-19' },
      { label: '14 Mar (ET3 -3g)', target: '2027-03-14' }
    ];
    var realToday = getRealTodayISO();
    var milestoneBtns = simMilestones.map(function (m) {
      var off = m.offset !== undefined ? m.offset : Math.max(0, E.diffDays(realToday, m.target));
      var active = ui.simOffsetDays === off;
      return '<button type="button" class="srs-mini-btn' + (active ? ' is-active-sim' : '') + '" data-sim-offset="' + off + '" style="' + (active ? 'border-color:var(--rwth-blue);color:var(--rwth-blue);background:var(--rwth-blue-light)' : '') + '">' + esc(m.label) + '</button>';
    }).join('');

    var radarRowsHtml = state.courses.map(function (c) {
      var meta = COURSE_CATALOG[c.id];
      var w = bundle.wByCourse[c.id];
      var isSel = c.id === ui.selectedCourse;
      var daysLabel = w.daysUntilExam < 0
        ? (Math.abs(w.daysUntilExam) + 'g geçti')
        : (w.daysUntilExam === 0 ? 'BUGÜN!' : (w.daysUntilExam + ' gün'));

      // Check upcoming LSK within 21 days
      var lskHtml = '';
      (c.lskDates || []).forEach(function (lsk) {
        var ld = E.diffDays(bundle.effectiveToday, lsk.date);
        if (ld >= 0 && ld <= 45) {
          lskHtml += '<span class="lsk-tag">' + esc(lsk.label) + ': ' + (ld === 0 ? 'BUGÜN' : (ld + 'g')) + '</span>';
        }
      });

      return (
        '<div class="radar-row' + (isSel ? ' is-selected' : '') + '" data-select-course="' + c.id + '" style="--c-accent:' + esc(meta.color) + '">' +
          '<div>' +
            '<div class="radar-course-head">' +
              '<span class="course-dot"></span>' +
              '<span class="radar-course-code">' + esc(c.shortName) + '</span>' +
              '<span class="phase-badge ' + esc(w.phaseBadgeClass) + '">' + esc(w.phaseLabel) + ' (×' + w.phaseMultiplier + ')</span>' +
              (w.starvationGuarded ? '<span class="guard-pill">%5 Koruması</span>' : '') +
              lskHtml +
            '</div>' +
            '<div class="radar-course-meta">' + esc(meta.chair) + ' · Kalan: <strong>' + daysLabel + '</strong> · M=' + Math.round(w.masteryScore * 100) + '%</div>' +
          '</div>' +
          '<input type="date" class="radar-date-input" data-exam-date="' + c.id + '" value="' + esc(c.examDate) + '" aria-label="' + esc(c.shortName) + ' sınav tarihi" title="Sınav tarihini düzenle" />' +
          '<label class="radar-ci-wrap" title="Zorluk / Kredi katsayısı C_i">C=' +
            '<input type="number" step="0.05" min="0.5" max="2.5" class="radar-ci-input" data-ci-course="' + c.id + '" value="' + c.difficultyMultiplier + '" aria-label="' + esc(c.shortName) + ' zorluk katsayısı" />' +
          '</label>' +
          '<div class="radar-weight-col">' +
            '<div class="radar-weight-pct">%' + fmtNum(w.weightPercent, 1) + '</div>' +
            '<div class="radar-weight-hrs">' + fmtNum(bundle.allocation.hoursByCourse[c.id] || 0, 1) + 's/hf · ' + (bundle.allocation.countsByCourse[c.id] || 0) + ' blok</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var donutLegendHtml = weights.courses.map(function (w) {
      var meta = COURSE_CATALOG[w.courseId];
      var isSel = w.courseId === ui.selectedCourse;
      return (
        '<div class="donut-legend-row' + (isSel ? ' is-selected' : '') + '" data-select-course="' + w.courseId + '">' +
          '<span class="donut-legend-left"><span class="course-dot" style="background:' + esc(meta.color) + '"></span>' + esc(w.shortName) + '</span>' +
          '<span class="donut-legend-val">%' + fmtNum(w.weightPercent, 1) + ' · ' + fmtNum(bundle.allocation.hoursByCourse[w.courseId] || 0, 1) + 's</span>' +
        '</div>'
      );
    }).join('');

    var stackedSegs = weights.courses.map(function (w) {
      var meta = COURSE_CATALOG[w.courseId];
      return '<div class="stacked-seg" style="width:' + w.weightPercent + '%;background:' + esc(meta.color) + '" title="' + esc(w.shortName) + ': %' + fmtNum(w.weightPercent, 1) + '"></div>';
    }).join('');

    var panel1Html =
      '<section class="srs-panel" aria-labelledby="radarTitle">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title" id="radarTitle">Dinamik Ağırlık &amp; Sınav Radarı <span class="phase-badge phase-foundation">Praktikumlar Hariç · 5 Ders</span></h2>' +
            '<p class="srs-panel-sub">Sınav tarihleri, hakimiyet (M) ve zorluk katsayısına (C) göre haftalık ders ağırlıkları otomatik hesaplanır.</p>' +
          '</div>' +
          '<button type="button" class="srs-btn teal" data-jump-view="plannerSync">Planlayıcı v3\'e Dağıt ' + ICON_EXT + '</button>' +
        '</div>' +

        '<details class="sim-disclosure"' + (ui.simOffsetDays > 0 ? ' open' : '') + '>' +
          '<summary class="sim-disclosure-summary">' +
            '<span>Tarih Simülasyonu &amp; Haftalık Hedef (' + state.weeklyHours + ' saat/hf' + (ui.simOffsetDays > 0 ? (' · +' + ui.simOffsetDays + 'g simülasyon') : '') + ')</span>' +
            '<span class="sim-disclosure-hint">Ayarla</span>' +
          '</summary>' +
          '<div class="sim-strip">' +
            '<div class="sim-group">' +
              '<span class="sim-label">Tarih Simülasyonu:</span>' +
              '<span id="simDateBadge" class="sim-date-badge' + (ui.simOffsetDays > 0 ? ' is-sim' : '') + '">' + fmtTRDate(bundle.effectiveToday) + (ui.simOffsetDays > 0 ? (' (+' + ui.simOffsetDays + 'g)') : ' (Bugün)') + '</span>' +
              '<input type="range" class="sim-range" id="simOffsetRange" min="0" max="110" value="' + ui.simOffsetDays + '" aria-label="Sınav tarih simülasyonu" />' +
            '</div>' +
            '<div class="sim-group">' +
              '<label class="sim-label" for="weeklyHoursInput">Haftalık Saat (5 Ders):</label>' +
              '<input type="number" id="weeklyHoursInput" class="sim-hours-input" min="6" max="50" step="1" value="' + state.weeklyHours + '" />' +
            '</div>' +
            '<div class="sim-group sim-presets-row">' +
              '<span style="font-size:11.4px;font-weight:700;color:var(--text-muted)">Hızlı Dönem Önizleme:</span>' +
              milestoneBtns +
            '</div>' +
          '</div>' +
        '</details>' +

        '<div class="radar-grid">' +
          '<div class="radar-courses">' + radarRowsHtml + '</div>' +
          '<div class="donut-box">' +
            '<div class="donut-visual-row">' +
              buildDonutSvgHtml(weights) +
              '<div class="donut-legend">' + donutLegendHtml + '</div>' +
            '</div>' +
            '<div class="stacked-bar" aria-hidden="true">' + stackedSegs + '</div>' +
            '<div class="guard-note">' +
              (weights.hasFinalSprint
                ? '<strong>Son Düzlük Modu (≤3g):</strong> Bir veya daha fazla dersin sınavına ≤3 gün kaldığı için %5 Starvation Guard geçici olarak esnetildi; kritik sınava tam öncelik veriliyor.'
                : '<strong>%5 Starvation Guard Aktif:</strong> Sınavı uzak derslerin aktif hatırlama zinciri kopmasın diye hiçbir aktif ders %5 payın altına düşürülmez.') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    // PANEL 2: Today's Interleaved SRS Queue
    var courseFilterBtns = ['ALL'].concat(D.COURSE_ORDER).map(function (cid) {
      var label = cid === 'ALL' ? 'Tüm Dersler' : COURSE_CATALOG[cid].shortName;
      var active = ui.queueCourseFilter === cid;
      return '<button type="button" class="course-pill-btn' + (active ? ' is-active' : '') + '" data-q-course="' + cid + '">' + esc(label) + '</button>';
    }).join('');

    var queueCardsHtml = '';
    if (!bundle.queue.entries.length) {
      queueCardsHtml =
        '<div class="empty-queue-box">' +
          '<h4>' + (ui.queueMode === 'ERROR' ? 'Kırmızı Alarm (Error Log) Temiz!' : 'Bugünün Tekrar Kuyruğu Tamamlandı!') + '</h4>' +
          '<p style="font-size:13px;margin-bottom:12px">Seçili filtrede bekleyen tekrar kartı kalmadı. Sağdaki formdan yeni konu/hata ekleyebilir veya "Tümü" sekmesinden ileri tarihli konuları erkenden çalışabilirsin.</p>' +
          '<button type="button" class="srs-btn" data-q-mode="ALL">Tüm Konuları Göster (' + state.topics.length + ')</button>' +
        '</div>';
    } else {
      queueCardsHtml = bundle.queue.entries.map(function (entry) {
        var item = entry.item;
        var cCfg = state.courses.find(function (c) { return c.id === item.courseId; }) || COURSE_CATALOG[item.courseId];
        var meta = COURSE_CATALOG[item.courseId];
        var preview = E.previewRatingIntervals(item, cCfg);
        var retPct = Math.round(entry.retrievability * 100);
        var retColor = retPct >= 80 ? 'var(--accent-green)' : (retPct >= 55 ? 'var(--accent-amber)' : 'var(--accent-red)');

        var dueBadge;
        if (entry.dueDiff < 0) {
          dueBadge = '<span class="due-chip due-overdue">' + Math.abs(entry.dueDiff) + 'g gecikmiş</span>';
        } else if (entry.dueDiff === 0) {
          dueBadge = '<span class="due-chip due-today">Bugün tekrar</span>';
        } else {
          dueBadge = '<span class="due-chip due-future">' + entry.dueDiff + 'g sonra (' + fmtShortDate(item.nextReviewAt) + ')</span>';
        }

        var portalBtn = item.portalHref
          ? '<a class="icon-action-btn" href="' + esc(item.portalHref) + '">' + esc(item.portalLabel || 'Modül') + ' ' + ICON_EXT + '</a>'
          : '';

        return (
          '<article class="topic-card' + (item.isErrorLogItem ? ' is-error-log' : '') + '" data-topic-course="' + item.courseId + '" style="--c-accent:' + esc(meta.color) + ';--c-accent-bg:' + esc(meta.accentBgVar) + '">' +
            '<div class="topic-top">' +
              '<div style="min-width:0;flex:1">' +
                '<div class="topic-badges">' +
                  '<span class="course-chip">' + esc(meta.shortName) + '</span>' +
                  (item.moduleTag ? '<span class="module-chip">' + esc(item.moduleTag) + '</span>' : '') +
                  (item.isErrorLogItem ? '<span class="error-alarm-chip">Kırmızı Alarm</span>' : '') +
                  dueBadge +
                '</div>' +
                '<div class="topic-title">' + renderMath(esc(item.title)) + '</div>' +
              '</div>' +
            '</div>' +

            '<div class="topic-metrics">' +
              '<span class="ret-meter" title="Anlık Hatırlama Olasılığı R(t) = e^(-t/S)">' +
                '<span>R(t): <strong>%' + retPct + '</strong></span>' +
                '<span class="ret-bar"><span class="ret-fill" style="width:' + retPct + '%;background:' + retColor + '"></span></span>' +
              '</span>' +
              '<span>Aralık: <strong>' + item.intervalDays + 'g</strong></span>' +
              '<span>Kararlılık S: <strong>' + fmtNum(E.estimateStability(item), 1) + 'g</strong></span>' +
              '<span>Tekrar: <strong>' + item.repetitionCount + '×</strong></span>' +
            '</div>' +

            (item.notes ? '<div class="topic-note">' + renderMath(esc(item.notes)) + '</div>' : '') +

            '<div class="topic-actions-row">' +
              '<div class="rating-group" role="group" aria-label="Tekrar değerlendirme">' +
                '<button type="button" class="rate-btn rate-again" data-rate-id="' + esc(item.id) + '" data-rating="AGAIN">Tekrar <small>(' + preview.AGAIN + 'g)</small></button>' +
                '<button type="button" class="rate-btn rate-hard" data-rate-id="' + esc(item.id) + '" data-rating="HARD">Zor <small>(' + preview.HARD + 'g)</small></button>' +
                '<button type="button" class="rate-btn rate-good" data-rate-id="' + esc(item.id) + '" data-rating="GOOD">İyi <small>(' + preview.GOOD + 'g)</small></button>' +
                '<button type="button" class="rate-btn rate-easy" data-rate-id="' + esc(item.id) + '" data-rating="EASY">Kolay <small>(' + preview.EASY + 'g)</small></button>' +
              '</div>' +
              '<div class="topic-util-btns">' +
                portalBtn +
                '<button type="button" class="icon-action-btn' + (item.isErrorLogItem ? ' is-flagged' : '') + '" data-toggle-error="' + esc(item.id) + '" title="Kırmızı Alarm (Hata Defteri) durumunu değiştir">' + (item.isErrorLogItem ? 'Alarm Kapat' : 'Hata İşaretle') + '</button>' +
                '<button type="button" class="icon-action-btn is-del" data-delete-topic="' + esc(item.id) + '" title="Konuyu sil">Sil</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
    }

    var panel2Html =
      '<section class="srs-panel" aria-labelledby="queueTitle">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title" id="queueTitle">Bugünün Tekrar Kuyruğu</h2>' +
            '<p class="srs-panel-sub">Kapalı kitap aktif hatırlama ile çöz ve puanla — sistem bir sonraki en verimli tekrar gününü hesaplar.</p>' +
          '</div>' +
        '</div>' +

        '<div class="queue-toolbar">' +
          '<div class="seg-group" role="group" aria-label="Kuyruk modu">' +
            '<button type="button" class="seg-btn' + (ui.queueMode === 'DUE' ? ' is-active' : '') + '" data-q-mode="DUE">Vadesi Gelen (' + bundle.dueAll.entries.length + ')</button>' +
            '<button type="button" class="seg-btn' + (ui.queueMode === 'ERROR' ? ' is-active' : '') + '" data-q-mode="ERROR">Kırmızı Alarm (' + bundle.errorCount + ')</button>' +
            '<button type="button" class="seg-btn' + (ui.queueMode === 'ALL' ? ' is-active' : '') + '" data-q-mode="ALL">Tümü (' + state.topics.length + ')</button>' +
          '</div>' +
          (ui.lastUndoSnapshot
            ? '<button type="button" class="srs-mini-btn" id="btnUndoLastRating" data-undo-last="1" title="Son tekrar değerlendirmesini geri al">↶ Son Puanı Geri Al</button>'
            : '') +
        '</div>' +

        '<div class="course-filter-row">' + courseFilterBtns + '</div>' +

        '<div class="interleave-banner">' +
          '<span><strong>Interleaving Sırası Aktif (Robert Bjork):</strong> Aynı dersten arka arkaya max 2 blok + ET 3 ↔ MMET karışma engeli uygulanıyor.</span>' +
          '<span>' + bundle.queue.interleavedSwaps + ' dengeleme</span>' +
        '</div>' +

        '<div class="queue-list">' + queueCardsHtml + '</div>' +
      '</section>';

    // PANEL 3 (Right): Course Tactics & Coach Advice + Quick Add Topic/Error Form
    var coachTabsHtml = D.COURSE_ORDER.map(function (cid) {
      var m = COURSE_CATALOG[cid];
      var active = cid === ui.selectedCourse;
      return '<button type="button" class="coach-tab' + (active ? ' is-active' : '') + '" data-select-course="' + cid + '" style="--c-accent:' + esc(m.color) + '">' + esc(m.shortName) + '</button>';
    }).join('');

    var phasePlaybookText = (selectedMeta.phasePlaybook && selectedMeta.phasePlaybook[selectedWeight.phase]) || selectedWeight.phaseSummary;
    var intervalStepsHtml = selectedCfg.baseIntervals.map(function (iv, i) {
      return '<span class="interval-step">T' + (i + 1) + ': ' + iv + 'g</span>';
    }).join('');

    var portalLinksHtml = (selectedMeta.portalLinks || []).map(function (lk) {
      return '<a class="icon-action-btn" href="' + esc(lk.href) + '"><strong>' + esc(lk.kind) + '</strong> ' + esc(lk.label) + ' ' + ICON_EXT + '</a>';
    }).join('');

    var courseSelectOptions = D.COURSE_ORDER.map(function (cid) {
      var sel = cid === ui.selectedCourse ? ' selected' : '';
      return '<option value="' + cid + '"' + sel + '>' + esc(COURSE_CATALOG[cid].shortName + ' — ' + COURSE_CATALOG[cid].chair) + '</option>';
    }).join('');

    var panel3Html =
      '<aside class="coach-stack" aria-label="Ders Bazlı Taktik ve Konu Ekleme">' +
        '<section class="srs-panel">' +
          '<div class="srs-panel-head" style="margin-bottom:10px">' +
            '<div>' +
              '<h2 class="srs-panel-title">Ders Taktiği &amp; Hoca Tavsiyesi</h2>' +
              '<p class="srs-panel-sub">' + esc(selectedMeta.name) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="coach-course-tabs">' + coachTabsHtml + '</div>' +
          '<div class="coach-card">' +
            '<div class="coach-block">' +
              '<div class="coach-block-lbl">En Etkili Aktif Tekrar Tekniği</div>' +
              '<p>' + esc(selectedMeta.recommendedStrategy) + '</p>' +
              '<div class="interval-pills">' + intervalStepsHtml + '</div>' +
            '</div>' +
            '<div class="coach-block is-phase">' +
              '<div class="coach-block-lbl">Güncel Faz Stratejisi · ' + esc(selectedWeight.phaseLabel) + ' (' + (selectedWeight.daysUntilExam >= 0 ? (selectedWeight.daysUntilExam + 'g kaldı') : 'Tamamlandı') + ')</div>' +
              '<p>' + esc(phasePlaybookText) + '</p>' +
            '</div>' +
            '<div class="coach-block is-warn">' +
              '<div class="coach-block-lbl">Kritik RWTH Kuralı &amp; Tuzak</div>' +
              '<p>' + esc(selectedMeta.criticalRule) + '</p>' +
            '</div>' +
            '<div style="font-size:11.6px;color:var(--text-muted)"><strong>Sınav Formatı:</strong> ' + esc(selectedMeta.examFormat) + '</div>' +
            '<div class="portal-links-wrap">' + portalLinksHtml + '</div>' +
          '</div>' +
        '</section>' +

        '<section class="srs-panel">' +
          '<div class="srs-panel-head" style="margin-bottom:10px">' +
            '<div>' +
              '<h2 class="srs-panel-title">+ Yeni Konu / Hata Ekle</h2>' +
              '<p class="srs-panel-sub">Übung, KGÜ veya Altklausur\'da takıldığın soruyu hemen SRS kuyruğuna ekle.</p>' +
            '</div>' +
          '</div>' +
          '<form class="srs-form" id="quickAddTopicForm">' +
            '<div class="form-row-2">' +
              '<div class="form-field">' +
                '<label for="qaCourse">Ders</label>' +
                '<select id="qaCourse" class="srs-select" required>' + courseSelectOptions + '</select>' +
              '</div>' +
              '<div class="form-field">' +
                '<label for="qaTiming">İlk Tekrar</label>' +
                '<select id="qaTiming" class="srs-select">' +
                  '<option value="today">Hemen Bugün (Due)</option>' +
                  '<option value="base">Dersin 1. Aralığı (+1g)</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="qaTitle">Konu veya Hata Başlığı</label>' +
              '<input type="text" id="qaTitle" class="srs-input" placeholder="Örn: Laplace KB/ROC tek-çift taraflı ayrımı" required />' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="qaModule">Modül / Föy Etiketi (Opsiyonel)</label>' +
              '<input type="text" id="qaModule" class="srs-input" placeholder="Örn: V04 · Übung 2.14 / Altklausur SS24" />' +
            '</div>' +
            '<div class="form-field">' +
              '<label for="qaNotes">Aktif Hatırlama İpucu / Yapılan Hata Notu</label>' +
              '<textarea id="qaNotes" class="srs-textarea" placeholder="Kendine soru sor veya nerede hata yaptığını tek cümlede yaz..."></textarea>' +
            '</div>' +
            '<label class="check-row-inline">' +
              '<input type="checkbox" id="qaErrorFlag" />' +
              '<span>Kırmızı Alarm (Hata Defteri / Error Log) olarak işaretle</span>' +
            '</label>' +
            '<button type="submit" class="srs-btn primary">Kuyruğa Ekle</button>' +
          '</form>' +
        '</section>' +
      '</aside>';

    // PANEL 4 (Bottom): Forgetting Curve & Mastery Summary
    var masteryRowsHtml = state.courses.map(function (c) {
      var meta = COURSE_CATALOG[c.id];
      var w = bundle.wByCourse[c.id];
      var cTopics = state.topics.filter(function (t) { return t.courseId === c.id; });
      var cErrors = cTopics.filter(function (t) { return t.isErrorLogItem; }).length;
      var avgRet = cTopics.length
        ? Math.round((cTopics.reduce(function (s, t) { return s + E.computeRetrievability(t, bundle.effectiveToday); }, 0) / cTopics.length) * 100)
        : 0;
      var mPct = Math.round((c.masteryScore || 0) * 100);

      return (
        '<div class="mastery-row" data-select-course="' + c.id + '">' +
          '<div class="mastery-top">' +
            '<span class="donut-legend-left"><span class="course-dot" style="background:' + esc(meta.color) + '"></span><strong>' + esc(c.shortName) + '</strong> <span style="font-size:11.6px;color:var(--text-muted)">(' + cTopics.length + ' konu · ' + cErrors + ' alarm · ort. R=' + avgRet + '%)</span></span>' +
            '<span id="masteryPct_' + c.id + '" style="font-family:var(--font-mono);font-weight:800;color:' + esc(meta.color) + '">M = %' + mPct + '</span>' +
          '</div>' +
          '<div class="mastery-bar-track"><div id="masteryBar_' + c.id + '" class="mastery-bar-fill" style="width:' + mPct + '%;background:' + esc(meta.color) + '"></div></div>' +
          '<div class="mastery-controls">' +
            '<label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">' +
              '<input type="checkbox" data-auto-mastery="' + c.id + '"' + (c.autoMastery !== false ? ' checked' : '') + ' />' +
              '<span>Kartlardan otomatik hesapla</span>' +
            '</label>' +
            '<label style="display:inline-flex;align-items:center;gap:6px">' +
              '<span>Manuel M:</span>' +
              '<input type="range" class="mastery-slider" min="10" max="98" value="' + mPct + '" data-manual-mastery="' + c.id + '" ' + (c.autoMastery !== false ? 'disabled' : '') + ' />' +
            '</label>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    var panel4Html =
      '<section class="srs-panel" aria-labelledby="curveTitle">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title" id="curveTitle">Unutma Eğrisi &amp; Hakimiyet Özeti — ' + esc(selectedCfg.shortName) + '</h2>' +
            '<p class="srs-panel-sub">Model: ' + renderMath('\\(R(t) = e^{-t/S}\\)') + ' — Tekrarsız hızlı unutma ile ' + esc(selectedCfg.shortName) + ' dersinin ' + selectedCfg.baseIntervals.join('–') + ' günlük tekrar eğrisi karşılaştırması.</p>' +
          '</div>' +
          '<div class="coach-course-tabs" style="margin-bottom:0">' + coachTabsHtml + '</div>' +
        '</div>' +
        '<div class="analytics-grid">' +
          '<div class="curve-wrap">' +
            buildForgettingCurveSvgHtml(selectedCfg, selectedWeight) +
            '<div class="curve-legend">' +
              '<span><span class="curve-swatch" style="background:' + esc(selectedMeta.color) + '"></span>' + esc(selectedCfg.shortName) + ' Akıllı SRS Eğrisi (' + selectedCfg.baseIntervals.join(', ') + 'g)</span>' +
              '<span><span class="curve-swatch" style="background:var(--accent-red);opacity:0.75"></span>Tekrarsız Ebbinghaus Düşüşü</span>' +
              '<span><span class="curve-swatch" style="background:var(--accent-green)"></span>FSRS %90 Optimal Eşik</span>' +
            '</div>' +
          '</div>' +
          '<div class="mastery-list">' + masteryRowsHtml + '</div>' +
        '</div>' +
      '</section>';

    return kpiHtml + '<div class="cockpit-split">' + panel2Html + panel3Html + '</div>' + panel1Html + panel4Html;
  }

  /* --------------------------------------------------------------------------
     VIEW 2: DYNAMIC WEIGHT ENGINE & PLANNER V3 SYNC
     -------------------------------------------------------------------------- */
  function renderPlannerSyncView(bundle) {
    var weights = bundle.weights;
    var plannerNow = bundle.plannerInfo;
    var allocation = bundle.allocation;

    var formulaHtml = renderMath(
      '\\[ W_i = \\left( \\frac{\\alpha}{D_i + 1} \\right) \\cdot (1 - M_i + 0.2) \\cdot C_i \\cdot P_{\\text{phase}}(D_i) \\qquad \\text{Share}_i(\\%) = \\frac{W_i}{\\sum_{j=1}^{5} W_j} \\times 100 \\]'
    );

    var diffCoursesCount = 0;
    var tableRows = weights.courses.map(function (w) {
      var meta = COURSE_CATALOG[w.courseId];
      var curHrs = Math.round((plannerNow.byCourseHours[w.courseId] || 0) * 10) / 10;
      var recHrs = Math.round((allocation.hoursByCourse[w.courseId] || 0) * 10) / 10;
      var recBlks = allocation.countsByCourse[w.courseId] || 0;
      var delta = Math.round((recHrs - curHrs) * 10) / 10;
      if (Math.abs(delta) >= 0.1) diffCoursesCount++;
      var deltaCls = delta > 0 ? 'delta-up' : (delta < 0 ? 'delta-down' : 'delta-eq');
      var deltaStr = delta > 0 ? ('+' + fmtNum(delta, 1) + 's') : (delta < 0 ? (fmtNum(delta, 1) + 's') : 'Aynı');

      return (
        '<tr>' +
          '<td><span class="donut-legend-left"><span class="course-dot" style="background:' + esc(meta.color) + '"></span><strong>' + esc(w.shortName) + '</strong></span></td>' +
          '<td class="num">' + fmtShortDate(w.examDate) + ' (' + (w.daysUntilExam >= 0 ? (w.daysUntilExam + 'g') : 'Geçti') + ')</td>' +
          '<td><span class="phase-badge ' + esc(w.phaseBadgeClass) + '">' + esc(w.phaseLabel) + ' (×' + w.phaseMultiplier + ')</span></td>' +
          '<td class="num">' + Math.round(w.masteryScore * 100) + '%</td>' +
          '<td class="num">' + fmtNum(w.difficultyMultiplier, 2) + '</td>' +
          '<td class="num">' + fmtNum(w.rawWeight, 3) + '</td>' +
          '<td class="num"><strong>%' + fmtNum(w.weightPercent, 1) + '</strong>' + (w.starvationGuarded ? ' <span class="guard-pill">%5</span>' : '') + '</td>' +
          '<td class="num">' + fmtNum(curHrs, 1) + 's/hf</td>' +
          '<td class="num"><strong>' + fmtNum(recHrs, 1) + 's/hf</strong> (' + recBlks + ' blok)</td>' +
          '<td class="num ' + deltaCls + '">' + deltaStr + '</td>' +
        '</tr>'
      );
    }).join('');

    var syncStatePill = diffCoursesCount === 0
      ? '<span class="phase-badge phase-foundation" style="margin-left:6px">✓ Planlayıcı ile Senkron</span>'
      : '<span class="phase-badge phase-crunch" style="margin-left:6px">' + diffCoursesCount + ' derste fark var</span>';

    var days = E.ALL_DAYS || ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    var blueprintCards = days.map(function (day) {
      var isRest = day === allocation.restDay;
      var dayBlocks = allocation.blocks.filter(function (b) { return b.gun === day; });
      var dayHrs = dayBlocks.reduce(function (s, b) { return s + (Number(b.sure) || 0); }, 0);
      var preservedList = (plannerNow.preservedByDay && plannerNow.preservedByDay[day]) || [];
      var fixedNote = '';
      if (preservedList.length) {
        fixedNote = preservedList.map(function (pb) {
          return '<div class="week-slot-desc">+ Sabit: ' + esc(pb.saatAraligi || '') + ' ' + esc(pb.ders || '') + ' (korunur)</div>';
        }).join('');
      } else if (!plannerNow.isLive) {
        if (day === 'Salı') fixedNote = '<div class="week-slot-desc">+ Sabit: 13:45–15:45 Elektro Praktikum 2 (korunur)</div>';
        if (day === 'Çarşamba') fixedNote = '<div class="week-slot-desc">+ Sabit: 14:30–16:30 Praktikum İnfo (korunur)</div>';
        if (day === 'Perşembe') fixedNote = '<div class="week-slot-desc">+ Sabit: 14:30–16:30 Praktikum 3 (korunur)</div>';
      }

      var slotsHtml = dayBlocks.map(function (blk) {
        var meta = COURSE_CATALOG[blk.courseId];
        return (
          '<div class="week-slot-card" style="--c-accent:' + esc(meta.color) + '">' +
            '<div class="week-slot-top">' +
              '<strong>' + esc(blk.ders) + '</strong>' +
              '<span class="week-slot-time">' + esc(blk.saatAraligi) + '</span>' +
            '</div>' +
            '<div class="week-slot-method">' + esc(blk.metot) + ' · ' + fmtNum(blk.sure, 1) + 's</div>' +
            '<div class="week-slot-desc">' + esc(blk.icerik) + '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="week-day-card">' +
          '<div class="week-day-head"><span>' + day + (isRest ? ' (Boş Gün)' : '') + '</span><span style="font-family:var(--font-mono);font-size:11.5px;color:var(--text-muted)">' + (isRest ? '0s' : (fmtNum(dayHrs, 1) + 's')) + '</span></div>' +
          (slotsHtml || '<div class="week-slot-desc">' + (isRest ? 'Boş / Tampon Gün (dinlenme veya telafi)' : 'Blok atanmadı') + '</div>') +
          fixedNote +
        '</div>'
      );
    }).join('');

    return (
      '<section class="srs-panel">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title">Dinamik Ders Ağırlıklandırma Matematiği (Canlı Hesap) ' + syncStatePill + '</h2>' +
            '<p class="srs-panel-sub">Referans tarih: <strong>' + fmtTRDate(bundle.effectiveToday) + '</strong> · Hedef: <strong>' + fmtNum(allocation.totalHours, 1) + 's/hf</strong> · Aciliyet sabiti α=' + state.alpha + ' · Planlayıcı v3 ' + (plannerNow.isLive ? 'canlı bağlı' : 'varsayılan modda') + '.</p>' +
          '</div>' +
          '<button type="button" class="srs-btn" data-jump-view="cockpit">Simülasyon Tarihini Değiştir</button>' +
        '</div>' +

        '<div class="formula-card-srs">' + formulaHtml + '</div>' +

        '<div class="srs-table-wrap">' +
          '<table class="srs-table">' +
            '<thead><tr>' +
              '<th>Ders</th><th class="num">Klausur</th><th>Aktif Faz</th><th class="num">Hakimiyet M</th><th class="num">Zorluk C</th><th class="num">Ham W</th><th class="num">Dinamik Pay</th><th class="num">Mevcut Plan</th><th class="num">Önerilen Plan</th><th class="num">Fark (Δ)</th>' +
            '</tr></thead>' +
            '<tbody>' + tableRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +

      '<section class="srs-panel">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title">RWTH Kısıt-Güvenli Haftalık Blok Önerisi (' + fmtNum(allocation.totalHours, 1) + 's / ' + allocation.totalBlocks + ' Blok + Praktikumlar)</h2>' +
            '<p class="srs-panel-sub">Planlayıcı v3\'teki tüm kurallarınızı (HÖMA 3 yalnızca Pzt–Çar, ET 3 ≠ MMET aynı gün, Maks. 2 ders/gün, ' + esc(allocation.restDay) + ' Tampon Gün) %100 koruyarak ağırlıkları yeniden dağıtır.</p>' +
          '</div>' +
          '<button type="button" class="srs-btn primary" id="btnApplyToPlanner">Bu Ağırlıkları Planlayıcı v3\'e Uygula</button>' +
        '</div>' +

        '<div class="rule-verify-row">' +
          '<span class="rule-ok-chip">✓ HÖMA 3 Yalnızca Pzt–Çar: ' + (allocation.rulesVerified.homaMonWed ? 'Uyumlu' : 'Uyarı') + '</span>' +
          '<span class="rule-ok-chip">✓ ET 3 ≠ MMET Aynı Gün Yok: ' + (allocation.rulesVerified.et3NotMmet ? 'Uyumlu' : 'Uyarı') + '</span>' +
          '<span class="rule-ok-chip">✓ Günlük Maks. 2 Ders (+Pr.): ' + (allocation.rulesVerified.maxTwoPerDay ? 'Uyumlu' : 'Uyarı') + '</span>' +
          '<span class="rule-ok-chip">✓ Praktikumlar, Sabit Lab &amp; ' + esc(allocation.restDay) + ' Korunur</span>' +
          '<span class="rule-ok-chip">✓ Yerleşim: ' + allocation.totalBlocks + '/' + allocation.totalBlocks + ' Blok (' + (allocation.rulesVerified.allPlaced ? 'Eksiksiz' : 'Uyarı') + ')</span>' +
        '</div>' +

        '<div class="week-blueprint-grid">' + blueprintCards + '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     VIEW 3: LEARNING SCIENCE & 5-COURSE RWTH MATRIX
     -------------------------------------------------------------------------- */
  function renderScienceView() {
    var pillarsHtml = D.SCIENCE_PILLARS.map(function (p) {
      return (
        '<article class="pillar-card" style="--p-accent:' + esc(p.accent) + '">' +
          '<div class="pillar-head">' +
            '<div>' +
              '<div class="pillar-researcher">' + esc(p.researcher) + '</div>' +
              '<h3>' + esc(p.title) + '</h3>' +
            '</div>' +
            '<span class="pillar-badge">' + esc(p.badge) + '</span>' +
          '</div>' +
          '<p>' + esc(p.summary) + '</p>' +
          '<div class="pillar-apply"><strong>RWTH Uygulaması:</strong> ' + esc(p.application) + '</div>' +
        '</article>'
      );
    }).join('');

    var matrixRows = state.courses.map(function (c) {
      var meta = COURSE_CATALOG[c.id];
      return (
        '<tr>' +
          '<td><strong style="color:' + esc(meta.color) + '">' + esc(c.shortName) + '</strong><div style="font-size:11.4px;color:var(--text-muted)">' + esc(meta.chair) + '</div></td>' +
          '<td>' + esc(meta.cognitiveNature) + '</td>' +
          '<td style="font-family:var(--font-mono);font-weight:700;white-space:nowrap">' + c.baseIntervals.join(', ') + 'g</td>' +
          '<td>' + esc(meta.recommendedStrategy) + '</td>' +
          '<td>' + esc(meta.criticalRule) + '</td>' +
        '</tr>'
      );
    }).join('');

    return (
      '<section class="srs-panel">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title">Kanıtlanmış Öğrenme Bilimi &amp; Hafıza Uzmanları</h2>' +
            '<p class="srs-panel-sub">Dünyanın en güçlü bilişsel psikologları ve mühendislik öğrenme araştırmacılarının yöntemleri bu modülün algoritmasına işlendi.</p>' +
          '</div>' +
        '</div>' +
        '<div class="pillars-grid">' + pillarsHtml + '</div>' +
      '</section>' +

      '<section class="srs-panel">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title">5 Derslik RWTH Aachen Tekrar &amp; Çalışma Taktikleri Matrisi</h2>' +
            '<p class="srs-panel-sub">Praktikumlar hariç tüm sınav derslerin (MMET, İNFO 1, ET 1, HÖMA 3, ET 3) için optimum tekrar döngüsü ve aktif hatırlama protokolü.</p>' +
          '</div>' +
        '</div>' +
        '<div class="srs-table-wrap">' +
          '<table class="srs-table">' +
            '<thead><tr>' +
              '<th>Ders</th><th>Bilişsel Doğa</th><th>Tekrar Döngüsü</th><th>En Etkili Aktif Tekrar Tekniği</th><th>Kritik Kural &amp; Uyarı</th>' +
            '</tr></thead>' +
            '<tbody>' + matrixRows + '</tbody>' +
          '</table>' +
        '</div>' +
      '</section>' +

      '<section class="srs-panel">' +
        '<div class="srs-panel-head">' +
          '<div>' +
            '<h2 class="srs-panel-title">4 Sınav Fazı Protokolü (Dönem İçi → Son Düzlük)</h2>' +
            '<p class="srs-panel-sub">Sınav yaklaştıkça sadece saat artmaz — çalışma yöntemi de faz çarpanıyla birlikte evrilir.</p>' +
          '</div>' +
        '</div>' +
        '<div class="pillars-grid">' +
          '<div class="pillar-card" style="--p-accent:var(--rwth-blue)"><div class="pillar-head"><div><div class="pillar-researcher">Faz 1 · D &gt; 30 Gün</div><h3>Dönem İçi / Temel</h3></div><span class="pillar-badge">×1.0</span></div><p>Vorlesung → Übung → KGÜ zinciri + düzenli SRS aralıklı tekrarları. Kavramsal haritaları (Justin Sung) bu fazda kur.</p></div>' +
          '<div class="pillar-card" style="--p-accent:var(--accent-purple)"><div class="pillar-head"><div><div class="pillar-researcher">Faz 2 · 15–30 Gün</div><h3>Yoğunlaşma</h3></div><span class="pillar-badge">×1.5</span></div><p>Altklausur başlangıcı! Müfredat %100 bitmeden eski sınav kalıplarını gör; zayıf konuları Kırmızı Alarm listesine çek.</p></div>' +
          '<div class="pillar-card" style="--p-accent:var(--accent-amber)"><div class="pillar-head"><div><div class="pillar-researcher">Faz 3 · 4–14 Gün</div><h3>Kritik Sınav Kampı</h3></div><span class="pillar-badge">×2.5</span></div><p>Kronometreli tam sınav simülasyonları (HÖMA 3 hesap makinesiz, ET 1/ET 3 Casio ile). Sadece yüksek getirili tekrarlar.</p></div>' +
          '<div class="pillar-card" style="--p-accent:var(--accent-red)"><div class="pillar-head"><div><div class="pillar-researcher">Faz 4 · D ≤ 3 Gün</div><h3>Son Düzlük</h3></div><span class="pillar-badge">×3.0</span></div><p>Yeni konu öğrenimi KİLİTLENİR. Yalnızca Kırmızı Alarm (Error Log) kartları, formül kontrolü ve 7.5+ saat uyku konsolidasyonu.</p></div>' +
        '</div>' +
      '</section>'
    );
  }

  /* --------------------------------------------------------------------------
     ACTIONS (RATE, ADD, SYNC TO PLANNER, EXPORT/IMPORT)
     -------------------------------------------------------------------------- */
  function performLastUndo() {
    var snap = ui.lastUndoSnapshot;
    if (!snap) return;
    var curIdx = state.topics.findIndex(function (t) { return t.id === snap.prevTopic.id; });
    if (curIdx !== -1) {
      state.topics[curIdx] = snap.prevTopic;
    } else {
      state.topics.splice(snap.idx, 0, snap.prevTopic);
    }
    var courseCfg = state.courses.find(function (c) { return c.id === snap.prevTopic.courseId; });
    if (courseCfg) courseCfg.masteryScore = snap.prevCourseMastery;
    state.reviewHistory = state.reviewHistory.slice(0, snap.prevHistoryLen);
    ui.lastUndoSnapshot = null;
    saveState();
    render();
    showToast('Son tekrar değerlendirmesi geri alındı.');
  }

  function handleRateTopic(topicId, rating) {
    var idx = state.topics.findIndex(function (t) { return t.id === topicId; });
    if (idx === -1) return;
    var item = state.topics[idx];
    var courseCfg = state.courses.find(function (c) { return c.id === item.courseId; });
    var effectiveToday = getEffectiveTodayISO();

    // Snapshot for Undo (persists in queue toolbar + toast!)
    ui.lastUndoSnapshot = {
      idx: idx,
      prevTopic: Object.assign({}, item),
      prevCourseMastery: courseCfg ? courseCfg.masteryScore : 0.5,
      prevHistoryLen: state.reviewHistory.length
    };

    var res = E.scheduleNextReview(item, rating, courseCfg, effectiveToday);
    state.topics[idx] = res.updatedItem;
    if (courseCfg && courseCfg.autoMastery === false) {
      courseCfg.masteryScore = Math.min(0.98, Math.max(0.08, Math.round((courseCfg.masteryScore + res.masteryDelta) * 100) / 100));
    }
    state.reviewHistory.push({
      date: effectiveToday,
      topicId: item.id,
      courseId: item.courseId,
      rating: rating,
      nextIntervalDays: res.nextIntervalDays
    });
    if (state.reviewHistory.length > 150) state.reviewHistory = state.reviewHistory.slice(-150);

    saveState();
    render();

    var ratingNames = { AGAIN: 'Tekrar', HARD: 'Zor', GOOD: 'İyi', EASY: 'Kolay' };
    var msg = rating === 'AGAIN'
      ? (item.title.slice(0, 34) + '… → Kırmızı Alarma alındı (1g sonra tekrar)')
      : (ratingNames[rating] + ' · Sonraki tekrar ' + res.nextIntervalDays + ' gün sonra (' + fmtShortDate(res.updatedItem.nextReviewAt) + ')');

    showToast(msg, {
      duration: 10000,
      tone: rating === 'AGAIN' ? 'err' : (rating === 'HARD' ? 'warn' : ''),
      onUndo: performLastUndo
    });
  }

  function handleSyncFromPlanner() {
    var res = syncFromPlannerSnapshot({ force: true });
    if (!res.hasPlanner) {
      showToast('Planlayıcı v3 kaydı bulunamadı — varsayılan RWTH WS 2026/27 takvimi aktif.', { tone: 'warn' });
      return;
    }
    render();
    showToast('Planlayıcı v3 ile senkronlandı (' + res.updatedDates + ' sınav tarihi güncellendi, hedef ' + fmtNum(state.weeklyHours, 1) + 's/hf).');
  }

  function openApplyToPlannerModal(bundle) {
    var allocation = bundle.allocation;
    var summaryRows = D.COURSE_ORDER.map(function (cid) {
      var cnt = allocation.countsByCourse[cid] || 0;
      var hrs = allocation.hoursByCourse[cid] || 0;
      return '<li><strong>' + esc(COURSE_CATALOG[cid].shortName) + ':</strong> ' + fmtNum(hrs, 1) + ' saat (' + cnt + ' blok)</li>';
    }).join('');

    var body =
      '<p>Dinamik Ağırlık Motoru\'nun <strong>' + fmtTRDate(bundle.effectiveToday) + '</strong> tarihine göre hesapladığı <strong>' + allocation.totalBlocks + ' adet ders bloğu (toplam ' + fmtNum(allocation.totalHours, 1) + ' saat)</strong> <strong>Planlayıcı v3</strong> (`sinav_lsk_plan_v3`) haftalık planına uygulanacak.</p>' +
      '<ul style="margin-left:18px;display:flex;flex-direction:column;gap:4px">' + summaryRows + '</ul>' +
      '<div class="guard-note"><strong>Güvenlik Garantisi:</strong> Tüm Praktikum ve Sabit Lab blokları, <strong>' + esc(allocation.restDay) + '</strong> Boş/Tampon Günü, Günlük Takip kayıtları (gerçekleşen saatlerin &amp; notların) ve Odak Zamanlayıcı geçmişin <strong>hiç bozulmadan korunur</strong>; Günlük Takip odak metinleri yeni programa göre güncellenir.</div>' +
      '<label class="check-row-inline"><input type="checkbox" id="modalSyncExamDates" checked /><span>Sınav tarihlerini de Planlayıcı v3 takvimiyle senkronize et</span></label>';

    openModal('Dinamik Ağırlıkları Planlayıcı v3\'e Uygula', body, [
      { label: 'İptal' },
      {
        label: 'Planlayıcı v3\'ü Güncelle',
        variant: 'primary',
        onClick: function () {
          applyAllocationToPlanner(allocation, !!document.getElementById('modalSyncExamDates').checked);
        }
      }
    ]);
  }

  function applyAllocationToPlanner(allocation, syncExamDates) {
    var planner = readPlannerSnapshot();
    if (!planner) {
      planner = (window.RWTHHub && window.RWTHHub.planner)
        ? window.RWTHHub.planner.createCompleteDefaultPlannerState()
        : {
          meta: { version: 3, schemaRevision: 6, savedAt: new Date().toISOString() },
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          exams: [
            { id: 'ex_1', ders: 'ET 1 — LSK 1', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2026-11-25', not: 'Bonus puan quiz', durum: 'Hazır' },
            { id: 'ex_praktikum_info', ders: 'Praktikum Informatik', kategori: 'Alttan Ders', tur: 'Praktikum', tarih: '2027-01-12', not: '', durum: 'Devam Ediyor' },
            { id: 'ex_2', ders: 'ET 1 — LSK 2', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2027-01-13', not: "ET 3 LSK'dan 1 gün önce", durum: 'Devam Ediyor' },
            { id: 'ex_3', ders: 'ET 3 — LSK 1', kategori: 'Dönem Dersi', tur: 'LSK (Bonus Quiz)', tarih: '2027-01-14', not: 'ET 1 LSK 2 ile art arda günler', durum: 'Başlanmadı' },
            { id: 'ex_4', ders: 'ET 1 — LSK 3', kategori: 'Alttan Ders', tur: 'LSK (Bonus Quiz)', tarih: '2027-02-03', not: 'Final öncesi son bonus puan', durum: 'Başlanmadı' },
            { id: 'ex_5', ders: 'MMET — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-10', not: 'En erken ana sınav', durum: 'Devam Ediyor' },
            { id: 'ex_6', ders: 'İNFO 1 — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-11', not: "MMET'in ertesi günü", durum: 'Devam Ediyor' },
            { id: 'ex_7', ders: 'ET 1 — İlk Sınav (Klausur)', kategori: 'Alttan Ders', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-17', not: '3 LSK bonusu + Altklausur', durum: 'Devam Ediyor' },
            { id: 'ex_8', ders: 'HÖMA 3 — İlk Sınav (Klausur)', kategori: 'Dönem Dersi', tur: 'Klausur (Ana Sınav)', tarih: '2027-02-22', not: 'Pzt–Çar düzenli bloklar', durum: 'Devam Ediyor' },
            { id: 'ex_9', ders: 'ET 3 — İlk Sınav (Klausur)', kategori: 'Dönem Dersi', tur: 'Klausur (Ana Sınav)', tarih: '2027-03-17', not: 'En geç ana sınav', durum: 'Başlanmadı' }
          ],
          weeklyBlocks: [
            { id: 'wb_5', gun: 'Salı', saatAraligi: '13:45 - 15:45', ders: 'ELEKTRO PRAKTİKUM 2', kategori: 'Sabit Lab', metot: '', icerik: 'Her hafta Salı zorunlu laboratuvar (sınavsız)', sure: 0.0, durum: 'Bekliyor', not: 'Sabit 2,0s Lab' },
            { id: 'wb_8', gun: 'Çarşamba', saatAraligi: '14:30 - 16:30', ders: 'PRAKTİKUM İNFO', kategori: 'Alttan Ders', metot: 'Übung çöz', icerik: 'Alttan praktikum görevleri, kodlama & teslim hazırlığı', sure: 2.0, durum: 'Bekliyor', not: '' },
            { id: 'wb_11', gun: 'Perşembe', saatAraligi: '14:30 - 16:30', ders: 'PRAKTİKUM 3', kategori: 'Praktikum', metot: 'Übung çöz', icerik: 'Haftalık 2 saatlik Praktikum 3 uygulama bloğu', sure: 2.0, durum: 'Bekliyor', not: 'Sınavsız' },
            { id: 'wb_16', gun: 'Pazar', saatAraligi: 'Tam Gün', ders: 'BOŞ GÜN / TAMPON GÜN', kategori: 'Boş / Tampon Gün', metot: '', icerik: 'Dinlenme veya telafi günü', sure: 0.0, durum: 'Bekliyor', not: 'Haftada 1 boş gün kuralı' }
          ],
          dailyLogs: [],
          timerSessions: []
        };
    }

    // Preserve ALL fixed / praktikum / rest / non-5-course blocks verbatim
    var preserved = (planner.weeklyBlocks || []).filter(function (b) {
      return E.normalizeCourseCodeFromPlanner(b.ders) === null || E.isPraktikumOrLabBlock(b) || E.isRestDayBlock(b);
    });

    var newStudyBlocks = allocation.blocks.map(function (b) {
      return {
        id: b.id,
        gun: b.gun,
        saatAraligi: b.saatAraligi,
        ders: b.ders,
        kategori: b.kategori,
        metot: b.metot,
        icerik: b.icerik,
        sure: b.sure,
        durum: 'Bekliyor',
        not: b.not
      };
    });

    var dayOrder = E.ALL_DAYS || ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
    planner.weeklyBlocks = newStudyBlocks.concat(preserved).sort(function (a, b) {
      var da = dayOrder.indexOf(a.gun);
      var db = dayOrder.indexOf(b.gun);
      if (da !== db) return da - db;
      return String(a.saatAraligi || '').localeCompare(String(b.saatAraligi || ''));
    });

    if (syncExamDates && Array.isArray(planner.exams)) {
      var dateByCourse = {};
      state.courses.forEach(function (c) { dateByCourse[c.id] = c.examDate; });
      planner.exams.forEach(function (ex) {
        var cid = E.normalizeCourseCodeFromPlanner(ex.ders);
        var isLsk = String(ex.tur || '').toLowerCase().indexOf('lsk') !== -1 || String(ex.ders || '').toLowerCase().indexOf('lsk') !== -1;
        if (cid && !isLsk && dateByCourse[cid]) {
          ex.tarih = dateByCourse[cid];
        }
      });
    }

    // Keep Daily Logs (Günlük Takip) focus texts synced with the newly applied weeklyBlocks without touching logged hours or exam days
    if (Array.isArray(planner.dailyLogs) && planner.dailyLogs.length) {
      var examDatesSet = {};
      (planner.exams || []).forEach(function (ex) {
        if (ex && ex.tarih) examDatesSet[ex.tarih] = true;
      });
      var todayIso = getRealTodayISO();
      planner.dailyLogs.forEach(function (row) {
        if (!row || !row.gun) return;
        if (row.gunTuru === 'LSK Günü' || row.gunTuru === 'Klausur Günü' || examDatesSet[row.tarih]) return;
        var isUnloggedOrFuture = (Number(row.gerceklesen) || 0) === 0 || String(row.tarih || '') >= todayIso;
        if (!isUnloggedOrFuture) return;
        var isRestDay = row.gun === allocation.restDay;
        row.gunTuru = isRestDay ? 'Boş / Tampon Gün' : 'Çalışma Günü';
        row.odak = E.buildDayFocusText(row.gun, planner.weeklyBlocks);
      });
    }

    var nowIso = new Date().toISOString();
    planner.meta = Object.assign({}, planner.meta, {
      version: 3,
      schemaRevision: Math.max(6, Number(planner.meta && planner.meta.schemaRevision) || 6),
      savedAt: nowIso
    });

    safeSet(PLANNER_STORAGE_KEY, JSON.stringify(planner));
    state.weeklyHours = allocation.totalHours || state.weeklyHours;
    state.lastPlannerSyncAt = nowIso;
    saveState();
    render();
    showToast('Planlayıcı v3 haftalık blokları ve Günlük Takip odakları (' + fmtNum(allocation.totalHours, 1) + 's / ' + allocation.totalBlocks + ' blok) güncellendi!');
  }

  /* --------------------------------------------------------------------------
     MAIN RENDER & EVENT DELEGATION
     -------------------------------------------------------------------------- */
  function render() {
    var mount = document.getElementById('srsMainMount');
    if (!mount) return;
    var bundle = getComputedBundle();

    // Update top tab due pill
    var dueBadge = document.getElementById('tabDueBadge');
    if (dueBadge) {
      dueBadge.textContent = String(bundle.dueAll.entries.length);
      dueBadge.classList.toggle('is-clear', bundle.dueAll.entries.length === 0);
    }

    // Update active tab buttons
    document.querySelectorAll('#srsViewTabs .srs-tab').forEach(function (btn) {
      var isAct = btn.getAttribute('data-view') === ui.activeView;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });

    if (ui.activeView === 'cockpit') {
      mount.innerHTML = renderCockpitView(bundle);
    } else if (ui.activeView === 'plannerSync') {
      mount.innerHTML = renderPlannerSyncView(bundle);
    } else {
      mount.innerHTML = renderScienceView(bundle);
    }

    bindDynamicEvents(bundle);
  }

  function bindDynamicEvents(bundle) {
    var mount = document.getElementById('srsMainMount');
    if (!mount) return;

    // Simulation slider (smooth drag on input, full re-render on change)
    var simSlider = document.getElementById('simOffsetRange');
    if (simSlider) {
      simSlider.addEventListener('input', function () {
        var off = parseInt(simSlider.value, 10) || 0;
        var simIso = E.addDays(getRealTodayISO(), off);
        var badge = document.getElementById('simDateBadge');
        if (badge) {
          badge.textContent = fmtTRDate(simIso) + (off > 0 ? (' (+' + off + 'g)') : ' (Bugün)');
          badge.classList.toggle('is-sim', off > 0);
        }
      });
      simSlider.addEventListener('change', function () {
        ui.simOffsetDays = parseInt(simSlider.value, 10) || 0;
        render();
      });
    }

    // Weekly hours input
    var hrsInput = document.getElementById('weeklyHoursInput');
    if (hrsInput) {
      hrsInput.addEventListener('change', function () {
        var parsed = parseFloat(hrsInput.value);
        var val = Math.min(50, Math.max(6, isNaN(parsed) ? 24 : Math.round(parsed * 2) / 2));
        state.weeklyHours = val;
        saveState();
        render();
      });
    }

    // Exam date inputs (bi-directional sync to Planlayıcı v3!)
    mount.querySelectorAll('[data-exam-date]').forEach(function (inp) {
      inp.addEventListener('click', function (ev) { ev.stopPropagation(); });
      inp.addEventListener('change', function () {
        var cid = inp.getAttribute('data-exam-date');
        var c = state.courses.find(function (x) { return x.id === cid; });
        if (c && inp.value) {
          c.examDate = inp.value;
          var pushed = pushExamDateToPlanner(cid, inp.value);
          saveState();
          render();
          showToast(c.shortName + ' sınav tarihi ' + fmtTRDate(inp.value) + ' olarak güncellendi' + (pushed ? ' (Planlayıcı v3 senkronlandı).' : '.'));
        }
      });
    });

    // Difficulty C_i inputs
    mount.querySelectorAll('[data-ci-course]').forEach(function (inp) {
      inp.addEventListener('click', function (ev) { ev.stopPropagation(); });
      inp.addEventListener('change', function () {
        var cid = inp.getAttribute('data-ci-course');
        var c = state.courses.find(function (x) { return x.id === cid; });
        var num = parseFloat(inp.value);
        if (c && !isNaN(num)) {
          c.difficultyMultiplier = Math.min(2.5, Math.max(0.5, Math.round(num * 100) / 100));
          saveState();
          render();
        }
      });
    });

    // Auto / Manual Mastery toggles
    mount.querySelectorAll('[data-auto-mastery]').forEach(function (chk) {
      chk.addEventListener('change', function () {
        var cid = chk.getAttribute('data-auto-mastery');
        var c = state.courses.find(function (x) { return x.id === cid; });
        if (c) {
          c.autoMastery = !!chk.checked;
          saveState();
          render();
        }
      });
    });

    mount.querySelectorAll('[data-manual-mastery]').forEach(function (sl) {
      sl.addEventListener('input', function () {
        var cid = sl.getAttribute('data-manual-mastery');
        var pct = Math.round(Number(sl.value));
        var lbl = document.getElementById('masteryPct_' + cid);
        var bar = document.getElementById('masteryBar_' + cid);
        if (lbl) lbl.textContent = 'M = %' + pct;
        if (bar) bar.style.width = pct + '%';
      });
      sl.addEventListener('change', function () {
        var cid = sl.getAttribute('data-manual-mastery');
        var c = state.courses.find(function (x) { return x.id === cid; });
        if (c) {
          c.autoMastery = false;
          c.masteryScore = Math.round(Number(sl.value)) / 100;
          saveState();
          render();
        }
      });
    });

    // Quick Add Topic Form
    var qaForm = document.getElementById('quickAddTopicForm');
    if (qaForm) {
      qaForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var cid = document.getElementById('qaCourse').value;
        var timing = document.getElementById('qaTiming').value;
        var title = (document.getElementById('qaTitle').value || '').trim();
        var modTag = (document.getElementById('qaModule').value || '').trim();
        var notes = (document.getElementById('qaNotes').value || '').trim();
        var isErr = !!document.getElementById('qaErrorFlag').checked;
        if (!title || !COURSE_CATALOG[cid]) return;

        var todayISO = bundle.effectiveToday;
        var baseFirst = (COURSE_CATALOG[cid].baseIntervals && COURSE_CATALOG[cid].baseIntervals[0]) || 1;
        var nextAt = timing === 'today' ? todayISO : E.addDays(todayISO, baseFirst);

        var newItem = {
          id: 'top_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5),
          courseId: cid,
          title: title,
          moduleTag: modTag || (COURSE_CATALOG[cid].shortName + ' · Özel'),
          lastReviewedAt: null,
          nextReviewAt: nextAt,
          intervalDays: baseFirst,
          easeFactor: 2.0,
          stability: isErr ? 2.5 : 4.2,
          repetitionCount: 0,
          isErrorLogItem: isErr,
          notes: notes
        };

        state.topics.unshift(newItem);
        ui.selectedCourse = cid;
        saveState();
        render();
        showToast(COURSE_CATALOG[cid].shortName + ' kuyruğuna eklendi: ' + title);
      });
    }

    // Apply to Planner v3 button
    var applyBtn = document.getElementById('btnApplyToPlanner');
    if (applyBtn) {
      applyBtn.addEventListener('click', function () {
        openApplyToPlannerModal(bundle);
      });
    }
  }

  function initGlobalEvents() {
    // Subnav tabs
    var tabsWrap = document.getElementById('srsViewTabs');
    if (tabsWrap) {
      tabsWrap.addEventListener('click', function (ev) {
        var tab = ev.target.closest('.srs-tab[data-view]');
        if (!tab) return;
        ui.activeView = tab.getAttribute('data-view');
        render();
      });
    }

    // Delegated clicks inside main mount
    var mount = document.getElementById('srsMainMount');
    if (mount) {
      mount.addEventListener('click', function (ev) {
        // Undo last rating button in queue toolbar
        var undoBtn = ev.target.closest('[data-undo-last]');
        if (undoBtn) {
          performLastUndo();
          return;
        }

        // Rating button
        var rateBtn = ev.target.closest('[data-rate-id]');
        if (rateBtn) {
          handleRateTopic(rateBtn.getAttribute('data-rate-id'), rateBtn.getAttribute('data-rating'));
          return;
        }

        // Toggle error log
        var errBtn = ev.target.closest('[data-toggle-error]');
        if (errBtn) {
          var tid = errBtn.getAttribute('data-toggle-error');
          var t = state.topics.find(function (x) { return x.id === tid; });
          if (t) {
            t.isErrorLogItem = !t.isErrorLogItem;
            saveState();
            render();
            showToast(t.isErrorLogItem ? 'Kırmızı Alarma (Hata Defteri) eklendi.' : 'Kırmızı Alarmdan çıkarıldı.');
          }
          return;
        }

        // Delete topic
        var delBtn = ev.target.closest('[data-delete-topic]');
        if (delBtn) {
          var delId = delBtn.getAttribute('data-delete-topic');
          var target = state.topics.find(function (x) { return x.id === delId; });
          if (target) {
            openModal('Konuyu Sil', '<p><strong>' + esc(target.title) + '</strong> kartını tekrar listesinden silmek istediğine emin misin?</p>', [
              { label: 'Vazgeç' },
              {
                label: 'Sil',
                variant: 'primary',
                onClick: function () {
                  state.topics = state.topics.filter(function (x) { return x.id !== delId; });
                  saveState();
                  render();
                  showToast('Konu kartı silindi.', { tone: 'warn' });
                }
              }
            ]);
          }
          return;
        }

        // Queue mode button
        var qModeBtn = ev.target.closest('[data-q-mode]');
        if (qModeBtn) {
          ui.queueMode = qModeBtn.getAttribute('data-q-mode');
          render();
          return;
        }

        // Queue course filter button
        var qCourseBtn = ev.target.closest('[data-q-course]');
        if (qCourseBtn) {
          ui.queueCourseFilter = qCourseBtn.getAttribute('data-q-course');
          if (ui.queueCourseFilter !== 'ALL') ui.selectedCourse = ui.queueCourseFilter;
          render();
          return;
        }

        // Jump view button
        var jumpBtn = ev.target.closest('[data-jump-view]');
        if (jumpBtn) {
          ui.activeView = jumpBtn.getAttribute('data-jump-view');
          window.scrollTo({ top: 0, behavior: 'smooth' });
          render();
          return;
        }

        // Sim preset offset button
        var simBtn = ev.target.closest('[data-sim-offset]');
        if (simBtn) {
          ui.simOffsetDays = parseInt(simBtn.getAttribute('data-sim-offset'), 10) || 0;
          render();
          return;
        }

        // Select course (radar row, donut slice, coach tab, mastery row)
        var selEl = ev.target.closest('[data-select-course]');
        if (selEl && !ev.target.closest('input, button:not([data-select-course]), a, label')) {
          var nextCourse = selEl.getAttribute('data-select-course');
          if (nextCourse && COURSE_CATALOG[nextCourse] && nextCourse !== ui.selectedCourse) {
            ui.selectedCourse = nextCourse;
            render();
          }
        }
      });
    }

    // Top utility buttons
    var syncBtn = document.getElementById('btnSyncFromPlanner');
    if (syncBtn) syncBtn.addEventListener('click', handleSyncFromPlanner);

    var expBtn = document.getElementById('btnExportSrs');
    if (expBtn) {
      expBtn.addEventListener('click', function () {
        var blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url;
        a.download = 'rwth-smart-srs-yedek-' + getRealTodayISO() + '.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Smart SRS JSON yedeği indirildi.');
      });
    }

    var impBtn = document.getElementById('btnImportSrs');
    var impInp = document.getElementById('srsImportInput');
    if (impBtn && impInp) {
      impBtn.addEventListener('click', function () { impInp.click(); });
      impInp.addEventListener('change', function () {
        var file = impInp.files && impInp.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function () {
          try {
            var parsed = JSON.parse(String(reader.result || ''));
            state = hydrateState(parsed);
            saveState();
            render();
            showToast('Smart SRS yedeği başarıyla içe aktarıldı.');
          } catch (err) {
            showToast('Geçersiz JSON yedek dosyası.', { tone: 'err' });
          }
          impInp.value = '';
        };
        reader.readAsText(file);
      });
    }

    var resetBtn = document.getElementById('btnResetSrs');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        openModal('Smart SRS Verilerini Sıfırla', '<p>Tüm tekrar geçmişi, özel konular ve ağırlık ayarları RWTH WS 2026/27 varsayılanlarına döndürülecek. Devam edilsin mi?</p>', [
          { label: 'Vazgeç' },
          {
            label: 'Varsayılana Sıfırla',
            variant: 'primary',
            onClick: function () {
              state = buildDefaultState();
              ui.simOffsetDays = 0;
              ui.queueMode = 'DUE';
              ui.queueCourseFilter = 'ALL';
              saveState();
              render();
              showToast('Smart SRS varsayılan duruma sıfırlandı.');
            }
          }
        ]);
      });
    }

    // Modal close bindings
    var modalClose = document.getElementById('srsModalClose');
    var modalBackdrop = document.getElementById('srsModal');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', function (ev) {
        if (ev.target === modalBackdrop) closeModal();
      });
    }
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeModal();
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    loadState();
    try {
      var params = new URLSearchParams(window.location.search);
      var reqCourse = String(params.get('course') || '').toUpperCase();
      if (reqCourse && COURSE_CATALOG[reqCourse]) {
        ui.selectedCourse = reqCourse;
        ui.queueCourseFilter = reqCourse;
        ui.queueMode = 'DUE';
      }
    } catch (e) {}
    initGlobalEvents();
    render();
  });
})();
