(function () {
  'use strict';

  const THEME_KEY = 'rwth_hub_theme_v1';
  const SIDEBAR_KEY = 'rwth_sidebar_collapsed_v1';
  const DONE_KEY = 'rwth_et3_kgu_done_v1';
  const TOTAL_SECS = 8;

  function safeGet(k, fb) {
    try { return localStorage.getItem(k) || fb; } catch (e) { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function normTr(s) {
    if (window.RWTHHub && typeof window.RWTHHub.normTr === 'function') return window.RWTHHub.normTr(s);
    return String(s || '').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }

  /* ---------- 1. MOUNT SECTIONS + OFFLINE MATH ---------- */
  function mountSections() {
    const map = window.KGU_SECTIONS || {};
    const convert = (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function')
      ? window.RWTHMath.convertHtml
      : (s) => s;
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = convert(map[id]);
    });
  }

  /* ---------- 2. CHROME, NAVIGATION, PROGRESS & SEARCH ---------- */
  let doneSet = new Set();
  try {
    const raw = safeGet(DONE_KEY, '[]');
    const arr = JSON.parse(raw);
    if (Array.isArray(arr)) doneSet = new Set(arr);
  } catch (e) {}

  function saveDone() {
    safeSet(DONE_KEY, JSON.stringify(Array.from(doneSet)));
  }

  function updateProgressUI() {
    const cnt = doneSet.size;
    const pct = Math.round((cnt / TOTAL_SECS) * 100);
    const txt = document.getElementById('progressText');
    const bar = document.getElementById('progressBar');
    if (txt) txt.textContent = `${cnt} / ${TOTAL_SECS} Bölüm`;
    if (bar) bar.style.width = `${pct}%`;

    document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
      btn.classList.toggle('done', doneSet.has(btn.dataset.sec));
    });
    document.querySelectorAll('.done-toggle[data-done]').forEach((btn) => {
      if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent.replace(/^[☑☐✓]\s*/, '').trim() || 'Tamamlandı';
      const isDone = doneSet.has(btn.dataset.done);
      btn.classList.toggle('checked', isDone);
      btn.textContent = (isDone ? '☑ ' : '☐ ') + btn.dataset.origLabel;
    });
  }

  window.goKguSec = function (secId, anchorId) {
    const targetSec = document.getElementById(secId);
    if (!targetSec) return;
    document.querySelectorAll('.section-view').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach((b) => b.classList.remove('active'));
    targetSec.classList.add('active');
    const navBtn = document.querySelector(`.nav-item[data-sec="${secId}"]`);
    if (navBtn) navBtn.classList.add('active');

    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');

    if (anchorId) {
      setTimeout(() => {
        const anchor = document.getElementById(anchorId);
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function initChrome() {
    const themeBtn = document.getElementById('themeBtn');
    const ICON_SUN = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>';
    const ICON_MOON = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    const isDarkInit = document.documentElement.classList.contains('dark') || safeGet(THEME_KEY, 'light') === 'dark';
    document.documentElement.classList.toggle('dark', isDarkInit);
    document.body.classList.toggle('dark', isDarkInit);
    function syncThemeBtn() {
      if (!themeBtn) return;
      const dark = document.documentElement.classList.contains('dark');
      themeBtn.innerHTML = dark ? `${ICON_SUN}<span>Gündüz</span>` : `${ICON_MOON}<span>Gece</span>`;
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    }
    syncThemeBtn();
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const nextDark = !document.documentElement.classList.contains('dark');
        document.documentElement.classList.toggle('dark', nextDark);
        document.body.classList.toggle('dark', nextDark);
        safeSet(THEME_KEY, nextDark ? 'dark' : 'light');
        syncThemeBtn();
      });
    }

    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
    function syncSidebarUI() {
      const collapsed = document.documentElement.classList.contains('sidebar-collapsed');
      if (sidebarToggleBtn) {
        sidebarToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        sidebarToggleBtn.setAttribute('title', collapsed ? 'Sol Paneli Göster' : 'Sol Paneli Gizle');
      }
    }
    function setSidebarCollapsed(next) {
      document.documentElement.classList.toggle('sidebar-collapsed', next);
      safeSet(SIDEBAR_KEY, next ? '1' : '0');
      syncSidebarUI();
    }
    if (safeGet(SIDEBAR_KEY, '0') === '1') {
      document.documentElement.classList.add('sidebar-collapsed');
    }
    syncSidebarUI();
    if (sidebarToggleBtn) {
      sidebarToggleBtn.addEventListener('click', () => {
        setSidebarCollapsed(!document.documentElement.classList.contains('sidebar-collapsed'));
      });
    }
    if (sidebarCollapseBtn) {
      sidebarCollapseBtn.addEventListener('click', () => {
        if (window.innerWidth <= 960) {
          if (sidebar) sidebar.classList.remove('open');
        } else {
          setSidebarCollapsed(true);
        }
      });
    }
    if (menuBtn && sidebar) {
      menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sidebar.classList.toggle('open');
      });
      document.addEventListener('click', (e) => {
        if (sidebar.classList.contains('open') && !sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
          sidebar.classList.remove('open');
        }
      });
    }
    const syncHeaderHeight = () => {
      const tb = document.querySelector('.topbar');
      if (!tb) return;
      const h = Math.ceil(tb.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty('--header-h', `${h}px`);
    };
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);

    document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
      btn.addEventListener('click', () => window.goKguSec(btn.dataset.sec));
    });

    document.querySelectorAll('.done-toggle[data-done]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.done;
        if (doneSet.has(id)) doneSet.delete(id);
        else doneSet.add(id);
        saveDone();
        updateProgressUI();
      });
    });

    const navSearch = document.getElementById('navSearch');
    if (navSearch) {
      navSearch.addEventListener('input', () => {
        const q = normTr(navSearch.value.trim());
        document.querySelectorAll('.nav-group').forEach((grp) => {
          let visible = 0;
          grp.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
            const secEl = document.getElementById(btn.dataset.sec);
            const hay = normTr(btn.textContent + ' ' + (secEl ? secEl.textContent : ''));
            const show = !q || hay.includes(q);
            btn.style.display = show ? '' : 'none';
            if (show) visible++;
          });
          grp.style.display = visible > 0 ? '' : 'none';
        });
      });
    }

    window.addEventListener('storage', (ev) => {
      if (!ev || ev.key !== THEME_KEY) return;
      const nextDark = ev.newValue === 'dark';
      document.documentElement.classList.toggle('dark', nextDark);
      document.body.classList.toggle('dark', nextDark);
      syncThemeBtn();
    });

    const abbrFilter = document.getElementById('abbrFilter');
    if (abbrFilter) {
      abbrFilter.addEventListener('input', () => {
        const q = normTr(abbrFilter.value.trim());
        document.querySelectorAll('#abbrGrid .abbr-chip').forEach((chip) => {
          chip.style.display = (!q || normTr(chip.textContent).includes(q)) ? '' : 'none';
        });
      });
    }

    updateProgressUI();
  }

  /* ---------- 3. STEP-BY-STEP STEPPER ---------- */
  function initSteppers() {
    document.querySelectorAll('.stepper').forEach((stepper) => {
      const items = Array.from(stepper.querySelectorAll(':scope > .step-item'));
      if (!items.length) return;
      let shown = 1;

      function sync() {
        items.forEach((it, idx) => {
          it.classList.toggle('revealed', idx < shown);
          it.style.display = idx < shown ? 'block' : 'none';
        });
        const prevBtn = stepper.querySelector('[data-step-action="prev"]');
        const nextBtn = stepper.querySelector('[data-step-action="next"]');
        const allBtn = stepper.querySelector('[data-step-action="all"]');
        const ctrEl = stepper.querySelector('.step-counter');
        if (ctrEl) ctrEl.textContent = `Adım ${shown} / ${items.length}`;
        if (prevBtn) prevBtn.disabled = shown <= 1;
        if (nextBtn) {
          nextBtn.disabled = shown >= items.length;
          nextBtn.textContent = shown >= items.length ? '✓ Tüm Adımlar Açık' : `Sonraki Adım ▶ (${shown}/${items.length})`;
        }
        if (allBtn) {
          allBtn.textContent = shown >= items.length ? 'Adımları Daralt' : 'Tüm Adımları Göster';
        }
      }

      stepper.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-step-action]');
        if (!btn) return;
        const act = btn.dataset.stepAction;
        if (act === 'next' && shown < items.length) shown++;
        else if (act === 'prev' && shown > 1) shown--;
        else if (act === 'all') shown = (shown >= items.length) ? 1 : items.length;
        sync();
      });

      sync();
    });
  }

  /* ---------- 4. PROGRESSIVE HINTS ---------- */
  function initHints() {
    document.querySelectorAll('.practice-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const btn = e.target.closest('.hint-btn[data-hint]');
        if (!btn) return;
        const num = btn.dataset.hint;
        const panel = card.querySelector(`.hint-panel[data-hint-panel="${num}"]`);
        if (!panel) return;
        const isOpen = panel.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
      });
    });
  }

  /* ---------- 5. GERMAN TERM TOOLTIPS ---------- */
  function initDeTooltips() {
    const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    let pop = null;
    let activeEl = null;
    let pinned = false;
    function closePop() {
      if (pop) { pop.remove(); pop = null; }
      if (activeEl) { activeEl.classList.remove('active'); activeEl = null; }
      pinned = false;
    }
    function showPop(term, pin) {
      const tr = term.dataset.tr;
      if (!tr) return;
      closePop();
      activeEl = term;
      pinned = !!pin;
      term.classList.add('active');
      pop = document.createElement('div');
      pop.className = 'de-popover';
      pop.innerHTML = `<strong>DE · ${esc(term.textContent.trim())}</strong><span>${esc(tr)}</span>`;
      document.body.appendChild(pop);
      const r = term.getBoundingClientRect();
      const top = r.top - pop.offsetHeight - 8 < 68 ? Math.min(window.innerHeight - pop.offsetHeight - 12, r.bottom + 8) : r.top - pop.offsetHeight - 8;
      const left = Math.max(10, Math.min(window.innerWidth - pop.offsetWidth - 12, r.left));
      pop.style.top = `${Math.max(10, top)}px`;
      pop.style.left = `${left}px`;
    }
    document.body.addEventListener('mouseover', (e) => {
      const term = e.target.closest('.de-term[data-tr]');
      if (term && !pinned) showPop(term, false);
    });
    document.body.addEventListener('mouseout', (e) => {
      const term = e.target.closest('.de-term[data-tr]');
      if (term && !pinned && (!pop || !pop.contains(e.relatedTarget))) closePop();
    });
    document.addEventListener('click', (e) => {
      const term = e.target.closest('.de-term[data-tr]');
      if (!term) {
        if (pop && !e.target.closest('.de-popover')) closePop();
        return;
      }
      if (pinned && activeEl === term) { closePop(); return; }
      showPop(term, true);
    });
    window.addEventListener('scroll', () => { if (pop) closePop(); }, { passive: true });
  }

  /* ---------- 6. LAB K1: KGÜ 1.8 TRAPEZ & KGÜ 1.10 IMPULSKAMM*Λ ---------- */
  function initKlabRectTrap() {
    const mount = document.getElementById('klab-rect-trap');
    if (!mount) return;
    let mode = '18';
    let alpha = 0.5;
    let periodT = 1.0;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-k1m="18">KGÜ 1.8: rect(t) * rect(t/α)</button>
          <button type="button" class="lab-preset-btn" data-k1m="110">KGÜ 1.10: ∑δ(t−nT) * Λ(t)</button>
        </div>
        <div class="lab-controls" id="k1Ctrl18">
          <div class="lab-slider-row"><span>Darbe genişliği α:</span><input type="range" id="k1Alpha" min="0.1" max="1.0" step="0.05" value="0.50" /><span id="k1AlphaV">0.50</span></div>
          <button type="button" class="lab-preset-btn" data-k1a="0.25">α = 0,25</button>
          <button type="button" class="lab-preset-btn" data-k1a="0.5">α = 0,50</button>
          <button type="button" class="lab-preset-btn" data-k1a="1.0">α = 1,00 (Üçgen Λ!)</button>
        </div>
        <div class="lab-controls" id="k1Ctrl110" style="display:none">
          <button type="button" class="lab-preset-btn" data-k1t="4">T = 4 (Ayrık)</button>
          <button type="button" class="lab-preset-btn" data-k1t="2">T = 2 (Uç uca)</button>
          <button type="button" class="lab-preset-btn" data-k1t="1.5">T = 3/2 (Dalgalı)</button>
          <button type="button" class="lab-preset-btn active" data-k1t="1">T = 1 (Sabit g=1!)</button>
          <button type="button" class="lab-preset-btn" data-k1t="0.5">T = 1/2 (Sabit g=2!)</button>
        </div>
        <div class="lab-svg-wrap" id="k1Svg"></div>
        <div class="lab-readout" id="k1Info"></div>
      </div>
    `;

    function render() {
      document.getElementById('k1Ctrl18').style.display = mode === '18' ? 'flex' : 'none';
      document.getElementById('k1Ctrl110').style.display = mode === '110' ? 'flex' : 'none';
      const W = 720, H = 225, cx = 360, baseY = 178;

      if (mode === '18') {
        const sx = (t) => cx + t * 210;
        const sy = (v) => baseY - v * 120;
        const t1 = -(1 + alpha) / 2, t2 = -(1 - alpha) / 2, t3 = (1 - alpha) / 2, t4 = (1 + alpha) / 2;
        const pts = `${sx(t1)},${baseY} ${sx(t2)},${sy(alpha)} ${sx(t3)},${sy(alpha)} ${sx(t4)},${baseY}`;
        const ticks = [-1, -0.5, 0, 0.5, 1].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${v}</text>
        `).join('');
        document.getElementById('k1Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="30" y1="${baseY}" x2="${W - 30}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            <polygon points="${pts}" fill="var(--rwth-blue)" fill-opacity="0.22" stroke="var(--rwth-blue)" stroke-width="2.6" />
            <line x1="${cx - 6}" y1="${sy(alpha)}" x2="${cx + 6}" y2="${sy(alpha)}" stroke="var(--accent-red)" stroke-width="2" />
            <text x="${cx + 10}" y="${sy(alpha) + 4}" font-size="11.5" font-weight="800" fill="var(--accent-red)">Yükseklik = α = ${alpha.toFixed(2)}</text>
            ${ticks}
            <text x="34" y="28" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Taban: [${t1.toFixed(2)}, ${t4.toFixed(2)}] (Genişlik 1+α) | Üst Düzlük: [${t2.toFixed(2)}, ${t3.toFixed(2)}] (Genişlik 1−α)</text>
          </svg>
        `;
        document.getElementById('k1Info').innerHTML = `
          <div><strong>KGÜ 1.8 Sonuç:</strong> Yükseklik = <strong>α = ${alpha.toFixed(2)}</strong> • Taban genişliği = <strong>1 + α = ${(1 + alpha).toFixed(2)}</strong> • Üst düzlük = <strong>1 − α = ${(1 - alpha).toFixed(2)}</strong> • Toplam alan = <strong>1 · α = ${alpha.toFixed(2)}</strong></div>
          <div style="margin-top:4px">${alpha >= 0.99 ? '★ α = 1 iken üst düzlük 0 olur ve yamuk tam olarak üçgen Λ(t) darbesine dönüşür!' : 'Plausibilitätsprüfung: Konvolüsyon alanı = (Alan 1) × (Alan 2) = 1 × α = ' + alpha.toFixed(2) + ' ✓'}</div>
        `;
      } else {
        const tMin = -4.5, tMax = 4.5;
        const sx = (t) => 40 + ((t - tMin) / (tMax - tMin)) * (W - 80);
        const sy = (v) => baseY - v * 58;
        let pathD = '';
        let minV = 99, maxV = -99;
        for (let i = 0; i <= 360; i++) {
          const t = tMin + (i / 360) * (tMax - tMin);
          let sum = 0;
          for (let n = -12; n <= 12; n++) {
            const d = Math.abs(t - n * periodT);
            if (d < 1) sum += (1 - d);
          }
          if (Math.abs(t) <= 3.5) { minV = Math.min(minV, sum); maxV = Math.max(maxV, sum); }
          pathD += (i === 0 ? 'M' : 'L') + `${sx(t).toFixed(1)},${sy(sum).toFixed(1)} `;
        }
        const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${v}</text>
        `).join('');
        document.getElementById('k1Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="30" y1="${baseY}" x2="${W - 30}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            <line x1="35" y1="${sy(1)}" x2="${W - 35}" y2="${sy(1)}" stroke="var(--border)" stroke-dasharray="4,4" />
            <line x1="35" y1="${sy(2)}" x2="${W - 35}" y2="${sy(2)}" stroke="var(--border)" stroke-dasharray="4,4" />
            <text x="36" y="${sy(1) - 4}" font-size="10.5" fill="var(--text-muted)">1</text>
            <text x="36" y="${sy(2) - 4}" font-size="10.5" fill="var(--text-muted)">2</text>
            <path d="${pathD}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.8" />
            ${ticks}
            <text x="36" y="26" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">g(t) = ∑ Λ(t − n·${periodT}) | Min = ${minV.toFixed(2)} , Maks = ${maxV.toFixed(2)}</text>
          </svg>
        `;
        const msg = periodT === 1 ? '★ T = 1: Komşu üçgenlerin eğimleri +1 ve −1 tam toplanıp SABİT g(t) = 1 verir!'
          : (periodT === 0.5 ? '★ T = 1/2: Her noktada 2 çift üçgen üst üste biner ve SABİT g(t) = 2 verir!'
            : (periodT === 1.5 ? 'T = 3/2: Üçgenler kısmen örtüşür → [0,5 ; 1,0] aralığında dalgalı (düz tepe yok, min 2/3, maks 1)!'
              : (periodT === 2 ? 'T = 2: Üçgenler tam t = ±1, ±3 noktalarında uç uca değer (sıfır boşluk, örtüşme yok).' : 'T = 4: Üçgenler arasında 2 birimlik sıfır boşluğu vardır.')));
        document.getElementById('k1Info').innerHTML = `<strong>KGÜ 1.10 (T = ${periodT}):</strong> ${msg}`;
      }
    }

    mount.addEventListener('click', (e) => {
      const mb = e.target.closest('[data-k1m]');
      if (mb) { mode = mb.dataset.k1m; mount.querySelectorAll('[data-k1m]').forEach((b) => b.classList.toggle('active', b === mb)); render(); return; }
      const ab = e.target.closest('[data-k1a]');
      if (ab) { alpha = parseFloat(ab.dataset.k1a); document.getElementById('k1Alpha').value = String(alpha); document.getElementById('k1AlphaV').textContent = alpha.toFixed(2); render(); return; }
      const tb = e.target.closest('[data-k1t]');
      if (tb) { periodT = parseFloat(tb.dataset.k1t); mount.querySelectorAll('[data-k1t]').forEach((b) => b.classList.toggle('active', b === tb)); render(); }
    });
    document.getElementById('k1Alpha').addEventListener('input', (e) => {
      alpha = parseFloat(e.target.value);
      document.getElementById('k1AlphaV').textContent = alpha.toFixed(2);
      render();
    });
    render();
  }

  /* ---------- 7. LAB K2: KGÜ 4.3 ALIASING CURVE & KGÜ 4.19 ALLPASS ---------- */
  function initKlabAliasingCurve() {
    const mount = document.getElementById('klab-aliasing-curve');
    if (!mount) return;
    let mode = '43';
    let freqF = 0.7;
    let apA = 0.5;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-k2m="43">KGÜ 4.3: Üçgen Aliasing Eğrisi f_A(F)</button>
          <button type="button" class="lab-preset-btn" data-k2m="419">KGÜ 4.19: Ayrık Allpass (z_P=a, z_N=1/a)</button>
        </div>
        <div class="lab-controls" id="k2Ctrl43">
          <div class="lab-slider-row"><span>Giriş Frekansı F (r = 1):</span><input type="range" id="k2F" min="0" max="2.5" step="0.05" value="0.70" /><span id="k2FV">0.70</span></div>
        </div>
        <div class="lab-controls" id="k2Ctrl419" style="display:none">
          <div class="lab-slider-row"><span>Allpass Kutbu a:</span><input type="range" id="k2A" min="-0.85" max="0.85" step="0.05" value="0.50" /><span id="k2AV">0.50</span></div>
        </div>
        <div class="lab-svg-wrap" id="k2Svg"></div>
        <div class="lab-readout" id="k2Info"></div>
      </div>
    `;

    function aliasFreq(F) {
      const m = ((F % 1) + 1) % 1;
      return m <= 0.5 ? m : 1 - m;
    }

    function render() {
      document.getElementById('k2Ctrl43').style.display = mode === '43' ? 'flex' : 'none';
      document.getElementById('k2Ctrl419').style.display = mode === '419' ? 'flex' : 'none';
      const W = 720, H = 225;

      if (mode === '43') {
        const sx = (f) => 60 + (f / 2.5) * 610;
        const sy = (fa) => 182 - (fa / 0.5) * 124;
        const poly = [[0, 0], [0.5, 0.5], [1, 0], [1.5, 0.5], [2, 0], [2.5, 0.5]].map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ');
        const fA = aliasFreq(freqF);
        const ticks = [0, 0.5, 1, 1.5, 2, 2.5].map((v) => `
          <line x1="${sx(v)}" y1="178" x2="${sx(v)}" y2="186" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="202" text-anchor="middle" font-size="11" fill="var(--text-muted)">${v}</text>
        `).join('');
        document.getElementById('k2Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="50" y1="182" x2="685" y2="182" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="60" y1="30" x2="60" y2="190" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="55" y1="${sy(0.5)}" x2="680" y2="${sy(0.5)}" stroke="var(--border)" stroke-dasharray="4,4" />
            <text x="48" y="${sy(0.5) + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">0,5</text>
            <polyline points="${poly}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
            <line x1="${sx(freqF)}" y1="182" x2="${sx(freqF)}" y2="${sy(fA)}" stroke="var(--accent-red)" stroke-dasharray="4,3" stroke-width="1.8" />
            <circle cx="${sx(freqF)}" cy="${sy(fA)}" r="6" fill="var(--accent-red)" />
            ${ticks}
            <text x="68" y="34" font-size="11.5" font-weight="800" fill="var(--accent-red)">F = ${freqF.toFixed(2)} Hz → TP Çıkışı f_A = ${fA.toFixed(2)} Hz (${freqF <= 0.5 ? 'Aliasing YOK ✓' : 'KATLANMIŞ ALIAS! '})</text>
          </svg>
        `;
        document.getElementById('k2Info').innerHTML = `<strong>KGÜ 4.3 (r = 1, f_g = 0,5):</strong> Giriş cos(2π·${freqF.toFixed(2)}·t) örneklendiğinde çıkışta <strong>cos(2π·${fA.toFixed(2)}·t)</strong> görünür! F tam sayı (1, 2, …) olduğunda çıkış <strong>f_A = 0 (DC sabit)</strong> olur.`;
      } else {
        const aSafe = Math.abs(apA) < 0.08 ? 0.08 : apA;
        const zN = 1 / aSafe;
        const cx = 180, cy = 116, rUnit = 66;
        const xP = cx + aSafe * rUnit;
        const xN = cx + Math.max(-2.1, Math.min(2.1, zN)) * rUnit;
        // Phase curve on right half x in [390..690] for f in [0..0.5]
        let phPath = '';
        for (let i = 0; i <= 100; i++) {
          const f = (i / 100) * 0.5;
          const w = 2 * Math.PI * f;
          const numRe = Math.cos(-w) - aSafe, numIm = Math.sin(-w);
          const denRe = 1 - aSafe * Math.cos(-w), denIm = -aSafe * Math.sin(-w);
          const ph = Math.atan2(numIm * denRe - numRe * denIm, numRe * denRe + numIm * denIm);
          const px = 390 + (i / 100) * 290;
          const py = 116 - (ph / Math.PI) * 75;
          phPath += (i === 0 ? 'M' : 'L') + `${px.toFixed(1)},${py.toFixed(1)} `;
        }
        document.getElementById('k2Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <circle cx="${cx}" cy="${cy}" r="${rUnit}" fill="none" stroke="var(--accent-green)" stroke-width="2.2" />
            <line x1="35" y1="${cy}" x2="335" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.2" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="210" stroke="var(--text-muted)" stroke-width="1.2" />
            <g stroke="var(--accent-red)" stroke-width="2.6"><line x1="${xP - 6}" y1="${cy - 6}" x2="${xP + 6}" y2="${cy + 6}" /><line x1="${xP - 6}" y1="${cy + 6}" x2="${xP + 6}" y2="${cy - 6}" /></g>
            <circle cx="${xN}" cy="${cy}" r="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.6" />
            <text x="${xP}" y="${cy - 12}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent-red)">z_P=${aSafe.toFixed(2)}</text>
            <text x="${xN}" y="${cy + 20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">z_N=${zN.toFixed(2)}</text>
            <line x1="365" y1="20" x2="365" y2="205" stroke="var(--border)" />
            <line x1="390" y1="54" x2="680" y2="54" stroke="var(--accent-green)" stroke-width="2.6" />
            <text x="390" y="42" font-size="11.5" font-weight="800" fill="var(--accent-green)">|H(f)| = 1 (TÜM FREKANSLARDA SABİT!)</text>
            <line x1="390" y1="116" x2="680" y2="116" stroke="var(--text-muted)" stroke-dasharray="3,3" />
            <path d="${phPath}" fill="none" stroke="var(--accent-purple)" stroke-width="2.6" />
            <text x="390" y="206" font-size="11" font-weight="700" fill="var(--accent-purple)">Faz φ(f) [0 → 0,5]: Yalnızca faz değişir!</text>
          </svg>
        `;
        document.getElementById('k2Info').innerHTML = `<strong>KGÜ 4.19 Allpass Kuralı:</strong> Kutup <strong>z_P = ${aSafe.toFixed(2)}</strong> ve sıfır <strong>z_N = 1/a = ${zN.toFixed(2)}</strong> birim çember |z|=1’e göre ayna görüntüsüdür ⇒ |e^(−j2πf) − a| = |1 − a·e^(−j2πf)| olduğu için <strong>|H(f)| = |A| = sabit</strong> kalır!`;
      }
    }

    mount.addEventListener('click', (e) => {
      const mb = e.target.closest('[data-k2m]');
      if (mb) { mode = mb.dataset.k2m; mount.querySelectorAll('[data-k2m]').forEach((b) => b.classList.toggle('active', b === mb)); render(); }
    });
    document.getElementById('k2F').addEventListener('input', (e) => { freqF = parseFloat(e.target.value); document.getElementById('k2FV').textContent = freqF.toFixed(2); render(); });
    document.getElementById('k2A').addEventListener('input', (e) => { apA = parseFloat(e.target.value); document.getElementById('k2AV').textContent = apA.toFixed(2); render(); });
    render();
  }

  /* ---------- 8. LAB K3: KGÜ 5.1 ECHO & KGÜ 5.6 BANDPASS ---------- */
  function initKlabEchoBp() {
    const mount = document.getElementById('klab-echo-bp');
    if (!mount) return;
    let mode = '51';
    let alpha = 0.65;
    let bpF = 6.0;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-k3m="51">KGÜ 5.1: Yankı (Echo) h(t) = ∑α^k δ(t−kT)</button>
          <button type="button" class="lab-preset-btn" data-k3m="56">KGÜ 5.6: İdeal Bandpass (5 &lt; F &lt; 7)</button>
        </div>
        <div class="lab-controls" id="k3Ctrl51">
          <div class="lab-slider-row"><span>Yankı katsayısı α:</span><input type="range" id="k3Alpha" min="-1.25" max="1.25" step="0.05" value="0.65" /><span id="k3AlphaV">0.65</span></div>
        </div>
        <div class="lab-controls" id="k3Ctrl56" style="display:none">
          <div class="lab-slider-row"><span>Bandpass Merkez Frekansı F:</span><input type="range" id="k3F" min="2.0" max="9.5" step="0.25" value="6.00" /><span id="k3FV">6.00</span></div>
        </div>
        <div class="lab-svg-wrap" id="k3Svg"></div>
        <div class="lab-readout" id="k3Info"></div>
      </div>
    `;

    function render() {
      document.getElementById('k3Ctrl51').style.display = mode === '51' ? 'flex' : 'none';
      document.getElementById('k3Ctrl56').style.display = mode === '56' ? 'flex' : 'none';
      const W = 720, H = 220;

      if (mode === '51') {
        const baseY = 140;
        const stable = Math.abs(alpha) < 1;
        const bars = [];
        for (let k = 0; k <= 7; k++) {
          const v = Math.pow(alpha, k);
          const vClamp = Math.max(-1.6, Math.min(1.6, v));
          const x = 80 + k * 82;
          const y = baseY - vClamp * 62;
          const col = stable ? 'var(--rwth-blue)' : 'var(--accent-red)';
          bars.push(`
            <line x1="${x}" y1="${baseY}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="2.8" />
            <circle cx="${x}" cy="${y}" r="4.5" fill="${col}" />
            <text x="${x}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${k}T</text>
            <text x="${x}" y="${y + (vClamp >= 0 ? -9 : 15)}" text-anchor="middle" font-size="10" fill="${col}">${v.toFixed(2)}</text>
          `);
        }
        document.getElementById('k3Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="40" y1="${baseY}" x2="${W - 35}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            ${bars.join('')}
            <text x="44" y="26" font-size="11.5" font-weight="800" fill="${stable ? 'var(--accent-green)' : 'var(--accent-red)'}">
              |α| = ${Math.abs(alpha).toFixed(2)} → ${stable ? '✓ BIBO-STABİL (∑|α|^k = ' + (1 / (1 - Math.abs(alpha))).toFixed(2) + ' < ∞)' : '✗ KARARSIZ! (Yankılar sonsuza büyür veya sönmez!)'}
            </text>
          </svg>
        `;
        document.getElementById('k3Info').innerHTML = `<strong>KGÜ 5.1 Yankı &amp; İptal:</strong> Dürtü yanıtı h(t) = ∑α^k δ(t−kT). Yankıyı 100% temizleyen ters sistem ise tek gecikmeli sonlu (FIR) filtredir: <strong>h^I(t) = δ(t) − (${alpha.toFixed(2)})·δ(t − T)</strong>!`;
      } else {
        const baseY = 178, fMax = 11;
        const sx = (f) => 45 + (f / fMax) * 635;
        const harm = [0, 3, 6, 9];
        const passed = harm.filter((fh) => fh > bpF - 1 && fh < bpF + 1);
        const harmSvg = harm.map((fh) => {
          const inPass = fh > bpF - 1 && fh < bpF + 1;
          const x = sx(fh);
          const col = inPass ? 'var(--accent-green)' : 'var(--text-muted)';
          return `
            <line x1="${x}" y1="${baseY}" x2="${x}" y2="${baseY - 102}" stroke="${col}" stroke-width="${inPass ? 3.2 : 1.8}" />
            <polygon points="${x},${baseY - 109} ${x - 4},${baseY - 99} ${x + 4},${baseY - 99}" fill="${col}" />
            <text x="${x}" y="${baseY + 18}" text-anchor="middle" font-size="11" font-weight="${inPass ? 800 : 500}" fill="${col}">${fh} Hz</text>
          `;
        }).join('');
        document.getElementById('k3Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${sx(bpF - 1)}" y="56" width="${sx(bpF + 1) - sx(bpF - 1)}" height="${baseY - 56}" fill="var(--accent-purple)" fill-opacity="0.18" stroke="var(--accent-purple)" stroke-width="2.2" stroke-dasharray="5,4" />
            <text x="${sx(bpF)}" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-purple)">BP Penceresi: [${(bpF - 1).toFixed(2)}, ${(bpF + 1).toFixed(2)}] Hz</text>
            <line x1="35" y1="${baseY}" x2="${W - 30}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            ${harmSvg}
            <text x="42" y="26" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Darbe katarı (T=1/3 ⇒ f = 0, 3, 6, 9 Hz) — Geçen harmonik: ${passed.length ? passed.join(', ') + 'Hz' : 'YOK (g=0)'}</text>
          </svg>
        `;
        const ok6 = passed.length === 1 && passed[0] === 6;
        document.getElementById('k3Info').innerHTML = `<strong>KGÜ 5.6(b):</strong> Yalnızca F₁ = 6 Hz harmonik bileşeninin geçmesi için F − 1 &lt; 6 &lt; F + 1 ⇒ <strong>5 &lt; F &lt; 7</strong> şartı sağlanmalıdır. Şu an F = ${bpF.toFixed(2)} → <strong>${ok6 ? '✓ Yalnız 6 Hz geçiyor!' : 'Şart sağlanmıyor!'}</strong>`;
      }
    }

    mount.addEventListener('click', (e) => {
      const mb = e.target.closest('[data-k3m]');
      if (mb) { mode = mb.dataset.k3m; mount.querySelectorAll('[data-k3m]').forEach((b) => b.classList.toggle('active', b === mb)); render(); }
    });
    document.getElementById('k3Alpha').addEventListener('input', (e) => { alpha = parseFloat(e.target.value); document.getElementById('k3AlphaV').textContent = alpha.toFixed(2); render(); });
    document.getElementById('k3F').addEventListener('input', (e) => { bpF = parseFloat(e.target.value); document.getElementById('k3FV').textContent = bpF.toFixed(2); render(); });
    render();
  }

  /* ---------- 9. LAB K4: KGÜ 6.4 PDF/CDF, 6.5 TRAPEZ & 6.7 GAUSS AKF ---------- */
  function initKlabPdfAkf() {
    const mount = document.getElementById('klab-pdf-akf');
    if (!mount) return;
    let mode = '64';
    let xLim = 0.30;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-k4m="64">KGÜ 6.4: Üçgen PDF p_s(x) = 2Λ(2x)</button>
          <button type="button" class="lab-preset-btn" data-k4m="65">KGÜ 6.5: Düzgün * Düzgün → Yamuk p_f(x)</button>
          <button type="button" class="lab-preset-btn" data-k4m="67">KGÜ 6.7(d): Gauss AKF Yankı Çıkışı μ_gg(τ)</button>
        </div>
        <div class="lab-controls" id="k4Ctrl64">
          <div class="lab-slider-row"><span>Üst sınır x (0 &lt; s ≤ x):</span><input type="range" id="k4X" min="0" max="0.5" step="0.02" value="0.30" /><span id="k4XV">0.30</span></div>
        </div>
        <div class="lab-svg-wrap" id="k4Svg"></div>
        <div class="lab-readout" id="k4Info"></div>
      </div>
    `;

    function render() {
      document.getElementById('k4Ctrl64').style.display = mode === '64' ? 'flex' : 'none';
      const W = 720, H = 220, cx = 360, baseY = 178;

      if (mode === '64') {
        const sx = (x) => cx + x * 460;
        const sy = (p) => baseY - p * 62;
        const pxLim = 2 * (1 - 2 * xLim);
        const prob = 2 * xLim - 2 * xLim * xLim;
        const shade = `${sx(0)},${baseY} ${sx(0)},${sy(2)} ${sx(xLim)},${sy(pxLim)} ${sx(xLim)},${baseY}`;
        document.getElementById('k4Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <polygon points="${shade}" fill="var(--accent-green)" fill-opacity="0.30" />
            <polygon points="${sx(-0.5)},${baseY} ${sx(0)},${sy(2)} ${sx(0.5)},${baseY}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8" />
            <line x1="60" y1="${baseY}" x2="660" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="26" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            <line x1="${sx(xLim)}" y1="${baseY}" x2="${sx(xLim)}" y2="${sy(pxLim)}" stroke="var(--accent-green)" stroke-width="2.2" />
            <text x="${sx(-0.5)}" y="${baseY + 18}" text-anchor="middle" font-size="11" fill="var(--text-muted)">−0,5</text>
            <text x="${sx(0)}" y="${baseY + 18}" text-anchor="middle" font-size="11" fill="var(--text-muted)">0</text>
            <text x="${sx(xLim)}" y="${baseY + 18}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">${xLim.toFixed(2)}</text>
            <text x="${sx(0.5)}" y="${baseY + 18}" text-anchor="middle" font-size="11" fill="var(--text-muted)">+0,5</text>
            <text x="64" y="30" font-size="11.5" font-weight="800" fill="var(--accent-green)">P(0 &lt; s ≤ ${xLim.toFixed(2)}) = P_s(${xLim.toFixed(2)}) − 0,5 = ${prob.toFixed(4)} (${(prob * 100).toFixed(1)}%)</text>
          </svg>
        `;
        document.getElementById('k4Info').innerHTML = `<strong>KGÜ 6.4:</strong> a = 2 (toplam alan 1) • m_s = 0 • σ_s² = 1/24 ≈ 0,0417 • x = 0,30 için P(0 &lt; s ≤ 0,3) = <strong>0,42</strong>!`;
      } else if (mode === '65') {
        const sx = (x) => 80 + ((x + 5) / 12) * 560;
        const sy = (p) => baseY - p * 680;
        const pts = `${sx(-4)},${baseY} ${sx(0)},${sy(1 / 6)} ${sx(2)},${sy(1 / 6)} ${sx(6)},${baseY}`;
        const ticks = [-4, -2, 0, 1, 2, 4, 6].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${v}</text>
        `).join('');
        document.getElementById('k4Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="40" y1="${baseY}" x2="680" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${sx(0)}" y1="26" x2="${sx(0)}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            <polygon points="${pts}" fill="var(--accent-amber)" fill-opacity="0.26" stroke="var(--accent-amber)" stroke-width="2.8" />
            <text x="${sx(1)}" y="${sy(1 / 6) - 10}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-amber)">Yükseklik = 1/6 • Üst Düzlük [0, 2] • Destek [−4, 6]</text>
            ${ticks}
          </svg>
        `;
        document.getElementById('k4Info').innerHTML = `<strong>KGÜ 6.5(c):</strong> Bağımsız iki rastgele sinyalin toplamının PDF’si konvolüsyondur: p_f = p_s * p_n. Destek [−1+(−3), 3+3] = <strong>[−4, 6]</strong>, üst düzlük genişliği 6 − 4 = 2 (<strong>[0, 2]</strong>), yükseklik = <strong>1/6</strong>, alan = ½·(10+2)·(1/6) = <strong>1 ✓</strong>!`;
      } else {
        const sx = (t) => cx + t * 72;
        const sy = (v) => baseY - v * 62;
        let pathD = '';
        for (let i = 0; i <= 280; i++) {
          const tau = -4.2 + (i / 280) * 8.4;
          const v = 2 * Math.exp(-Math.PI * tau * tau) + Math.exp(-Math.PI * (tau - 2) * (tau - 2)) + Math.exp(-Math.PI * (tau + 2) * (tau + 2));
          pathD += (i === 0 ? 'M' : 'L') + `${sx(tau).toFixed(1)},${sy(v).toFixed(1)} `;
        }
        const ticks = [-4, -2, 0, 2, 4].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${v}</text>
        `).join('');
        document.getElementById('k4Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="40" y1="${baseY}" x2="680" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="24" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            <path d="${pathD}" fill="none" stroke="var(--accent-purple)" stroke-width="2.8" />
            ${ticks}
            <text x="48" y="30" font-size="11.5" font-weight="800" fill="var(--accent-purple)">μ_gg(τ) = 2a·e^(−πτ²) + a·e^(−π(τ−2)²) + a·e^(−π(τ+2)²) (3 Gauss Tepesi!)</text>
          </svg>
        `;
        document.getElementById('k4Info').innerHTML = `<strong>KGÜ 6.7(d) Wiener-Lee:</strong> h(t) = δ(t) + δ(t−2) ⇒ φ_hh(τ) = 2δ(τ) + δ(τ+2) + δ(τ−2). Kovaryans μ_gg = μ_ss * φ_hh olduğu için τ = 0’da <strong>2a</strong>, τ = ±2’de <strong>a</strong> yüksekliğinde 3 Gauss tepesi oluşur!`;
      }
    }

    mount.addEventListener('click', (e) => {
      const mb = e.target.closest('[data-k4m]');
      if (mb) { mode = mb.dataset.k4m; mount.querySelectorAll('[data-k4m]').forEach((b) => b.classList.toggle('active', b === mb)); render(); }
    });
    document.getElementById('k4X').addEventListener('input', (e) => { xLim = parseFloat(e.target.value); document.getElementById('k4XV').textContent = xLim.toFixed(2); render(); });
    render();
  }

  /* ---------- 10. 20-QUESTION KGÜ MINI-QUIZ ---------- */
  function initKguQuiz() {
    const mount = document.getElementById('kquiz-mount');
    if (!mount) return;

    const QUESTIONS = [
      { tag: 'Kap. 1 • KGÜ 1.1', q: 's(t) = 0 (t < 3 için) veriliyor. s(1 − t) hangi t aralığında kesinlikle sıfırdır?', opts: ['t > −2', 't < −2', 't > 2', 't < 4'], ans: 0, why: 'Argüman 1 − t < 3 eşitsizliğini çözersen −t < 2 ⇒ t > −2 çıkar! Eksiyle çarparken eşitsizlik yön değiştirir.' },
      { tag: 'Kap. 1 • KGÜ 1.5', q: 'g(t) = t²·s\'\'(t) + t·s\'(t) sistemi hangi özelliklere sahiptir?', opts: ['Lineer VE zamanla değişmez (LTI)', 'Lineerdir AMA zamanla değişir (nicht zeitinvariant)', 'Lineer değildir ama zamanla değişmez', 'Nedensel değildir'], ans: 1, why: 'Türev ve çarpım lineerdir (süperpozisyon tutar), ancak katsayılar (t² ve t) zamana açıkça bağlı olduğu için sistem zamanla değişir!' },
      { tag: 'Kap. 1 • KGÜ 1.8', q: 'rect(t) * rect(t/α) (0 < α ≤ 1) konvolüsyonunun sonucu olan yamuğun yüksekliği ve üst düzlük genişliği nedir?', opts: ['Yükseklik 1, üst düzlük α', 'Yükseklik α, üst düzlük 1 − α', 'Yükseklik α/2, üst düzlük 1 + α', 'Her zaman üçgendir'], ans: 1, why: 'Küçük darbe (genişlik α) büyük darbenin (genişlik 1) tamamen içine girdiğinde örtüşme alanı sabit α olur; bu tam örtüşme |t| ≤ (1−α)/2 yani 1 − α boyunca sürer.' },
      { tag: 'Kap. 1 • KGÜ 1.10', q: '∑δ(t − nT) * Λ(t) konvolüsyonu hangi iki periyotta TAMAMEN SABİT bir doğru (DC) verir?', opts: ['T = 4 ve T = 2', 'T = 2 ve T = 3/2', 'T = 1 (g=1) ve T = 1/2 (g=2)', 'Hiçbir T değerinde sabit olmaz'], ans: 2, why: 'T = 1 iken komşu üçgenlerin eğimleri (+1 ve −1) her yerde 1’e tamamlanır. T = 1/2 iken iki kat sık dizildiği için her yerde g(t) = 2 sabit çıkar!' },
      { tag: 'Kap. 1 • KGÜ 1.12', q: 'e^(j2πf₀t) * rect(t) = 0 olması için f₀ hangi değerleri almalıdır?', opts: ['f₀ = 0', 'f₀ = k ∈ ℤ \\ {0} (sıfır hariç tam sayılar)', 'f₀ = (2k+1)/2', 'Tüm f₀ ∈ ℝ'], ans: 1, why: 'rect(t) ∘─● si(πf). Özfonksiyon özelliğiyle çıkış si(πf₀)·e^(j2πf₀t) olur. si(πf₀) = 0 ⇔ f₀ = k ∈ ℤ \\ {0} (f₀=0 iken si(0)=1 ≠ 0!).' },
      { tag: 'Kap. 2 • KGÜ 2.2', q: 'S(p) = (p−1)/[(p+2)(p+3)(p²+p+1)] fonksiyonunun kaç farklı geçerli yakınsama bölgesi (KB/ROC) vardır?', opts: ['2 farklı KB', '3 farklı KB', '4 farklı KB (3 ayrı dikey kutup çizgisi)', '5 farklı KB'], ans: 2, why: 'Kutupların reel kısımları σ = −3, σ = −2 ve σ = −1/2 (eşlenik çift −1/2 ± j√3/2 aynı dikey doğru üstündedir!). 3 dikey doğru p-düzlemini 4 geçerli KB bölgesine ayırır.' },
      { tag: 'Kap. 2 • KGÜ 2.5', q: 'Gerçel ve ÇİFT (gerade) bir s(t) sinyalinin p_P1 = (1/2)e^(jπ/4) kutbu varsa diğer zorunlu 3 kutbu nerededir?', opts: ['Yalnızca eşleniği p_P1* vardır', 'Sadece −p_P1 vardır', 'p_P1*, −p_P1 ve −p_P1* (hem reel hem sanal eksene göre 4’lü simetri!)', 'Hepsi sol yarı düzlemdedir'], ans: 2, why: 'Gerçel ⇒ eşlenik simetri (Re ekseni); Çift ⇒ S(p) = S(−p) yani orijin simetrisi! İkisi birlikte dört kutuplu tam simetrik kare ve −1/√8 < Re{p} < +1/√8 şeridi verir.' },
      { tag: 'Kap. 2 • KGÜ 2.8', q: 'H(p) = 1/[(p−2)(p+1)] sisteminin BIBO-stabil olması için KB hangisi seçilmelidir?', opts: ['Re{p} > 2 (kausal)', '−1 < Re{p} < 2 (çift yanlı, jω eksenini içerir!)', 'Re{p} < −1 (antikausal)', 'Hiçbir KB ile stabil olamaz'], ans: 1, why: 'BIBO kararlılık ⇔ jω ekseni (Re{p}=0) KB içinde olmalıdır! Kutuplar −1 ve +2 olduğundan −1 < Re{p} < 2 şeridi 0’ı kapsar ve stabil (kausal olmayan) sistem verir.' },
      { tag: 'Kap. 3 • KGÜ 3.4', q: 'Gerçel, tek (ungerade), T=2 periyotlu, |k|>1 için S_p(k)=0 ve gücü L=1 olan sinyal(ler) hangisidir?', opts: ['Yalnızca +√2 sin(πt)', '±√2 sin(πt) (iki işaret de geçerli!)', '±cos(πt)', 'Sonsuz tane çözüm vardır'], ans: 1, why: 'Tek ve gerçel ⇒ S_p(0)=0 ve S_p(1) = −S_p(−1) tamamen sanaldır. Parseval: 2|S_p(1)|² = 1 ⇒ |S_p(1)| = 1/√2 ⇒ S_p(1) = ±j/√2 ⇒ s(t) = ±√2 sin(πt)!' },
      { tag: 'Kap. 3 • KGÜ 3.12', q: 'İki APERİYODİK sinyalin konvolüsyonu (g = s * h) periyodik bir sinyal verebilir mi?', opts: ['Hayır, asla veremez', 'Evet! KGÜ 3.12’de h(t)=ε(t)−ε(t−2), f=5’teki bileşeni (si(2π·5)=0) öldürüp yalnız f=√3’ü bırakarak periyodik g(t) üretir', 'Sadece h(t)=δ(t) iken', 'Sadece s(t)=0 iken'], ans: 1, why: 's(t)’de √3 ve 5 oranları irrasyonel olduğu için s aperiodiktir. Dikdörtgen filtre H(5)=0 ile 5 Hz bileşenini tamamen silince tek frekans √3 kalır ⇒ T = 1/√3 periyotlu saf kosinüs!' },
      { tag: 'Kap. 3 • KGÜ 3.13', q: 'Gerçel ve kausal s(t) için ℱ⁻¹{Re{S(f)}} = |t|e^(−|t|) veriliyorsa s(t) nedir?', opts: ['t·e^(−t)ε(t)', '2t·e^(−t)ε(t)', '|t|e^(−|t|)', '2e^(−t)ε(t)'], ans: 1, why: 'Re{S(f)} ∘─● s_g(t) (çift kısım) = ½[s(t)+s(−t)]. Kausal sinyal (t<0 için 0) için t>0’da s(t) = 2·s_g(t) = 2t·e^(−t)ε(t) bulunur!' },
      { tag: 'Kap. 4 • KGÜ 4.5', q: 's₁ (bant 500 Hz) ve s₂ (bant 1000 Hz) sinyallerinin KONVOLÜSYONU g = s₁ * s₂ için en büyük örnekleme aralığı T nedir?', opts: ['T ≤ 1/3000 s (toplam bant 1500 Hz)', 'T ≤ 1/2000 s (maks bant 1000 Hz)', 'T ≤ 1/1000 s = 1 ms (min bant 500 Hz!)', 'T ≤ 1/500 s'], ans: 2, why: 'Zaman alanında konvolüsyon = frekans alanında ÇARPIM (G = S₁·S₂)! Çarpımın desteği kesişim olduğundan bant genişliği min(500, 1000) = 500 Hz’e düşer ⇒ r ≥ 1000 ⇒ T ≤ 10⁻³ s! (Toplam bant 1500 Hz ÇARPIM s₁·s₂ içindir — KGÜ 4.4!)' },
      { tag: 'Kap. 4 • KGÜ 4.8(c)', q: 's(n) = cos(πn² / 8) ayrık zamanlı sinyali periyodik midir? Periyodu M kaçtır?', opts: ['n² yüzünden aperiodiktir', 'Evet, periyodik ve M = 8’dir!', 'Evet, M = 16’dır', 'Evet, M = 4’tür'], ans: 1, why: '(n+M)² = n² + 2nM + M². π(2nM+M²)/8 her n için 2π’nin tam katı olmalı ⇒ 2M/8 ve M²/8 çift sayı olmalı! M=8 için 16/8=2 (çift) ve 64/8=8 (çift) ⇒ M = 8!' },
      { tag: 'Kap. 4 • KGÜ 4.17(c)(ii) PDF Tuzağı', q: 'Çift dizi s₂(n) = δ(n+1) − (5/2)δ(n) + δ(n−1) için S₂(z) = z − 5/2 + z⁻¹ sıfırları (Nullstellen) nelerdir?', opts: ['z_N1 = −1/2, z_N2 = −2 (PDF baskı hatası!)', 'z_N1 = +1/2, z_N2 = +2', 'z_N1 = +1, z_N2 = −1', 'z_N1 = +j/2, z_N2 = −2j'], ans: 1, why: 'z² − (5/2)z + 1 = (z − 1/2)(z − 2) = 0 ⇒ kökler +1/2 ve +2’dir! Resmi PDF S. 50’de yanlışlıkla eksi yazılmıştır; z = 2 koyarsan 2 − 2,5 + 0,5 = 0 doğrulanır.' },
      { tag: 'Kap. 4 • KGÜ 4.18', q: 'Rasyonel H(z) transfer fonksiyonunun (KB: en dış kutbun dışı) KAUSAL olmasının hızlı derece testi nedir?', opts: ['Pay derecesi ≥ payda derecesi (z cinsinden)', 'Pay derecesi ≤ payda derecesi (z cinsinden; yani z→∞ sonlu!)', 'Tüm sıfırlar |z|<1 içinde olmalı', 'Kutup sayısı sıfır sayısından az olmalı'], ans: 1, why: 'Kausal h(n) yalnızca z⁰, z⁻¹, z⁻²,… içerir (pozitif z^+k olamaz). Dolayısıyla z→∞ iken H(z) sonlu kalmalı ⇔ deg_z(Pay) ≤ deg_z(Payda)!' },
      { tag: 'Kap. 5 • KGÜ 5.1', q: 'g(t) = s(t) + α·g(t − T) yankı sisteminin yankıyı tamamen silen ters filtresi h^I(t) nedir?', opts: ['Sonsuz IIR: ∑(−α)^k δ(t−kT)', 'Sonlu FIR: δ(t) − α·δ(t − T)', 'δ(t) + α·δ(t − T)', 'Ters sistem yoktur'], ans: 1, why: 'H(f) = 1 / (1 − αe^(−j2πfT)) olduğundan H^I(f) = 1/H(f) = 1 − αe^(−j2πfT) ⇒ h^I(t) = δ(t) − αδ(t − T)! IIR sistemin tersi burada 2 terimli kararlı FIR’dir.' },
      { tag: 'Kap. 5 • KGÜ 5.6', q: 'h(t) = h₁(t)·sin(2πFt) (H₁(f) = 2rect(f/2)) ideal bandpass sisteminin F−1 referanslı eşdeğer alçak geçiren h_T(t) fonksiyonu neden komplekstir?', opts: ['H_T(f) her zaman gerçeldir', 'H_+(f) = 2H(f)ε(f) spektrumu referans frekansı F−1’e göre simetrik olmadığı (tek tarafa kaydığı) için!', 'sin yerine cos kullanılsaydı da gerçel olmazdı', 'Sadece t<0 için komplekstir'], ans: 1, why: 'Referans frekansı merkez F değil kenar F−1 seçildiği için H_T(f) = −2j·rect((f−1)/2) sıfıra göre asimetriktir; bu frekans kayması zaman alanında e^(+j2πt) çarpanı üretir!' },
      { tag: 'Kap. 6–7 • KGÜ 6.3', q: 'Güç yoğunluğu Φ_ss(f) = N₀ olan beyaz gürültü t = 0’da ideal integratöre bağlanırsa T anındaki ortalama kare değer E{g²(T)} nedir?', opts: ['N₀ / T', 'N₀ · T', 'N₀ · T²', 'Sonsuz (ıraksar)'], ans: 1, why: 'g(T) = ∫₀^T s(τ) dτ ⇒ E{g²(T)} = ∫₀^T ∫₀^T N₀δ(τ₁−τ₂) dτ₁ dτ₂ = ∫₀^T N₀ dτ₁ = N₀·T (Random Walk / Brownian hareket varyansı zamanla doğrusal büyür!).' },
      { tag: 'Kap. 6–7 • KGÜ 6.6', q: 'P(a_n = 1) = 0,1 ve P(a_n = 0) = 0,9 olan ikili NRZ sinyalinin ortalama m_s ve standart sapma σ_s değerleri nelerdir?', opts: ['m_s = 0,5 , σ_s = 0,5', 'm_s = 0,1 , σ_s = 0,09', 'm_s = 0,1 , σ_s = 0,3', 'm_s = 0,9 , σ_s = 0,3'], ans: 2, why: 'Bernoulli: m_s = p = 0,1; E{s²} = 0,1·1² = 0,1; varyans σ_s² = 0,1 − 0,1² = 0,09 ⇒ standart sapma σ_s = √0,09 = 0,3 (0,09 varyanstır, standart sapma değil!).' },
      { tag: 'Kap. 6–7 • KGÜ 6.7', q: 'φ_ss(τ) = a·e^(−πτ²) + c (b=0) Gauss sürecinde ortalama m_s, varyans σ_s² ve toplam güç L_s nasıl okunur?', opts: ['m_s = c, σ_s² = a, L_s = a + c', 'm_s = ±√c, σ_s² = a, L_s = a + c', 'm_s = 0, σ_s² = a + c, L_s = a', 'm_s = √a, σ_s² = c, L_s = a + c'], ans: 1, why: 'τ→∞ iken φ_ss(∞) = m_s² = c ⇒ m_s = ±√c (işaret AKF’den tek başına belirlenemez!). Toplam güç L_s = φ_ss(0) = a + c, varyans σ_s² = L_s − m_s² = a!' }
    ];

    const state = { answered: {}, score: 0 };

    function renderQuiz() {
      const doneCnt = Object.keys(state.answered).length;
      mount.innerHTML = `
        <div class="lab-readout" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <span><strong>Skor:</strong> ${state.score} / ${QUESTIONS.length} &nbsp;|&nbsp; <strong>Çözülen:</strong> ${doneCnt} / ${QUESTIONS.length}</span>
          <button type="button" class="step-btn" id="kquizReset">↻ Testi Sıfırla</button>
        </div>
        ${QUESTIONS.map((item, qi) => {
          const picked = state.answered[qi];
          const isDone = picked !== undefined;
          const isRight = picked === item.ans;
          return `
            <div class="quiz-q">
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px">
                <span class="badge cyan">${item.tag}</span>
                <span style="font-size:12px;color:var(--text-muted)">Soru ${qi + 1} / ${QUESTIONS.length}</span>
              </div>
              <div style="font-weight:700;margin-bottom:8px">${item.q}</div>
              ${item.opts.map((opt, oi) => {
                let cls = 'quiz-opt';
                if (isDone) {
                  if (oi === item.ans) cls += ' correct';
                  else if (oi === picked) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-qi="${qi}" data-oi="${oi}" ${isDone ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}) ${opt}</button>`;
              }).join('')}
              <div class="quiz-feedback ${isDone ? 'show' : ''} ${isRight ? 'ok' : 'err'}">
                <strong>${isRight ? '✓ Doğru!' : '✗ Yanlış — Neden?'}</strong> ${item.why}
              </div>
            </div>
          `;
        }).join('')}
      `;
    }

    mount.addEventListener('click', (e) => {
      if (e.target.id === 'kquizReset') {
        state.answered = {};
        state.score = 0;
        renderQuiz();
        return;
      }
      const btn = e.target.closest('.quiz-opt[data-qi]');
      if (!btn) return;
      const qi = parseInt(btn.dataset.qi, 10);
      const oi = parseInt(btn.dataset.oi, 10);
      if (state.answered[qi] !== undefined) return;
      state.answered[qi] = oi;
      if (oi === QUESTIONS[qi].ans) state.score++;
      renderQuiz();
    });

    renderQuiz();
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return;
    const parts = raw.split('/');
    const secId = decodeURIComponent(parts[0] || '');
    const anchorId = parts[1] ? decodeURIComponent(parts[1]) : '';
    const sec = document.getElementById(secId);
    if (sec && sec.classList.contains('section-view')) {
      window.goKguSec(secId, anchorId || undefined);
    }
  }

  /* ---------- BOOT ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    mountSections();
    initChrome();
    initSteppers();
    initHints();
    initDeTooltips();
    initKlabRectTrap();
    initKlabAliasingCurve();
    initKlabEchoBp();
    initKlabPdfAkf();
    initKguQuiz();
    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);
  });
})();
