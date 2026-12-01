/* ============================================================================
   RWTH STUDY HUB — SHARED NOTEBOOK MODE ("Defter Modu" / "Akademik") TOGGLE
   Persisted in localStorage ('rwth_hub_notebook_mode_v1'), defaults to Defter.
   Automatically adapts to Light (GoodNotes Cream) & Dark (Chalkboard) themes.
   ============================================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'rwth_hub_notebook_mode_v1';
  var ICON_PEN =
    '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M12 20h9"></path>' +
      '<path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>' +
    '</svg>';
  var ICON_BOOK =
    '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>' +
      '<path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>' +
    '</svg>';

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

  function isNotebookMode() {
    return safeGet(STORAGE_KEY, 'notebook') !== 'academic';
  }

  function applyMode(on) {
    document.documentElement.classList.toggle('notebook-mode', !!on);
    if (document.body) {
      document.body.classList.toggle('notebook-mode', !!on);
    }
  }

  function syncButton(btn) {
    if (!btn) return;
    var on = document.documentElement.classList.contains('notebook-mode');
    btn.innerHTML = on
      ? ICON_PEN + '<span>Defter</span>'
      : ICON_BOOK + '<span>Akademik</span>';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute(
      'title',
      on
        ? 'Defter Modu aktif (Shantell Sans + Göz Yormayan Kağıt) — Akademik moda geçmek için tıkla'
        : 'Akademik Mod aktif — Defter Moduna (Shantell Sans) geçmek için tıkla'
    );
  }

  function mount() {
    applyMode(isNotebookMode());

    var btn = document.getElementById('notebookModeBtn');
    if (!btn) {
      var themeBtn = document.getElementById('themeBtn');
      if (themeBtn && themeBtn.parentNode) {
        btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'notebookModeBtn';
        btn.className = 'notebook-btn';
        btn.setAttribute('aria-label', 'Çözüm Görünümünü Değiştir (Defter / Akademik)');
        themeBtn.parentNode.insertBefore(btn, themeBtn);
      }
    }

    syncButton(btn);

    if (btn && !btn.dataset.nbBound) {
      btn.dataset.nbBound = '1';
      btn.addEventListener('click', function () {
        var next = !document.documentElement.classList.contains('notebook-mode');
        applyMode(next);
        safeSet(STORAGE_KEY, next ? 'notebook' : 'academic');
        syncButton(btn);
      });
    }

    window.addEventListener('storage', function (ev) {
      if (!ev || ev.key !== STORAGE_KEY) return;
      applyMode(ev.newValue !== 'academic');
      syncButton(btn);
    });
  }

  // Apply immediately to avoid FOUC if init script was not present
  applyMode(isNotebookMode());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
