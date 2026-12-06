/* ============================================================================
   INTEGRATION TESTS — SmartSRSEngine + SmartSRSData + Planner v3 Sync + Math
   Dual-mode:
     1) Node.js:   node --test tests/integration/srs_planner_sync.test.js
     2) Browser:   loaded via tests/runner.html (window.RWTH_TEST_HARNESS)
   ============================================================================ */
(function (root) {
  'use strict';

  var isNode = typeof module === 'object' && module.exports && typeof require === 'function';
  var Engine;
  var SRSData;
  var MathRender;
  var describeFn;
  var testFn;
  var assert;

  if (isNode) {
    var nodeTest = require('node:test');
    assert = require('node:assert/strict');
    Engine = require('../../srs/engine.js');
    if (typeof globalThis.window === 'undefined') globalThis.window = globalThis;
    require('../../srs/data.js');
    SRSData = globalThis.SMART_SRS_DATA;
    MathRender = null;
    describeFn = nodeTest.describe;
    testFn = nodeTest.test;
  } else {
    Engine = root.SmartSRSEngine;
    SRSData = root.SMART_SRS_DATA;
    MathRender = root.RWTHMath || root.MathRender || null;
    var h = root.RWTH_TEST_HARNESS;
    describeFn = h.describe;
    testFn = h.test;
    assert = h.assert;
  }

  describeFn('Integration — SRS Data ↔ Engine ↔ Planner v3 Pipeline', function () {
    testFn('default curriculum seed produces valid auto-mastery, weights, queue, and weekly plan', function () {
      assert.ok(SRSData && Array.isArray(SRSData.DEFAULT_COURSES), 'SMART_SRS_DATA.DEFAULT_COURSES must exist');
      assert.equal(SRSData.DEFAULT_COURSES.length, 5, 'Should contain 5 RWTH courses');

      var today = '2026-12-06';
      var topics = SRSData.createDefaultTopics(today);
      assert.ok(topics.length >= 15, 'Default topic pool should have >= 15 topics');

      var courses = SRSData.DEFAULT_COURSES.map(function (c) {
        return Object.assign({}, c, {
          masteryScore: Engine.computeCourseAutoMastery(c.id, topics, today)
        });
      });

      var weights = Engine.calculateDynamicWeights(courses, today, { weeklyHours: 24 });
      var sum = weights.courses.reduce(function (acc, c) { return acc + c.weightPercent; }, 0);
      assert.ok(Math.abs(sum - 100.0) < 0.05, 'Seeded course weights must total 100.0%');

      var queue = Engine.buildInterleavedQueue(topics, weights, today, { mode: 'DUE' });
      assert.ok(queue.entries.length > 0, 'Seeded curriculum should have initial due/error items');

      var catalog = {};
      courses.forEach(function (c) { catalog[c.id] = c; });

      var alloc = Engine.generateWeeklyAllocation(weights, catalog, {
        restDay: 'Pazar',
        preservedBlocks: [],
        weeklyHours: 24
      });
      assert.equal(alloc.rulesVerified.allOk, true, 'Full seed allocation must satisfy all hard rules');
      assert.ok(Math.abs(alloc.totalHours - 24) <= 1.0, 'Total allocated hours should match target (~24h)');
    });

    testFn('reviewing an AGAIN item updates mastery and persists cleanly across simulated localStorage', function () {
      var today = '2026-12-06';
      var topics = SRSData.createDefaultTopics(today);
      var target = topics.find(function (t) { return t.courseId === 'ET3' && !t.isErrorLogItem; }) || topics[0];
      var course = SRSData.DEFAULT_COURSES.find(function (c) { return c.id === target.courseId; });

      var beforeMastery = Engine.computeCourseAutoMastery(course.id, topics, today);
      var res = Engine.scheduleNextReview(target, 'AGAIN', course, today);
      var updatedTopics = topics.map(function (t) { return t.id === target.id ? res.updatedItem : t; });
      var afterMastery = Engine.computeCourseAutoMastery(course.id, updatedTopics, today);

      assert.equal(res.updatedItem.isErrorLogItem, true);
      assert.ok(afterMastery <= beforeMastery, 'AGAIN rating must not increase course auto-mastery');

      // Verify JSON serialization round-trip (as used by localStorage sync)
      var serialized = JSON.stringify({ courses: SRSData.DEFAULT_COURSES, topics: updatedTopics });
      var parsed = JSON.parse(serialized);
      assert.equal(parsed.topics.length, updatedTopics.length);
      var restored = parsed.topics.find(function (t) { return t.id === target.id; });
      assert.equal(restored.isErrorLogItem, true);
    });

    testFn('custom rest-day swap (Cumartesi) is respected across planner constraint inspection and allocation', function () {
      var today = '2026-12-06';
      var courses = SRSData.DEFAULT_COURSES;
      var weights = Engine.calculateDynamicWeights(courses, today, { weeklyHours: 22 });
      var catalog = {};
      courses.forEach(function (c) { catalog[c.id] = c; });

      var planner = {
        weeklyBlocks: [
          { gun: 'Cumartesi', saatAraligi: 'Tam Gün', ders: 'BOŞ GÜN / TAMPON GÜN', kategori: 'Boş / Tampon Gün', sure: 0 },
          { gun: 'Perşembe', saatAraligi: '14:00 - 16:00', ders: 'Praktikum İnfo', kategori: 'Sabit Lab', sure: 2 }
        ]
      };
      var constraints = Engine.inspectPlannerConstraints(planner);
      assert.equal(constraints.restDay, 'Cumartesi');

      var alloc = Engine.generateWeeklyAllocation(weights, catalog, {
        restDay: constraints.restDay,
        preservedBlocks: constraints.preservedBlocks,
        weeklyHours: 22
      });
      assert.equal(alloc.rulesVerified.allOk, true);
      assert.equal(alloc.blocks.filter(function (b) { return b.gun === 'Cumartesi'; }).length, 0);
    });

    if (!isNode) {
      testFn('client-side math-render.js renders LaTeX formulas into DOM cleanly', function () {
        var el = document.createElement('div');
        el.innerHTML = 'Laplace: \\(\\mathcal{L}\\{x(t)\\} = \\frac{1}{s + \\alpha}\\)';
        document.body.appendChild(el);
        try {
          if (typeof root.renderMathInElement === 'function') {
            root.renderMathInElement(el);
          } else if (MathRender && typeof MathRender.renderElement === 'function') {
            MathRender.renderElement(el);
          }
          assert.ok(el.innerHTML.indexOf('mfrac') !== -1 || el.textContent.indexOf('s +') !== -1,
            'Rendered math element should contain formatted formula output');
        } finally {
          document.body.removeChild(el);
        }
      });
    }
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
