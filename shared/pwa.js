/* ============================================================================
   RWTH STUDY HUB — LIGHTWEIGHT PWA REGISTRATION & INSTALL GEAR MENU
   Safe for GitHub Pages subdirectories & zero-error on file:// standalone HTML
   ============================================================================ */
(function () {
  'use strict';

  var loc = window.location;
  var isPwaHost =
    loc.protocol === 'https:' ||
    loc.hostname === 'localhost' ||
    loc.hostname === '127.0.0.1' ||
    loc.hostname === '[::1]';

  if (!isPwaHost) return;

  // Determine relative root ('./', '../', '../../') from <script src="...shared/pwa.js">
  var scriptEl = document.currentScript;
  var base = './';
  if (scriptEl) {
    var attrRoot = scriptEl.getAttribute('data-pwa-root');
    if (attrRoot) {
      base = attrRoot;
    } else {
      var src = scriptEl.getAttribute('src') || '';
      var idx = src.indexOf('shared/pwa.js');
      if (idx !== -1) {
        base = src.slice(0, idx) || './';
      }
    }
  }
  if (base.slice(-1) !== '/') base += '/';
  var swUrl = base + 'sw.js';

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register(swUrl, { scope: base }).catch(function () {});
    });
  }

  var isStandalone =
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;

  if (isStandalone) return;

  var deferredPrompt = null;
  var widgetEl = null;

  function injectGearStyles() {
    if (document.getElementById('rwth-pwa-gear-style')) return;
    var style = document.createElement('style');
    style.id = 'rwth-pwa-gear-style';
    style.textContent =
      '.rwth-pwa-widget{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));z-index:95;font-family:var(--font-sans,system-ui,-apple-system,sans-serif)}' +
      '@media (min-width:641px){.rwth-pwa-widget{right:20px;bottom:20px}}' +
      '.rwth-pwa-fab{width:44px;height:44px;border-radius:999px;border:1px solid var(--border-strong,#CBD5E1);background:var(--surface,#FFFFFF);color:var(--text-muted,#475569);box-shadow:var(--shadow-md,0 4px 14px rgba(15,23,42,.12));display:inline-flex;align-items:center;justify-content:center;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .2s ease,border-color .16s ease,color .16s ease,box-shadow .16s ease}' +
      '.rwth-pwa-fab:hover,.rwth-pwa-fab.open{border-color:var(--rwth-blue,#00549F);color:var(--rwth-blue,#00549F);transform:translateY(-1px)}' +
      '.rwth-pwa-fab:focus-visible{outline:2px solid var(--rwth-blue,#00549F);outline-offset:2px}' +
      '.rwth-pwa-fab svg{transition:transform .28s cubic-bezier(.22,1,.36,1)}' +
      '.rwth-pwa-fab.open svg{transform:rotate(52deg)}' +
      '.rwth-pwa-popover{position:absolute;right:0;bottom:calc(100% + 10px);width:228px;background:var(--surface,#FFFFFF);border:1px solid var(--border-strong,#CBD5E1);border-radius:10px;box-shadow:var(--shadow-md,0 8px 24px rgba(15,23,42,.16));padding:6px;opacity:0;transform:translateY(8px) scale(.98);transform-origin:bottom right;pointer-events:none;visibility:hidden;transition:opacity .16s ease,transform .18s cubic-bezier(.22,1,.36,1),visibility .16s ease}' +
      '.rwth-pwa-popover.open{opacity:1;transform:translateY(0) scale(1);pointer-events:auto;visibility:visible}' +
      '.rwth-pwa-label{padding:5px 10px 3px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--text-muted,#64748B)}' +
      '.rwth-pwa-item{width:100%;display:flex;align-items:center;gap:9px;padding:8px 10px;border:none;border-radius:7px;background:transparent;color:var(--text,#0F172A);font-size:13px;font-weight:600;text-align:left;cursor:pointer;transition:background-color .14s ease,color .14s ease}' +
      '.rwth-pwa-item:hover{background:var(--surface-alt,#F1F5F9);color:var(--rwth-blue,#00549F)}' +
      '.rwth-pwa-item:focus-visible{outline:2px solid var(--rwth-blue,#00549F);outline-offset:-2px}' +
      '.rwth-pwa-item svg{flex-shrink:0;color:var(--text-muted,#64748B)}' +
      '.rwth-pwa-item:hover svg{color:var(--rwth-blue,#00549F)}';
    document.head.appendChild(style);
  }

  function removeDynamicWidget() {
    if (widgetEl && widgetEl.parentNode) {
      widgetEl.parentNode.removeChild(widgetEl);
    }
    widgetEl = null;
  }

  function hideInstallUI() {
    var existingBtn = document.getElementById('btn-install-pwa');
    var existingDiv = document.getElementById('pwa-install-divider');
    if (existingBtn) existingBtn.style.display = 'none';
    if (existingDiv) existingDiv.style.display = 'none';
    removeDynamicWidget();
  }

  function triggerInstall() {
    if (!deferredPrompt) return;
    var promptEvent = deferredPrompt;
    deferredPrompt = null;
    hideInstallUI();
    try {
      promptEvent.prompt();
      if (promptEvent.userChoice && typeof promptEvent.userChoice.then === 'function') {
        promptEvent.userChoice.catch(function () {});
      }
    } catch (e) {}
  }

  function ensureGearInstallOption() {
    if (!deferredPrompt) return;

    // 1) Reuse existing bottom-right gear menu if present (e.g., planner/index.html)
    var existingPopover = document.getElementById('settings-popover');
    var existingBtn = document.getElementById('btn-install-pwa');
    if (existingPopover && existingBtn) {
      var existingDiv = document.getElementById('pwa-install-divider');
      if (existingDiv) existingDiv.style.display = '';
      existingBtn.style.display = '';
      if (!existingBtn.dataset.pwaBound) {
        existingBtn.dataset.pwaBound = '1';
        existingBtn.addEventListener('click', function () {
          existingPopover.classList.remove('open');
          existingPopover.setAttribute('aria-hidden', 'true');
          var fab = document.getElementById('settings-fab-btn');
          if (fab) {
            fab.classList.remove('open');
            fab.setAttribute('aria-expanded', 'false');
          }
          triggerInstall();
        });
      }
      return;
    }

    // 2) Otherwise render a clean, matching bottom-right gear menu on demand
    if (widgetEl) return;
    injectGearStyles();

    widgetEl = document.createElement('div');
    widgetEl.className = 'rwth-pwa-widget';
    widgetEl.id = 'rwthPwaWidget';
    widgetEl.innerHTML =
      '<div class="rwth-pwa-popover" id="rwthPwaPopover" role="menu" aria-label="Uygulama Ayarları" aria-hidden="true">' +
        '<div class="rwth-pwa-label">Uygulama</div>' +
        '<button type="button" class="rwth-pwa-item" id="rwthPwaInstallBtn" role="menuitem">' +
          '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' +
            '<polyline points="7 10 12 15 17 10"></polyline>' +
            '<line x1="12" y1="15" x2="12" y2="3"></line>' +
          '</svg>' +
          '<span>Uygulamayı Yükle</span>' +
        '</button>' +
      '</div>' +
      '<button type="button" class="rwth-pwa-fab" id="rwthPwaFabBtn" aria-label="Uygulama Seçenekleri" aria-haspopup="menu" aria-expanded="false" aria-controls="rwthPwaPopover" title="Ayarlar">' +
        '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<circle cx="12" cy="12" r="3"></circle>' +
          '<path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>' +
        '</svg>' +
      '</button>';

    document.body.appendChild(widgetEl);

    var fabBtn = document.getElementById('rwthPwaFabBtn');
    var popoverEl = document.getElementById('rwthPwaPopover');
    var installBtn = document.getElementById('rwthPwaInstallBtn');

    function setOpen(open) {
      if (!popoverEl || !fabBtn) return;
      popoverEl.classList.toggle('open', !!open);
      popoverEl.setAttribute('aria-hidden', open ? 'false' : 'true');
      fabBtn.classList.toggle('open', !!open);
      fabBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    fabBtn.addEventListener('click', function (ev) {
      ev.stopPropagation();
      setOpen(!popoverEl.classList.contains('open'));
    });

    installBtn.addEventListener('click', function () {
      setOpen(false);
      triggerInstall();
    });

    document.addEventListener('click', function (ev) {
      if (!widgetEl || !popoverEl || !popoverEl.classList.contains('open')) return;
      if (!widgetEl.contains(ev.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && popoverEl && popoverEl.classList.contains('open')) {
        setOpen(false);
      }
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', ensureGearInstallOption, { once: true });
    } else {
      ensureGearInstallOption();
    }
  });

  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    hideInstallUI();
  });
})();
