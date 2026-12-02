/* ============================================================================
   RWTH STUDY HUB — SMART SRS & DYNAMIC WEIGHTING ENGINE (srs/engine.js)
   100% Offline • Dual Browser (window.SmartSRSEngine) + Node (module.exports)
   ============================================================================ */

/**
 * @typedef {'INFO1' | 'ET1' | 'ET3' | 'HOMA3' | 'MMET'} CourseId
 * @typedef {'AGAIN' | 'HARD' | 'GOOD' | 'EASY'} ReviewRating
 * @typedef {'FOUNDATION' | 'INTENSIVE' | 'CRUNCH' | 'FINAL_SPRINT' | 'COMPLETED'} StudyPhase
 *
 * @typedef {Object} CourseConfig
 * @property {CourseId} id
 * @property {string} name
 * @property {string} shortName
 * @property {string} examDate            // ISO YYYY-MM-DD
 * @property {number} difficultyMultiplier // C_i
 * @property {number[]} baseIntervals      // e.g. [1, 2, 5, 10, 21]
 * @property {string} recommendedStrategy
 * @property {number} masteryScore         // 0.0 - 1.0
 * @property {boolean} [autoMastery]       // compute M_i from topic items when true
 * @property {number} [currentWeightPercent]
 *
 * @typedef {Object} TopicReviewItem
 * @property {string} id
 * @property {CourseId} courseId
 * @property {string} title
 * @property {string} [moduleTag]
 * @property {string|null} lastReviewedAt  // ISO YYYY-MM-DD
 * @property {string} nextReviewAt         // ISO YYYY-MM-DD
 * @property {number} intervalDays
 * @property {number} easeFactor           // default 2.0
 * @property {number} stability            // S in R(t) = e^(-t/S)
 * @property {number} repetitionCount
 * @property {boolean} isErrorLogItem
 * @property {string} [notes]
 * @property {string} [portalHref]
 * @property {string} [portalLabel]
 *
 * @typedef {Object} StudySessionRecommendation
 * @property {string} date
 * @property {CourseId} courseId
 * @property {number} allocatedMinutes
 * @property {StudyPhase} phase
 * @property {TopicReviewItem[]} dueTopics
 * @property {string} tacticTip
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SmartSRSEngine = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DAY_MS = 86400000;
  var DEFAULT_ALPHA = 10;
  var STARVATION_FLOOR_PERCENT = 5;

  var PHASE_META = {
    FOUNDATION: {
      id: 'FOUNDATION',
      label: 'Dönem İçi',
      multiplier: 1.0,
      badgeClass: 'phase-foundation',
      summary: 'Düzenli SRS tekrarları + yeni konu öğrenimi + haftalık Übung/KGÜ ritmi.'
    },
    INTENSIVE: {
      id: 'INTENSIVE',
      label: 'Yoğunlaşma',
      multiplier: 1.5,
      badgeClass: 'phase-intensive',
      summary: 'Altklausur başlangıcı, zayıf konulara odaklanma ve aktif geri çağırma yoğunluğu.'
    },
    CRUNCH: {
      id: 'CRUNCH',
      label: 'Kritik Kamp',
      multiplier: 2.5,
      badgeClass: 'phase-crunch',
      summary: 'Süre tutarak çıkmış sınav simülasyonu, yalnızca yüksek getirili tekrarlar ve hız.'
    },
    FINAL_SPRINT: {
      id: 'FINAL_SPRINT',
      label: 'Son Düzlük',
      multiplier: 3.0,
      badgeClass: 'phase-sprint',
      summary: 'Yeni konu öğrenimi kilitli! Yalnızca Kırmızı Alarm (Error Log), formül ve uyku koruması.'
    },
    COMPLETED: {
      id: 'COMPLETED',
      label: 'Tamamlandı',
      multiplier: 0,
      badgeClass: 'phase-done',
      summary: 'Sınav tarihi geçti — kalan çalışma payı diğer aktif sınavlara aktarıldı.'
    }
  };

  /* --------------------------------------------------------------------------
     DATE HELPERS (Timezone-safe local YYYY-MM-DD)
     -------------------------------------------------------------------------- */
  function toISODate(dateInput) {
    var d = dateInput instanceof Date ? dateInput : parseISODate(dateInput);
    if (!d || isNaN(d.getTime())) d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function parseISODate(isoStr) {
    if (isoStr instanceof Date) {
      return new Date(isoStr.getFullYear(), isoStr.getMonth(), isoStr.getDate());
    }
    if (!isoStr || typeof isoStr !== 'string') return null;
    var parts = isoStr.slice(0, 10).split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function addDays(isoOrDate, days) {
    var base = parseISODate(isoOrDate) || parseISODate(new Date());
    var next = new Date(base.getFullYear(), base.getMonth(), base.getDate() + Math.round(days));
    return toISODate(next);
  }

  function diffDays(fromIsoOrDate, toIsoOrDate) {
    var a = parseISODate(fromIsoOrDate);
    var b = parseISODate(toIsoOrDate);
    if (!a || !b) return 0;
    return Math.round((b.getTime() - a.getTime()) / DAY_MS);
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  /* --------------------------------------------------------------------------
     1. PHASE & DYNAMIC WEIGHTING ENGINE
     W_i = (alpha / (D_i + 1)) * (1 - M_i + 0.2) * C_i * P_phase(D_i)
     -------------------------------------------------------------------------- */
  function getPhaseInfo(daysUntilExam) {
    if (daysUntilExam < 0) return PHASE_META.COMPLETED;
    if (daysUntilExam <= 3) return PHASE_META.FINAL_SPRINT;
    if (daysUntilExam <= 14) return PHASE_META.CRUNCH;
    if (daysUntilExam <= 30) return PHASE_META.INTENSIVE;
    return PHASE_META.FOUNDATION;
  }

  /**
   * Computes dynamic percentage shares & allocated minutes for all courses.
   * Implements Section 3 formula + 5% Starvation Guard (relaxed if any active course is in Final Sprint D <= 3).
   *
   * @param {CourseConfig[]} courses
   * @param {Date|string} todayInput
   * @param {{ alpha?: number, weeklyHours?: number }} [options]
   */
  function calculateDynamicWeights(courses, todayInput, options) {
    var opts = options || {};
    var alpha = typeof opts.alpha === 'number' && opts.alpha > 0 ? opts.alpha : DEFAULT_ALPHA;
    var weeklyHours = typeof opts.weeklyHours === 'number' && opts.weeklyHours > 0 ? opts.weeklyHours : 24;
    var today = parseISODate(todayInput) || parseISODate(new Date());

    var rows = (courses || []).map(function (c) {
      var d = diffDays(today, c.examDate);
      var phaseInfo = getPhaseInfo(d);
      var mastery = clamp(typeof c.masteryScore === 'number' ? c.masteryScore : 0.5, 0, 1);
      var ci = typeof c.difficultyMultiplier === 'number' && c.difficultyMultiplier > 0 ? c.difficultyMultiplier : 1.0;

      var urgencyFactor = d < 0 ? 0 : (alpha / (d + 1));
      var masteryGap = 1 - mastery + 0.2;
      var rawWeight = d < 0 ? 0 : (urgencyFactor * masteryGap * ci * phaseInfo.multiplier);

      return {
        courseId: c.id,
        name: c.name,
        shortName: c.shortName || c.id,
        examDate: c.examDate,
        daysUntilExam: d,
        phase: phaseInfo.id,
        phaseLabel: phaseInfo.label,
        phaseBadgeClass: phaseInfo.badgeClass,
        phaseMultiplier: phaseInfo.multiplier,
        phaseSummary: phaseInfo.summary,
        masteryScore: mastery,
        difficultyMultiplier: ci,
        urgencyFactor: urgencyFactor,
        masteryGap: masteryGap,
        rawWeight: rawWeight,
        rawSharePercent: 0,
        weightPercent: 0,
        starvationGuarded: false,
        allocatedHoursWeek: 0,
        allocatedMinutesWeek: 0,
        allocatedMinutesDay: 0,
        recommendedBlocks2h: 0
      };
    });

    var activeRows = rows.filter(function (r) { return r.daysUntilExam >= 0; });
    var totalRaw = activeRows.reduce(function (acc, r) { return acc + r.rawWeight; }, 0);

    if (activeRows.length === 0 || totalRaw <= 0) {
      return {
        todayISO: toISODate(today),
        alpha: alpha,
        weeklyHours: weeklyHours,
        hasFinalSprint: false,
        starvationGuardApplied: false,
        courses: rows
      };
    }

    activeRows.forEach(function (r) {
      r.rawSharePercent = (r.rawWeight / totalRaw) * 100;
      r.weightPercent = r.rawSharePercent;
    });

    // Starvation Guard: Keep every active course >= 5% unless another active course is in Final Sprint (D <= 3)
    var hasFinalSprint = activeRows.some(function (r) { return r.daysUntilExam >= 0 && r.daysUntilExam <= 3; });
    var starvationGuardApplied = false;

    if (!hasFinalSprint && activeRows.length > 1) {
      var floor = Math.min(STARVATION_FLOOR_PERCENT, 100 / activeRows.length);
      var locked = new Set();
      var guardLoop = 0;

      while (guardLoop < activeRows.length + 2) {
        guardLoop++;
        var newlyLocked = false;
        activeRows.forEach(function (r) {
          if (!locked.has(r.courseId) && r.weightPercent < floor) {
            locked.add(r.courseId);
            r.weightPercent = floor;
            r.starvationGuarded = true;
            starvationGuardApplied = true;
            newlyLocked = true;
          }
        });
        if (!newlyLocked) break;

        var lockedTotal = locked.size * floor;
        var remainingPercent = Math.max(0, 100 - lockedTotal);
        var freeRows = activeRows.filter(function (r) { return !locked.has(r.courseId); });
        var freeRawSum = freeRows.reduce(function (acc, r) { return acc + r.rawWeight; }, 0);
        if (freeRows.length === 0 || freeRawSum <= 0) break;

        freeRows.forEach(function (r) {
          r.weightPercent = (r.rawWeight / freeRawSum) * remainingPercent;
        });
      }
    }

    // Round neatly to 1 decimal while preserving exact 100.0 sum
    var sumRounded = 0;
    activeRows.forEach(function (r) {
      r.weightPercent = Math.round(r.weightPercent * 10) / 10;
      sumRounded += r.weightPercent;
    });
    var drift = Math.round((100 - sumRounded) * 10) / 10;
    if (Math.abs(drift) >= 0.1 && activeRows.length > 0) {
      var maxRow = activeRows.reduce(function (best, cur) {
        return cur.weightPercent > best.weightPercent ? cur : best;
      }, activeRows[0]);
      maxRow.weightPercent = Math.round((maxRow.weightPercent + drift) * 10) / 10;
    }

    // Convert percentages to weekly hours, minutes, and 2-hour RWTH blocks (using Largest Remainder Method)
    var totalBlocks = Math.max(activeRows.length, Math.round(weeklyHours / 2));
    var blockQuotas = activeRows.map(function (r) {
      var exact = (r.weightPercent / 100) * totalBlocks;
      var floorBlk = Math.floor(exact);
      return { row: r, floorBlk: floorBlk, rem: exact - floorBlk };
    });

    // Ensure every starvation-guarded or active course (outside final sprint) gets at least 1 block if totalBlocks allows
    if (!hasFinalSprint && totalBlocks >= activeRows.length) {
      blockQuotas.forEach(function (q) {
        if (q.floorBlk === 0) {
          q.floorBlk = 1;
          q.rem = -1;
        }
      });
    }

    var assignedBlocks = blockQuotas.reduce(function (acc, q) { return acc + q.floorBlk; }, 0);
    if (assignedBlocks < totalBlocks) {
      blockQuotas
        .slice()
        .sort(function (a, b) { return b.rem - a.rem || b.row.weightPercent - a.row.weightPercent; })
        .slice(0, totalBlocks - assignedBlocks)
        .forEach(function (q) { q.floorBlk += 1; });
    } else if (assignedBlocks > totalBlocks) {
      blockQuotas
        .slice()
        .sort(function (a, b) { return a.rem - b.rem; })
        .forEach(function (q) {
          if (assignedBlocks > totalBlocks && q.floorBlk > 1) {
            q.floorBlk -= 1;
            assignedBlocks -= 1;
          }
        });
    }

    var blockMap = {};
    blockQuotas.forEach(function (q) { blockMap[q.row.courseId] = q.floorBlk; });

    rows.forEach(function (r) {
      if (r.daysUntilExam < 0) return;
      r.allocatedHoursWeek = Math.round((r.weightPercent / 100) * weeklyHours * 10) / 10;
      r.allocatedMinutesWeek = Math.round((r.weightPercent / 100) * weeklyHours * 60);
      r.allocatedMinutesDay = Math.round(r.allocatedMinutesWeek / 6); // 6 active study days (Sunday = buffer)
      r.recommendedBlocks2h = blockMap[r.courseId] || 0;
    });

    return {
      todayISO: toISODate(today),
      alpha: alpha,
      weeklyHours: weeklyHours,
      totalBlocks2h: totalBlocks,
      hasFinalSprint: hasFinalSprint,
      starvationGuardApplied: starvationGuardApplied,
      courses: rows
    };
  }

  /* --------------------------------------------------------------------------
     2. EBBINGHAUS / FSRS RETRIEVABILITY R(t) = e^(-t/S)
     -------------------------------------------------------------------------- */
  function estimateStability(item) {
    if (item && typeof item.stability === 'number' && item.stability > 0) {
      return item.stability;
    }
    var interval = Math.max(1, Number(item && item.intervalDays) || 1);
    var ease = clamp(Number(item && item.easeFactor) || 2.0, 1.3, 3.0);
    // Calibrated so at t = intervalDays, R(t) sits near ~0.78 - 0.85 (desirable difficulty window)
    return Math.max(1.2, interval * (2.6 + (ease - 1.3) * 1.1));
  }

  /**
   * Computes live recall probability R(t) = exp(-t / S) in [0, 1].
   * @param {TopicReviewItem} item
   * @param {Date|string} todayInput
   */
  function computeRetrievability(item, todayInput) {
    var today = parseISODate(todayInput) || parseISODate(new Date());
    var S = estimateStability(item);
    var elapsed;
    if (item.lastReviewedAt) {
      elapsed = Math.max(0, diffDays(item.lastReviewedAt, today));
    } else {
      // Never formally reviewed yet: infer elapsed days from nextReviewAt and intervalDays
      var overdue = diffDays(item.nextReviewAt, today);
      elapsed = Math.max(0.5, (Number(item.intervalDays) || 1) + overdue);
    }
    var r = Math.exp(-elapsed / S);
    return clamp(r, 0.05, 1.0);
  }

  function computeCourseAutoMastery(courseId, topics, todayInput) {
    var list = (topics || []).filter(function (t) { return t.courseId === courseId; });
    if (!list.length) return 0.45;
    var sum = 0;
    list.forEach(function (item) {
      var r = computeRetrievability(item, todayInput);
      var repBonus = Math.min(0.28, (Number(item.repetitionCount) || 0) * 0.055);
      var errorPenalty = item.isErrorLogItem ? 0.22 : 0;
      var itemScore = clamp(r * 0.72 + repBonus - errorPenalty, 0.08, 0.98);
      sum += itemScore;
    });
    return Math.round((sum / list.length) * 100) / 100;
  }

  /* --------------------------------------------------------------------------
     3. SRS RATING & NEXT REVIEW SCHEDULER (Section 4)
     AGAIN (1d + Error Log), HARD (×1.2), GOOD (×2.0 / Base Step), EASY (×2.5)
     -------------------------------------------------------------------------- */
  function previewRatingIntervals(item, courseConfig) {
    var curInterval = Math.max(1, Number(item.intervalDays) || 1);
    var base = (courseConfig && Array.isArray(courseConfig.baseIntervals) && courseConfig.baseIntervals.length)
      ? courseConfig.baseIntervals
      : [1, 3, 7, 14, 30];
    var rep = Math.max(0, Number(item.repetitionCount) || 0);

    var againDays = 1;
    var hardDays = Math.max(1, Math.round(curInterval * 1.2));
    if (hardDays === curInterval && curInterval >= 2) hardDays = curInterval + 1;

    var goodDays;
    if (rep < base.length && base[rep] > curInterval) {
      goodDays = base[rep];
    } else if (rep + 1 < base.length && base[rep + 1] > curInterval) {
      goodDays = base[rep + 1];
    } else {
      goodDays = Math.max(curInterval + 1, Math.round(curInterval * 2.0));
    }

    var easyBase = Math.max(curInterval, base[0] || 1);
    var easyDays = Math.max(goodDays + 1, Math.round(easyBase * 2.5));

    return {
      AGAIN: againDays,
      HARD: hardDays,
      GOOD: goodDays,
      EASY: easyDays
    };
  }

  /**
   * Updates a TopicReviewItem based on user rating (AGAIN | HARD | GOOD | EASY).
   * Returns { updatedItem, masteryDelta, nextIntervalDays }.
   *
   * @param {TopicReviewItem} item
   * @param {ReviewRating} rating
   * @param {CourseConfig} [courseConfig]
   * @param {Date|string} [todayInput]
   */
  function scheduleNextReview(item, rating, courseConfig, todayInput) {
    var todayISO = toISODate(todayInput || new Date());
    var intervals = previewRatingIntervals(item, courseConfig);
    var curEase = clamp(Number(item.easeFactor) || 2.0, 1.3, 3.0);
    var curRep = Math.max(0, Number(item.repetitionCount) || 0);
    var nextInterval = intervals[rating] || intervals.GOOD;

    var nextEase = curEase;
    var nextRep = curRep;
    var nextErrorLog = !!item.isErrorLogItem;
    var masteryDelta = 0;

    if (rating === 'AGAIN') {
      nextInterval = 1;
      nextRep = 0;
      nextEase = clamp(curEase - 0.2, 1.3, 3.0);
      nextErrorLog = true;
      masteryDelta = -0.10;
    } else if (rating === 'HARD') {
      nextRep = curRep + 1;
      nextEase = clamp(curEase - 0.08, 1.3, 3.0);
      masteryDelta = -0.01;
    } else if (rating === 'GOOD') {
      nextRep = curRep + 1;
      nextEase = clamp(curEase + 0.02, 1.3, 3.0);
      nextErrorLog = false;
      masteryDelta = 0.06;
    } else if (rating === 'EASY') {
      nextRep = curRep + 1;
      nextEase = clamp(curEase + 0.15, 1.3, 3.0);
      nextErrorLog = false;
      masteryDelta = 0.11;
    }

    var nextStability = Math.round(
      Math.max(1.2, nextInterval * (rating === 'AGAIN' ? 1.8 : (2.6 + (nextEase - 1.3) * 1.15))) * 10
    ) / 10;

    var updatedItem = Object.assign({}, item, {
      lastReviewedAt: todayISO,
      nextReviewAt: addDays(todayISO, nextInterval),
      intervalDays: nextInterval,
      easeFactor: Math.round(nextEase * 100) / 100,
      stability: nextStability,
      repetitionCount: nextRep,
      isErrorLogItem: nextErrorLog
    });

    return {
      updatedItem: updatedItem,
      masteryDelta: masteryDelta,
      nextIntervalDays: nextInterval
    };
  }

  /* --------------------------------------------------------------------------
     4. INTERLEAVING QUEUE BUILDER (Robert Bjork + ET3 != MMET Interference Guard)
     Ensures <= 2 consecutive items of the same course & separates ET3/MMET
     -------------------------------------------------------------------------- */
  function buildInterleavedQueue(items, weightResult, todayInput, filterOpts) {
    var opts = filterOpts || {};
    var todayISO = toISODate(todayInput || new Date());
    var weightMap = {};
    var phaseMap = {};
    ((weightResult && weightResult.courses) || []).forEach(function (w) {
      weightMap[w.courseId] = w.weightPercent || 0;
      phaseMap[w.courseId] = w.phase || 'FOUNDATION';
    });

    var filtered = (items || []).filter(function (item) {
      if (opts.courseId && opts.courseId !== 'ALL' && item.courseId !== opts.courseId) return false;
      var dueDiff = diffDays(todayISO, item.nextReviewAt); // <= 0 means due today or overdue
      var isDue = dueDiff <= 0;
      if (opts.mode === 'DUE') return isDue || item.isErrorLogItem;
      if (opts.mode === 'ERROR') return !!item.isErrorLogItem;
      return true;
    });

    var scored = filtered.map(function (item) {
      var dueDiff = diffDays(todayISO, item.nextReviewAt);
      var overdueDays = dueDiff < 0 ? Math.abs(dueDiff) : 0;
      var isDue = dueDiff <= 0;
      var retrievability = computeRetrievability(item, todayISO);
      var courseWeight = weightMap[item.courseId] || 15;
      var phase = phaseMap[item.courseId] || 'FOUNDATION';

      var priority = 0;
      if (item.isErrorLogItem) priority += 55;
      if (isDue) priority += 35 + Math.min(40, overdueDays * 8);
      else priority -= Math.min(30, dueDiff * 3);
      priority += (1 - retrievability) * 32;
      priority += courseWeight * 0.55;
      if (phase === 'FINAL_SPRINT') priority += 28;
      else if (phase === 'CRUNCH') priority += 14;

      return {
        item: item,
        dueDiff: dueDiff,
        overdueDays: overdueDays,
        isDue: isDue,
        retrievability: retrievability,
        priority: priority
      };
    });

    // Sort initially by priority desc
    scored.sort(function (a, b) { return b.priority - a.priority; });

    // Greedy interleaving: max 2 consecutive from same course, avoid ET3 <-> MMET back-to-back
    var pool = scored.slice();
    var result = [];
    var interleavedSwaps = 0;

    while (pool.length > 0) {
      var last1 = result.length >= 1 ? result[result.length - 1].item.courseId : null;
      var last2 = result.length >= 2 ? result[result.length - 2].item.courseId : null;

      var pickedIdx = 0;
      var bestValidIdx = -1;
      var fallbackNonTripleIdx = -1;

      for (var i = 0; i < pool.length; i++) {
        var cid = pool[i].item.courseId;
        var createsTriple = (last1 === cid && last2 === cid);
        var createsEt3MmetClash =
          (last1 === 'ET3' && cid === 'MMET') ||
          (last1 === 'MMET' && cid === 'ET3');
        var repeatsPrev = (last1 === cid);

        if (!createsTriple && !createsEt3MmetClash && !repeatsPrev) {
          bestValidIdx = i;
          break;
        }
        if (fallbackNonTripleIdx === -1 && !createsTriple && !createsEt3MmetClash) {
          fallbackNonTripleIdx = i;
        }
      }

      if (bestValidIdx !== -1) {
        pickedIdx = bestValidIdx;
      } else if (fallbackNonTripleIdx !== -1) {
        pickedIdx = fallbackNonTripleIdx;
      } else {
        // Last resort: avoid triple if possible
        for (var j = 0; j < pool.length; j++) {
          var cj = pool[j].item.courseId;
          if (!(last1 === cj && last2 === cj)) {
            pickedIdx = j;
            break;
          }
        }
      }

      if (pickedIdx > 0) interleavedSwaps++;
      result.push(pool.splice(pickedIdx, 1)[0]);
    }

    return {
      entries: result,
      interleavedSwaps: interleavedSwaps
    };
  }

  /* --------------------------------------------------------------------------
     5. RWTH CONSTRAINT-SAFE WEEKLY BLOCK GENERATOR (For Planlayıcı v3 Sync)
     Hard Rules:
       - Max 2 normal courses per day (+ Praktikum = max 3 total)
       - HÖMA 3 ONLY on Pazartesi, Salı, Çarşamba
       - ET 3 != MMET on the same day
       - Pazar = Boş / Tampon Gün (0 blocks)
       - Praktikum & Sabit Lab blocks preserved verbatim!
     -------------------------------------------------------------------------- */
  var STUDY_DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  var HOMA_ALLOWED_DAYS = ['Pazartesi', 'Salı', 'Çarşamba'];
  var DAY_SLOTS = {
    'Pazartesi': ['09:00 - 11:00', '14:00 - 16:00'],
    'Salı': ['09:00 - 11:00', '11:15 - 13:15'],
    'Çarşamba': ['09:00 - 11:00', '11:30 - 13:30'],
    'Perşembe': ['09:00 - 11:00', '11:30 - 13:30'],
    'Cuma': ['09:00 - 11:00', '11:30 - 13:30'],
    'Cumartesi': ['09:00 - 11:00', '11:30 - 13:30']
  };

  var COURSE_PLANNER_META = {
    MMET: { ders: 'MMET', kategori: 'Alttan Ders' },
    INFO1: { ders: 'İNFO 1', kategori: 'Alttan Ders' },
    ET1: { ders: 'ET 1', kategori: 'Alttan Ders' },
    HOMA3: { ders: 'HÖMA 3', kategori: 'Dönem Dersi' },
    ET3: { ders: 'ET 3', kategori: 'Dönem Dersi' }
  };

  function pickMethodForPhaseAndIndex(phase, idx, totalForCourse) {
    if (phase === 'FINAL_SPRINT') return 'Tekrar yap';
    if (phase === 'CRUNCH') {
      return idx % 2 === 0 ? 'Tekrar yap' : 'KGÜ çöz';
    }
    if (phase === 'INTENSIVE') {
      var seqInt = ['Übung çöz', 'KGÜ çöz', 'Tekrar yap', 'Übung çöz', 'Tekrar yap'];
      return seqInt[idx % seqInt.length];
    }
    if (totalForCourse === 1) return 'Tekrar yap';
    var seqFound = ['Vorlesung çalış', 'Übung çöz', 'KGÜ çöz', 'Tekrar yap'];
    return seqFound[idx % seqFound.length];
  }

  function generateWeeklyAllocation(weightResult, courseCatalogMap) {
    var totalSlots = 12; // 6 study days * 2 normal 2h blocks = 24h non-praktikum capacity in Planlayıcı v3
    var active = (weightResult.courses || []).filter(function (c) { return c.daysUntilExam >= 0; });

    // Allocate exactly 12 blocks proportional to weightPercent, capping HOMA3 at 3 blocks (since HOMA3 only Mon-Wed and max 1-2/day)
    var counts = {};
    var quotas = active.map(function (c) {
      var exact = (c.weightPercent / 100) * totalSlots;
      return { id: c.courseId, weight: c.weightPercent, floor: Math.floor(exact), rem: exact - Math.floor(exact), phase: c.phase };
    });

    if (!weightResult.hasFinalSprint && active.length <= totalSlots) {
      quotas.forEach(function (q) {
        if (q.floor === 0) {
          q.floor = 1;
          q.rem = -1;
        }
      });
    }

    var sumBlocks = quotas.reduce(function (acc, q) { return acc + q.floor; }, 0);
    while (sumBlocks < totalSlots && quotas.length > 0) {
      quotas.sort(function (a, b) { return b.rem - a.rem || b.weight - a.weight; });
      quotas[0].floor += 1;
      quotas[0].rem -= 1;
      sumBlocks += 1;
    }
    while (sumBlocks > totalSlots && quotas.length > 0) {
      quotas.sort(function (a, b) { return a.rem - b.rem; });
      var reduced = false;
      for (var k = 0; k < quotas.length; k++) {
        if (quotas[k].floor > 1) {
          quotas[k].floor -= 1;
          sumBlocks -= 1;
          reduced = true;
          break;
        }
      }
      if (!reduced) break;
    }

    // Cap HOMA3 to at most 4 blocks across Mon-Wed (max 2 per day * 3 days = 6 theoretical, keep <= 4 so ET1/ET3/MMET fit cleanly)
    var homaQ = quotas.find(function (q) { return q.id === 'HOMA3'; });
    if (homaQ && homaQ.floor > 4) {
      var overflow = homaQ.floor - 4;
      homaQ.floor = 4;
      var others = quotas.filter(function (q) { return q.id !== 'HOMA3'; }).sort(function (a, b) { return b.weight - a.weight; });
      for (var o = 0; o < overflow && others.length > 0; o++) {
        others[o % others.length].floor += 1;
      }
    }

    quotas.forEach(function (q) { counts[q.id] = q.floor; });

    // Place blocks onto days obeying ALL 3 hard constraints
    var dayAssignments = {};
    STUDY_DAYS.forEach(function (d) { dayAssignments[d] = []; });

    // Reserve minimum distinct days for ET3 so MMET never starves ET3 out of all 6 days (ET3 != MMET rule)
    var needEt3 = counts.ET3 || 0;
    var needMmet = counts.MMET || 0;
    var minDaysForEt3 = needEt3 > 0 ? Math.ceil(needEt3 / 2) : 0;
    var maxDistinctDaysForMmet = Math.max(1, STUDY_DAYS.length - minDaysForEt3);

    function countDistinctDaysWith(cid) {
      return STUDY_DAYS.filter(function (d) { return dayAssignments[d].indexOf(cid) !== -1; }).length;
    }

    function canPlace(day, cid, allowSameCourseTwice) {
      var list = dayAssignments[day];
      if (list.length >= 2) return false;
      if (cid === 'HOMA3' && HOMA_ALLOWED_DAYS.indexOf(day) === -1) return false;
      if (cid === 'ET3' && list.indexOf('MMET') !== -1) return false;
      if (cid === 'MMET' && list.indexOf('ET3') !== -1) return false;
      if (cid === 'MMET' && list.indexOf('MMET') === -1 && countDistinctDaysWith('MMET') >= maxDistinctDaysForMmet) {
        return false;
      }
      if (!allowSameCourseTwice && list.indexOf(cid) !== -1) return false;
      return true;
    }

    // Placement order: most constrained first (HOMA3 -> MMET -> ET3 -> INFO1 -> ET1)
    var placementOrder = ['HOMA3', 'MMET', 'ET3', 'INFO1', 'ET1'];
    var unplaced = [];

    placementOrder.forEach(function (cid) {
      var need = counts[cid] || 0;
      for (var n = 0; n < need; n++) {
        var candidateDays = cid === 'HOMA3' ? HOMA_ALLOWED_DAYS.slice() : STUDY_DAYS.slice();
        // Prefer days with fewer blocks and spaced apart from previous day of same course
        candidateDays.sort(function (a, b) {
          var la = dayAssignments[a].length;
          var lb = dayAssignments[b].length;
          if (la !== lb) return la - lb;
          var idxA = STUDY_DAYS.indexOf(a);
          var idxB = STUDY_DAYS.indexOf(b);
          return (idxA % 2) - (idxB % 2) || idxA - idxB;
        });

        var placed = false;
        // Pass 1: distinct courses per day (best interleaving!)
        for (var d1 = 0; d1 < candidateDays.length; d1++) {
          if (canPlace(candidateDays[d1], cid, false)) {
            dayAssignments[candidateDays[d1]].push(cid);
            placed = true;
            break;
          }
        }
        // Pass 2: allow 2 blocks of same course on a day (prefer days that already have this course first!)
        if (!placed) {
          var stackDays = candidateDays.slice().sort(function (a, b) {
            var hasA = dayAssignments[a].indexOf(cid) !== -1 ? 0 : 1;
            var hasB = dayAssignments[b].indexOf(cid) !== -1 ? 0 : 1;
            return hasA - hasB || dayAssignments[a].length - dayAssignments[b].length;
          });
          for (var d2 = 0; d2 < stackDays.length; d2++) {
            if (canPlace(stackDays[d2], cid, true)) {
              dayAssignments[stackDays[d2]].push(cid);
              placed = true;
              break;
            }
          }
        }
        if (!placed) unplaced.push(cid);
      }
    });

    // Build structured blocks ready for display or Planlayıcı v3 export
    var courseSeenIndex = {};
    var phaseByCourse = {};
    active.forEach(function (c) { phaseByCourse[c.courseId] = c.phase; });

    var scheduleBlocks = [];
    var blockCounter = 1;
    STUDY_DAYS.forEach(function (day) {
      var list = dayAssignments[day];
      list.forEach(function (cid, slotIdx) {
        var seen = courseSeenIndex[cid] || 0;
        courseSeenIndex[cid] = seen + 1;
        var totalC = counts[cid] || 1;
        var phase = phaseByCourse[cid] || 'FOUNDATION';
        var method = pickMethodForPhaseAndIndex(phase, seen, totalC);
        var meta = COURSE_PLANNER_META[cid] || { ders: cid, kategori: 'Dönem Dersi' };
        var catalogInfo = courseCatalogMap && courseCatalogMap[cid];
        var phaseTag = PHASE_META[phase] ? PHASE_META[phase].label : 'Dönem İçi';
        var tacticShort = catalogInfo ? catalogInfo.shortMethod : 'Aktif Hatırlama';

        scheduleBlocks.push({
          id: 'srs_wb_' + (blockCounter++),
          courseId: cid,
          gun: day,
          saatAraligi: (DAY_SLOTS[day] && DAY_SLOTS[day][slotIdx]) || '14:00 - 16:00',
          ders: meta.ders,
          kategori: meta.kategori,
          metot: method,
          icerik: 'Smart SRS (' + phaseTag + ') — ' + tacticShort,
          sure: 2.0,
          durum: 'Bekliyor',
          not: 'Dinamik Ağırlık Motoru ile oluşturuldu'
        });
      });
    });

    // Verify all hard rules
    var homaOk = scheduleBlocks.every(function (b) {
      return b.courseId !== 'HOMA3' || HOMA_ALLOWED_DAYS.indexOf(b.gun) !== -1;
    });
    var et3MmetOk = STUDY_DAYS.every(function (day) {
      var cids = dayAssignments[day];
      return !(cids.indexOf('ET3') !== -1 && cids.indexOf('MMET') !== -1);
    });
    var maxTwoOk = STUDY_DAYS.every(function (day) {
      return dayAssignments[day].length <= 2;
    });

    return {
      blocks: scheduleBlocks,
      countsByCourse: counts,
      dayAssignments: dayAssignments,
      unplaced: unplaced,
      rulesVerified: {
        homaMonWed: homaOk,
        et3NotMmet: et3MmetOk,
        maxTwoPerDay: maxTwoOk,
        allOk: homaOk && et3MmetOk && maxTwoOk
      }
    };
  }

  return {
    PHASE_META: PHASE_META,
    toISODate: toISODate,
    parseISODate: parseISODate,
    addDays: addDays,
    diffDays: diffDays,
    getPhaseInfo: getPhaseInfo,
    calculateDynamicWeights: calculateDynamicWeights,
    estimateStability: estimateStability,
    computeRetrievability: computeRetrievability,
    computeCourseAutoMastery: computeCourseAutoMastery,
    previewRatingIntervals: previewRatingIntervals,
    scheduleNextReview: scheduleNextReview,
    buildInterleavedQueue: buildInterleavedQueue,
    generateWeeklyAllocation: generateWeeklyAllocation
  };
});
