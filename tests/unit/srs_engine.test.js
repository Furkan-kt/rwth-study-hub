/* ============================================================================
   UNIT TESTS — srs/engine.js (SmartSRSEngine)
   Dual-mode:
     1) Node.js:   node --test tests/unit/srs_engine.test.js
     2) Browser:   loaded via tests/runner.html (window.RWTH_TEST_HARNESS)
   ============================================================================ */
(function (root) {
  'use strict';

  var isNode = typeof module === 'object' && module.exports && typeof require === 'function';
  var Engine;
  var describeFn;
  var testFn;
  var assert;

  if (isNode) {
    var nodeTest = require('node:test');
    assert = require('node:assert/strict');
    Engine = require('../../srs/engine.js');
    describeFn = nodeTest.describe;
    testFn = nodeTest.test;
  } else {
    Engine = root.SmartSRSEngine;
    var h = root.RWTH_TEST_HARNESS;
    describeFn = h.describe;
    testFn = h.test;
    assert = h.assert;
  }

  function makeSampleCourses() {
    return [
      { id: 'MMET', name: 'MMET', shortName: 'MMET', examDate: '2027-02-10', difficultyMultiplier: 1.25, masteryScore: 0.45, baseIntervals: [1, 2, 5, 11, 22] },
      { id: 'INFO1', name: 'INFO 1', shortName: 'İNFO 1', examDate: '2027-02-11', difficultyMultiplier: 1.0, masteryScore: 0.50, baseIntervals: [1, 4, 9, 18, 30] },
      { id: 'ET1', name: 'ET 1', shortName: 'ET 1', examDate: '2027-02-17', difficultyMultiplier: 1.1, masteryScore: 0.55, baseIntervals: [1, 3, 7, 15, 28] },
      { id: 'HOMA3', name: 'HÖMA 3', shortName: 'HÖMA 3', examDate: '2027-02-22', difficultyMultiplier: 1.2, masteryScore: 0.50, baseIntervals: [1, 2, 5, 10, 21] },
      { id: 'ET3', name: 'ET 3', shortName: 'ET 3', examDate: '2027-03-17', difficultyMultiplier: 1.3, masteryScore: 0.48, baseIntervals: [1, 2, 6, 13, 25] }
    ];
  }

  describeFn('SmartSRSEngine — Date Helpers', function () {
    testFn('toISODate and parseISODate round-trip accurately', function () {
      var d = Engine.parseISODate('2027-02-10');
      assert.equal(Engine.toISODate(d), '2027-02-10');
      assert.equal(Engine.parseISODate('invalid'), null);
    });

    testFn('addDays and diffDays handle month/year rollovers', function () {
      assert.equal(Engine.addDays('2026-12-30', 5), '2027-01-04');
      assert.equal(Engine.diffDays('2026-12-30', '2027-01-04'), 5);
      assert.equal(Engine.diffDays('2027-01-04', '2026-12-30'), -5);
    });
  });

  describeFn('SmartSRSEngine — Phase & Dynamic Weighting', function () {
    testFn('getPhaseInfo classifies all 5 study phases cleanly', function () {
      assert.equal(Engine.getPhaseInfo(-1).id, 'COMPLETED');
      assert.equal(Engine.getPhaseInfo(0).id, 'FINAL_SPRINT');
      assert.equal(Engine.getPhaseInfo(3).id, 'FINAL_SPRINT');
      assert.equal(Engine.getPhaseInfo(4).id, 'CRUNCH');
      assert.equal(Engine.getPhaseInfo(14).id, 'CRUNCH');
      assert.equal(Engine.getPhaseInfo(15).id, 'INTENSIVE');
      assert.equal(Engine.getPhaseInfo(30).id, 'INTENSIVE');
      assert.equal(Engine.getPhaseInfo(31).id, 'FOUNDATION');
    });

    testFn('active course weights always sum to 100.0%', function () {
      var res = Engine.calculateDynamicWeights(makeSampleCourses(), '2026-12-06', { weeklyHours: 24 });
      var sum = res.courses.reduce(function (acc, c) { return acc + c.weightPercent; }, 0);
      assert.ok(Math.abs(sum - 100.0) < 0.05, 'Expected sum ~100.0, got ' + sum);
      assert.equal(res.totalBlocks2h, 12);
    });

    testFn('5% Starvation Guard protects distant courses outside Final Sprint', function () {
      var courses = [
        { id: 'MMET', name: 'MMET', examDate: '2027-01-10', difficultyMultiplier: 1.5, masteryScore: 0.2 },
        { id: 'ET3', name: 'ET3', examDate: '2027-09-10', difficultyMultiplier: 0.8, masteryScore: 0.9 }
      ];
      var res = Engine.calculateDynamicWeights(courses, '2027-01-04', { weeklyHours: 24 });
      var et3 = res.courses.find(function (c) { return c.courseId === 'ET3'; });
      assert.equal(res.hasFinalSprint, false);
      assert.equal(res.starvationGuardApplied, true);
      assert.ok(et3.weightPercent >= 5.0, 'Distant course must stay >= 5%, got ' + et3.weightPercent);
    });

    testFn('Starvation Guard relaxes when a course enters Final Sprint (D <= 3)', function () {
      var courses = [
        { id: 'MMET', name: 'MMET', examDate: '2027-02-10', difficultyMultiplier: 1.5, masteryScore: 0.2 },
        { id: 'ET3', name: 'ET3', examDate: '2027-09-10', difficultyMultiplier: 0.8, masteryScore: 0.95 }
      ];
      var res = Engine.calculateDynamicWeights(courses, '2027-02-08', { weeklyHours: 24 });
      var et3 = res.courses.find(function (c) { return c.courseId === 'ET3'; });
      assert.equal(res.hasFinalSprint, true);
      assert.equal(res.starvationGuardApplied, false);
      assert.ok(et3.weightPercent < 5.0, 'Expected Final Sprint to relax floor, got ' + et3.weightPercent);
    });

    testFn('completed exams receive 0% weight and redistribute load to remaining active courses', function () {
      var res = Engine.calculateDynamicWeights(makeSampleCourses(), '2027-02-15', { weeklyHours: 24 });
      var mmet = res.courses.find(function (c) { return c.courseId === 'MMET'; });
      var info1 = res.courses.find(function (c) { return c.courseId === 'INFO1'; });
      assert.equal(mmet.phase, 'COMPLETED');
      assert.equal(mmet.weightPercent, 0);
      assert.equal(info1.phase, 'COMPLETED');
      assert.equal(info1.weightPercent, 0);
      var activeSum = res.courses.reduce(function (acc, c) { return acc + c.weightPercent; }, 0);
      assert.ok(Math.abs(activeSum - 100.0) < 0.05, 'Remaining active courses must sum to 100%');
    });
  });

  describeFn('SmartSRSEngine — FSRS Retrievability & Review Scheduling', function () {
    testFn('computeRetrievability decays monotonically with elapsed time and stays in [0.05, 1.0]', function () {
      var item = { id: 't1', courseId: 'ET3', lastReviewedAt: '2026-12-01', nextReviewAt: '2026-12-06', intervalDays: 5, easeFactor: 2.0, stability: 12 };
      var r0 = Engine.computeRetrievability(item, '2026-12-01');
      var r5 = Engine.computeRetrievability(item, '2026-12-06');
      var r60 = Engine.computeRetrievability(item, '2027-01-30');
      assert.equal(r0, 1.0);
      assert.ok(r5 < r0 && r5 > 0.5, 'Expected moderate decay after 5 days, got ' + r5);
      assert.ok(r60 >= 0.05 && r60 < r5, 'Expected bounded floor decay, got ' + r60);
    });

    testFn('previewRatingIntervals enforces AGAIN <= HARD < GOOD < EASY progression', function () {
      var item = { id: 't2', courseId: 'HOMA3', intervalDays: 5, easeFactor: 2.0, repetitionCount: 2 };
      var p = Engine.previewRatingIntervals(item, { baseIntervals: [1, 2, 5, 10, 21] });
      assert.equal(p.AGAIN, 1);
      assert.ok(p.HARD >= p.AGAIN, 'HARD >= AGAIN');
      assert.ok(p.GOOD > p.HARD, 'GOOD > HARD');
      assert.ok(p.EASY > p.GOOD, 'EASY > GOOD');
    });

    testFn('scheduleNextReview handles AGAIN (Error Log + reset) and GOOD (clears Error Log + advances)', function () {
      var baseItem = {
        id: 't3',
        courseId: 'ET3',
        title: 'Laplace ROC',
        lastReviewedAt: '2026-12-01',
        nextReviewAt: '2026-12-06',
        intervalDays: 5,
        easeFactor: 2.0,
        stability: 14,
        repetitionCount: 2,
        isErrorLogItem: false
      };
      var again = Engine.scheduleNextReview(baseItem, 'AGAIN', { baseIntervals: [1, 2, 6, 13, 25] }, '2026-12-06');
      assert.equal(again.updatedItem.intervalDays, 1);
      assert.equal(again.updatedItem.repetitionCount, 0);
      assert.equal(again.updatedItem.isErrorLogItem, true);
      assert.equal(again.updatedItem.nextReviewAt, '2026-12-07');
      assert.ok(again.updatedItem.easeFactor < baseItem.easeFactor);

      var good = Engine.scheduleNextReview(again.updatedItem, 'GOOD', { baseIntervals: [1, 2, 6, 13, 25] }, '2026-12-07');
      assert.equal(good.updatedItem.isErrorLogItem, false);
      assert.equal(good.updatedItem.repetitionCount, 1);
      assert.ok(good.updatedItem.intervalDays >= 2);
      assert.equal(good.updatedItem.lastReviewedAt, '2026-12-07');
    });
  });

  describeFn('SmartSRSEngine — Interleaving Queue & Hard Constraint Solver', function () {
    testFn('buildInterleavedQueue avoids ET3/MMET collisions and triples when alternatives exist', function () {
      var courses = makeSampleCourses();
      var w = Engine.calculateDynamicWeights(courses, '2026-12-06', { weeklyHours: 24 });
      var items = [
        { id: '1', courseId: 'ET3', title: 'ET3 A', nextReviewAt: '2026-12-05', intervalDays: 3, isErrorLogItem: true },
        { id: '2', courseId: 'MMET', title: 'MMET A', nextReviewAt: '2026-12-05', intervalDays: 3, isErrorLogItem: true },
        { id: '3', courseId: 'HOMA3', title: 'HOMA A', nextReviewAt: '2026-12-05', intervalDays: 3, isErrorLogItem: true },
        { id: '4', courseId: 'ET3', title: 'ET3 B', nextReviewAt: '2026-12-06', intervalDays: 2, isErrorLogItem: false },
        { id: '5', courseId: 'INFO1', title: 'INFO A', nextReviewAt: '2026-12-06', intervalDays: 2, isErrorLogItem: false },
        { id: '6', courseId: 'ET1', title: 'ET1 A', nextReviewAt: '2026-12-06', intervalDays: 2, isErrorLogItem: false }
      ];
      var q = Engine.buildInterleavedQueue(items, w, '2026-12-06', { mode: 'DUE' });
      assert.equal(q.entries.length, 6);
      for (var i = 1; i < q.entries.length; i++) {
        var prev = q.entries[i - 1].item.courseId;
        var cur = q.entries[i].item.courseId;
        assert.ok(!((prev === 'ET3' && cur === 'MMET') || (prev === 'MMET' && cur === 'ET3')),
          'ET3 and MMET should not be adjacent in interleaved queue');
      }
    });

    testFn('generateWeeklyAllocation satisfies all RWTH hard scheduling rules with Praktikum preservation', function () {
      var courses = makeSampleCourses();
      var catalog = {};
      courses.forEach(function (c) { catalog[c.id] = c; });
      var weights = Engine.calculateDynamicWeights(courses, '2026-12-06', { weeklyHours: 24 });

      var fakePlanner = {
        weeklyBlocks: [
          { gun: 'Salı', saatAraligi: '14:00 - 16:00', ders: 'Praktikum ET', kategori: 'Sabit Lab', sure: 2 },
          { gun: 'Çarşamba', saatAraligi: '14:00 - 16:00', ders: 'Praktikum İnfo', kategori: 'Sabit Lab', sure: 2 },
          { gun: 'Pazar', saatAraligi: 'Tam Gün', ders: 'BOŞ GÜN / TAMPON GÜN', kategori: 'Boş / Tampon Gün', sure: 0 }
        ]
      };
      var constraints = Engine.inspectPlannerConstraints(fakePlanner);
      assert.equal(constraints.restDay, 'Pazar');
      assert.equal(constraints.preservedBlocks.length, 3);

      var alloc = Engine.generateWeeklyAllocation(weights, catalog, {
        restDay: constraints.restDay,
        preservedBlocks: constraints.preservedBlocks,
        weeklyHours: 24
      });

      assert.equal(alloc.rulesVerified.homaMonWed, true, 'HÖMA 3 must only be on Pazartesi/Salı/Çarşamba');
      assert.equal(alloc.rulesVerified.et3NotMmet, true, 'ET3 and MMET must never share a day');
      assert.equal(alloc.rulesVerified.maxTwoPerDay, true, 'Max 2 normal courses per day');
      assert.equal(alloc.rulesVerified.restDayPreserved, true, 'Rest day must have 0 study blocks');
      assert.equal(alloc.rulesVerified.allPlaced, true, 'All blocks must be placed');
      assert.equal(alloc.rulesVerified.allOk, true, 'All hard scheduling constraints must pass');
      assert.ok(alloc.blocks.length >= 8, 'Expected populated weekly study blocks');
    });
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
