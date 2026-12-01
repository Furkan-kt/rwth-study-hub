(function () {
  'use strict';

  var THEME_KEY = 'rwth_hub_theme_v1';
  var ICON_SUN = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>';
  var ICON_MOON = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  var ICON_CHEVRON = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';
  var ICON_ARROW = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';

  function safeGet(k, fb) {
    try {
      var v = localStorage.getItem(k);
      return v === null ? fb : v;
    } catch (e) {
      return fb;
    }
  }

  function safeSet(k, v) {
    try {
      localStorage.setItem(k, v);
    } catch (e) {}
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderMathText(str) {
    var s = String(str || '');
    if (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function') {
      return window.RWTHMath.convertHtml(s);
    }
    return s;
  }

  function initTheme() {
    var btn = document.getElementById('themeBtn');
    var isDarkInit = document.documentElement.classList.contains('dark') || safeGet(THEME_KEY, 'light') === 'dark';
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
      if (!ev || ev.key !== THEME_KEY) return;
      var nextDark = ev.newValue === 'dark';
      document.documentElement.classList.toggle('dark', nextDark);
      document.body.classList.toggle('dark', nextDark);
      syncBtn();
    });
  }

  function initStrategies() {
    var data = window.STRATEGY_DATA;
    if (!data || !Array.isArray(data.recipes)) return;

    var tabsEl = document.getElementById('courseTabs');
    var selectWrapEl = document.getElementById('topicSelectWrap');
    var selectEl = document.getElementById('topicSelect');
    var pillsEl = document.getElementById('topicPills');
    var listEl = document.getElementById('recipeList');

    var topicMap = {};
    data.topics.forEach(function (t) {
      topicMap[t.id] = t;
    });

    var courseMap = {};
    data.courses.forEach(function (c) {
      courseMap[c.id] = c;
    });

    var state = {
      course: 'all',
      topic: 'all'
    };

    try {
      var params = new URLSearchParams(window.location.search);
      var qCourse = (params.get('course') || '').toLowerCase();
      if (qCourse === 'et3' || qCourse === 'homa3' || qCourse === 'get1') {
        state.course = qCourse;
      }
      var qTopic = params.get('topic') || '';
      if (qTopic && topicMap[qTopic]) {
        state.topic = qTopic;
      }
    } catch (e) {}

    function countForCourse(courseId) {
      if (courseId === 'all') return data.recipes.length;
      return data.recipes.filter(function (r) { return r.course === courseId; }).length;
    }

    function countForTopic(topicId) {
      return data.recipes.filter(function (r) { return r.topic === topicId; }).length;
    }

    function syncUrl() {
      try {
        var url = new URL(window.location.href);
        if (state.course === 'all') url.searchParams.delete('course');
        else url.searchParams.set('course', state.course);
        if (state.topic === 'all') url.searchParams.delete('topic');
        else url.searchParams.set('topic', state.topic);
        window.history.replaceState(null, '', url.toString());
      } catch (e) {}
    }

    function renderCourseTabs() {
      var order = ['all', 'et3', 'homa3', 'get1'];
      tabsEl.innerHTML = order.map(function (cid) {
        var label = cid === 'all' ? 'Tümü' : courseMap[cid].tabLabel;
        var active = state.course === cid;
        return (
          '<button type="button" role="tab" class="course-tab' + (active ? ' is-active' : '') + '"' +
          ' data-course="' + cid + '" aria-selected="' + (active ? 'true' : 'false') + '">' +
            '<span>' + esc(label) + '</span>' +
            '<span class="tab-count">' + countForCourse(cid) + '</span>' +
          '</button>'
        );
      }).join('');
    }

    function renderTopicFilter() {
      if (state.course === 'all') {
        selectWrapEl.classList.remove('is-hidden');
        pillsEl.classList.add('is-hidden');

        var html = '<option value="all">Tüm Konular (' + data.recipes.length + ')</option>';
        ['et3', 'homa3', 'get1'].forEach(function (cid) {
          var cTopics = data.topics.filter(function (t) { return t.course === cid; });
          html += '<optgroup label="' + esc(courseMap[cid].fullLabel) + '">';
          cTopics.forEach(function (t) {
            var sel = state.topic === t.id ? ' selected' : '';
            html += '<option value="' + esc(t.id) + '"' + sel + '>' + esc(t.label) + ' (' + countForTopic(t.id) + ')</option>';
          });
          html += '</optgroup>';
        });
        selectEl.innerHTML = html;
        selectEl.value = state.topic;
      } else {
        selectWrapEl.classList.add('is-hidden');
        pillsEl.classList.remove('is-hidden');

        var courseTopics = data.topics.filter(function (t) { return t.course === state.course; });
        var allCount = countForCourse(state.course);
        var pillsHtml =
          '<button type="button" class="topic-pill' + (state.topic === 'all' ? ' is-active' : '') + '" data-topic="all">' +
            '<span>Tüm Konular</span><span class="topic-pill-count">' + allCount + '</span>' +
          '</button>';
        pillsHtml += courseTopics.map(function (t) {
          var active = state.topic === t.id;
          return (
            '<button type="button" class="topic-pill' + (active ? ' is-active' : '') + '" data-topic="' + esc(t.id) + '">' +
              '<span>' + esc(t.label) + '</span>' +
              '<span class="topic-pill-count">' + countForTopic(t.id) + '</span>' +
            '</button>'
          );
        }).join('');
        pillsEl.innerHTML = pillsHtml;
      }
    }

    function buildRecipeCardHtml(r) {
      var cInfo = courseMap[r.course];
      var tInfo = topicMap[r.topic];

      var kwHtml = (r.keywords && r.keywords.length)
        ? '<div class="cue-keywords">' + r.keywords.map(function (kw) {
            return '<span class="kw-chip">' + renderMathText(kw) + '</span>';
          }).join('') + '</div>'
        : '';

      var stepsHtml = '<ol class="step-list">' + r.steps.map(function (st, idx) {
        return (
          '<li>' +
            '<span class="step-num">' + (idx + 1) + '</span>' +
            '<div class="step-content">' + renderMathText(st) + '</div>' +
          '</li>'
        );
      }).join('') + '</ol>';

      var formulaHtml = r.formula
        ? '<div class="formula-strip">' + renderMathText(r.formula) + '</div>'
        : '';

      var linksHtml = r.links.map(function (lk) {
        return (
          '<a class="module-link" href="' + esc(lk.href) + '">' +
            '<span class="module-link-kind">' + esc(lk.kind) + '</span>' +
            '<span>' + esc(lk.label) + '</span>' +
            ICON_ARROW +
          '</a>'
        );
      }).join('');

      return (
        '<details class="recipe-card" id="' + esc(r.id) + '">' +
          '<summary class="recipe-summary">' +
            '<div class="recipe-summary-main">' +
              '<div class="recipe-meta-row">' +
                '<span class="course-chip course-' + esc(r.course) + '">' + esc(cInfo.badge) + '</span>' +
                '<span class="recipe-topic-tag">' + esc(tInfo ? tInfo.label : '') + '</span>' +
                '<span class="recipe-code">' + esc(r.code) + '</span>' +
              '</div>' +
              '<div class="recipe-title">' + renderMathText(r.title) + '</div>' +
              '<div class="recipe-teaser">' + renderMathText(r.teaser) + '</div>' +
            '</div>' +
            '<span class="recipe-chevron" aria-hidden="true">' + ICON_CHEVRON + '</span>' +
          '</summary>' +
          '<div class="recipe-body">' +
            '<div class="recipe-block block-cue">' +
              '<div class="recipe-block-label">1. Soru Kalıbı — Soruda Şunu Görürsen...</div>' +
              '<div class="cue-text">' + renderMathText(r.cue) + '</div>' +
              kwHtml +
            '</div>' +
            '<div class="recipe-block block-steps">' +
              '<div class="recipe-block-label">2. İzlenecek Yol — Adım Adım Şunu Yap</div>' +
              stepsHtml +
              formulaHtml +
            '</div>' +
            '<div class="recipe-block block-check">' +
              '<div class="recipe-block-label">3. Hızlı Kontrol &amp; Tuzak Uyarısı</div>' +
              '<div class="check-grid">' +
                '<div class="check-row"><span class="check-tag tag-trap">Tuzak</span>' + renderMathText(r.trap) + '</div>' +
                '<div class="check-row"><span class="check-tag tag-verify">Kontrol</span>' + renderMathText(r.check) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="recipe-block block-links">' +
              '<div class="recipe-block-label">4. İlgili Modül Linki</div>' +
              '<div class="module-links-row">' + linksHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</details>'
      );
    }

    function renderRecipes() {
      var filtered = data.recipes.filter(function (r) {
        if (state.course !== 'all' && r.course !== state.course) return false;
        if (state.topic !== 'all' && r.topic !== state.topic) return false;
        return true;
      });

      if (state.course === 'all' && state.topic === 'all') {
        var html = '';
        ['et3', 'homa3', 'get1'].forEach(function (cid) {
          var groupItems = filtered.filter(function (r) { return r.course === cid; });
          if (!groupItems.length) return;
          html +=
            '<div class="group-heading">' +
              '<h2>' + esc(courseMap[cid].fullLabel) + '</h2>' +
              '<span>' + groupItems.length + ' soru tarzı</span>' +
            '</div>' +
            groupItems.map(buildRecipeCardHtml).join('');
        });
        listEl.innerHTML = html;
      } else {
        listEl.innerHTML = filtered.map(buildRecipeCardHtml).join('');
      }
    }

    function renderAll() {
      renderCourseTabs();
      renderTopicFilter();
      renderRecipes();
      syncUrl();
    }

    tabsEl.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.course-tab[data-course]');
      if (!btn) return;
      var nextCourse = btn.getAttribute('data-course');
      if (nextCourse === state.course) return;
      state.course = nextCourse;
      state.topic = 'all';
      function applyHashRecipe() {
      var h = (window.location.hash || '').replace(/^#/, '');
      if (!h) return;
      var target = document.getElementById(h);
      if (!target) {
        var found = data.recipes.find(function (r) { return r.id === h; });
        if (found) {
          state.course = 'all';
          state.topic = 'all';
          renderAll();
          target = document.getElementById(h);
        }
      }
      if (target && target.tagName === 'DETAILS') {
        target.open = true;
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    }

    renderAll();
    applyHashRecipe();
    window.addEventListener('hashchange', applyHashRecipe);
    });

    selectEl.addEventListener('change', function () {
      state.topic = selectEl.value || 'all';
      renderRecipes();
      syncUrl();
    });

    pillsEl.addEventListener('click', function (ev) {
      var pill = ev.target.closest('.topic-pill[data-topic]');
      if (!pill) return;
      var nextTopic = pill.getAttribute('data-topic');
      if (nextTopic === state.topic) return;
      state.topic = nextTopic;
      renderTopicFilter();
      renderRecipes();
      syncUrl();
    });

    function applyHashRecipe() {
      var h = (window.location.hash || '').replace(/^#/, '');
      if (!h) return;
      var target = document.getElementById(h);
      if (!target) {
        var found = data.recipes.find(function (r) { return r.id === h; });
        if (found) {
          state.course = 'all';
          state.topic = 'all';
          renderAll();
          target = document.getElementById(h);
        }
      }
      if (target && target.tagName === 'DETAILS') {
        target.open = true;
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      }
    }

    renderAll();
    applyHashRecipe();
    window.addEventListener('hashchange', applyHashRecipe);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initStrategies();
  });
})();
