(function () {
  'use strict';

  const THEME_KEY = 'rwth_hub_theme_v1';
  const SIDEBAR_KEY = 'rwth_sidebar_collapsed_v1';
  const DONE_KEY = 'rwth_et3_uebung_done_v1';
  const TOTAL_SECS = 7;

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
    const map = window.UEBUNG_SECTIONS || {};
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

  window.goUebungSec = function (secId, anchorId) {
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
      btn.addEventListener('click', () => window.goUebungSec(btn.dataset.sec));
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

  /* ---------- 3. STEP-BY-STEP STEPPER (PREV / NEXT / ALL) ---------- */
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

  /* ---------- 4. PROGRESSIVE HINTS (1-TO-1 PRACTICE CARDS) ---------- */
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

  /* ---------- 5. GERMAN TERM POPOVER TOOLTIPS ---------- */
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

  /* ---------- 6. LAB U1: AUFGABE 2.4 PN-DIAGRAMM & ROC (16 CASES) ---------- */
  function initUlabPnRoc() {
    const mount = document.getElementById('ulab-pn-roc');
    if (!mount) return;

    const CASES = [
      { id: 'a', ok: true, stab: 'Kararsız (jω ekseni KB içinde değil)', side: 'Sağ yanlı (kausal)', roc: 'Re{p} > 0', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[0, 3.6]], hp: '(p − 2) / [p(p + 2)(p + 3)]', ht: 'ε(t)[−1/3 + 2e^(−2t) − (5/3)e^(−3t)]', reason: 'En sağdaki kutup p = 0; KB sağa doğru Re{p} > 0, kutup içermiyor ama jω ekseni sınırdadır (KB içinde değil) → kararsız!' },
      { id: 'b', ok: true, stab: 'Kararsız (jω ekseni KB içinde değil)', side: 'Sol yanlı (antikausal)', roc: 'Re{p} < −3', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-4, -3]], hp: '(p − 2) / [p(p + 2)(p + 3)]', ht: 'ε(−t)[1/3 − 2e^(−2t) + (5/3)e^(−3t)]', reason: 'En soldaki kutup p = −3; KB sola doğru Re{p} < −3, geçerli sol yanlı sinyal. jω ekseni dışarıda → kararsız.' },
      { id: 'c', ok: true, stab: 'Kararsız (jω ekseni KB içinde değil)', side: 'Çift yanlı (zweiseitig)', roc: '−3 < Re{p} < −2', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-3, -2]], hp: 'H₁(p) [Re<−2] + H₂(p) [Re>−3]', ht: 'ε(−t)[1/3 − 2e^(−2t)] − ε(t)(5/3)e^(−3t)', reason: 'İki komşu kutup −3 ve −2 arasında dikey şerit; geçerli çift yanlı sistem. jω (σ=0) şeridin dışında → kararsız.' },
      { id: 'd', ok: true, stab: 'Kararsız (jω sınırdadır, içeride değil)', side: 'Çift yanlı (zweiseitig)', roc: '−2 < Re{p} < 0', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-2, 0]], hp: 'H₁(p)=−(1/3)/p [Re<0] + H₂(p) [Re>−2]', ht: '(1/3)ε(−t) + ε(t)[2e^(−2t) − (5/3)e^(−3t)]', reason: '−2 ve 0 kutupları arasında geçerli şerit. σ=0 kutup olduğu için jω ekseni KB’ye dahil değil → kararsız.' },
      { id: 'e', ok: false, stab: 'Tanımsız (Geçersiz KB!)', side: '—', roc: '0 < Re{p} < 2 (HATALI)', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[0, 2]], hp: '—', ht: '—', reason: 'YANLIŞ! KB (Konvergenzbereich) asla bir sıfır (p_N = 2) tarafından sınırlandırılamaz; yalnızca kutuplar veya ±∞ sınır olur.' },
      { id: 'f', ok: false, stab: 'Tanımsız (Geçersiz KB!)', side: '—', roc: '−3 < Re{p} < 0 (HATALI)', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-3, 0]], hp: '—', ht: '—', reason: 'YANLIŞ! KB’nin içinde p = −2 kutbu bulunuyor. Yakınsama bölgesi asla kutup içeremez!' },
      { id: 'g', ok: false, stab: 'Tanımsız (Geçersiz KB!)', side: '—', roc: 'Parçalı 2 şerit (HATALI)', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-4, -3], [-2, 0]], hp: '—', ht: '—', reason: 'YANLIŞ! KB her zaman tek parçalı (einfach zusammenhängend — deliksiz) bir dikey şerit olmalıdır.' },
      { id: 'h', ok: false, stab: 'Tanımsız (Geçersiz KB!)', side: '—', roc: 'Re{p} > −2 (HATALI)', poles: [[-3, 0], [-2, 0], [0, 0]], zeros: [[2, 0]], strips: [[-2, 3.6]], hp: '—', ht: '—', reason: 'YANLIŞ! f şıkkıyla aynı hata: p = 0 kutbu KB’nin tam içinde kalmış!' },
      { id: 'i', ok: true, stab: 'Kararsız (jω üzerinde kutup ±j2 var)', side: 'Çift yanlı (zweiseitig)', roc: '−1 < Re{p} < 0', poles: [[-1, 0], [0, 2], [0, -2]], zeros: [[2, 0]], strips: [[-1, 0]], hp: '(p − 2) / [(p² + 4)(p + 1)]', ht: '(1/5)[−ε(−t)(3cos 2t + sin 2t) − 3e^(−t)ε(t)]', reason: 'Eşlenik kutuplar ±j2 ve p=−1 arasında geçerli şerit. jω ekseni sınırdadır → kararsız.' },
      { id: 'j', ok: true, stab: 'Kararsız (p=+1 sağ yarı düzlemde)', side: 'Sağ yanlı (kausal)', roc: 'Re{p} > 1', poles: [[1, 0], [-2, 1], [-2, -1]], zeros: [[0, 0]], strips: [[1, 3.6]], hp: 'p / [(p − 1)((p + 2)² + 1)]', ht: '(1/10)[−e^(−2t)(cos t − 7sin t) + e^t]ε(t)', reason: 'Geçerli kausal sistem (Re{p} > 1). jω ekseni dışarıda (e^t büyür) → kararsız.' },
      { id: 'k', ok: false, stab: 'Tanımsız (Reel sistem değil!)', side: '—', roc: 'Re{p} < −2 (eşleniksiz kutup!)', poles: [[-2, 1], [-2, -1], [2, 1]], zeros: [[-1, 0]], strips: [[-4, -2]], hp: '—', ht: '—', reason: 'YANLIŞ! Gerçel zaman fonksiyonlarında kompleks kutuplar mutlaka eşlenik çift (2 ± j) olmalıdır; burada 2+j tek başına!' },
      { id: 'l', ok: false, stab: 'Tanımsız (Sıfırla sınırlanmış!)', side: '—', roc: '−2 < Re{p} < 0 (HATALI)', poles: [[0, 2], [0, -2], [0, 0]], zeros: [[-2, 0]], strips: [[-2, 0]], hp: '—', ht: '—', reason: 'YANLIŞ! Sol sınır p_N = −2 bir sıfır noktasıdır; KB sıfırla sınırlanamaz.' },
      { id: 'm', ok: true, stab: 'Kararsız (p=0’da 3-katlı kutup)', side: 'Sağ yanlı (kausal)', roc: 'Re{p} > 0', poles: [[0, 0, '(3)']], zeros: [[2, 0], [-2, 2], [-2, -2]], strips: [[0, 3.6]], hp: '1 + 2/p − 16/p³', ht: 'δ(t) + 2ε(t) − 8t²ε(t)', reason: '3 kutup (p=0) ve 3 sıfır (eşlenik çift + reel); geçerli kausal sistem, t² büyüdüğü için kararsız!' },
      { id: 'n', ok: false, stab: 'Tanımsız (Parçalı KB!)', side: '—', roc: 'Re<−2 ∪ Re>2 (HATALI)', poles: [[-2, 0], [2, 0]], zeros: [], strips: [[-4, -2], [2, 3.6]], hp: '—', ht: '—', reason: 'YANLIŞ! İki ayrık parçalı KB olamaz (bkz. g şıkkı).' },
      { id: 'o', ok: true, stab: '✓ STABİL! (jω ekseni KB içinde!)', side: 'Çift yanlı (zweiseitig)', roc: '−2 < Re{p} < 2', poles: [[2, 2], [2, -2], [-2, 1], [-2, -1]], zeros: [[0, 0, '(2)']], strips: [[-2, 2]], hp: 'p² / [((p−2)²+4)((p+2)²+1)]', ht: '(1/425)[−ε(−t)e^(2t)(52cos2t+64sin2t) + ε(t)e^(−2t)(−52cost+89sint)]', reason: 'Aufgabe 2.4’teki TEK STABİL SİSTEM! jω ekseni (σ=0) −2 < Re{p} < 2 şeridinin tam ortasında yer alır; t→+∞’da e^(−2t)→0, t→−∞’da e^(2t)→0!' },
      { id: 'p', ok: false, stab: 'Tanımsız (Kutup içeriyor & sıfır sınırı!)', side: '—', roc: '−2 < Re{p} < 2 (HATALI)', poles: [[0, 0, '(4)']], zeros: [[-2, 2], [-2, -2], [2, 2], [2, -2]], strips: [[-2, 2]], hp: '—', ht: '—', reason: 'YANLIŞ! Hem p=0 dört katlı kutbu KB içinde hem de sınırlar ±2 sıfırlarında!' }
    ];

    let cur = 14; // default highlight 'o' (the only stable one!)
    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls" id="ulab1Btns">
          ${CASES.map((c, idx) => `<button type="button" class="lab-preset-btn${idx === cur ? ' active' : ''}" data-cidx="${idx}">2.4(${c.id})${c.id === 'o' ? ' ★' : ''}</button>`).join('')}
        </div>
        <div class="lab-svg-wrap" id="ulab1Svg"></div>
        <div class="lab-readout" id="ulab1Info"></div>
      </div>
    `;

    function render() {
      const c = CASES[cur];
      const W = 540, H = 250, cx = 270, cy = 125, sx = 58, sy = 44;
      const px = (x) => cx + x * sx;
      const py = (y) => cy - y * sy;

      const stripRects = c.strips.map(([x1, x2]) => {
        const a = px(x1), b = px(x2);
        return `<rect x="${a}" y="14" width="${Math.max(2, b - a)}" height="222" fill="${c.ok ? 'var(--accent-cyan)' : 'var(--accent-red)'}" opacity="0.18" />`;
      }).join('');

      const polesSvg = c.poles.map(([x, y, lbl]) => {
        const X = px(x), Y = py(y);
        return `
          <g stroke="var(--accent-red)" stroke-width="2.6">
            <line x1="${X - 6}" y1="${Y - 6}" x2="${X + 6}" y2="${Y + 6}" />
            <line x1="${X - 6}" y1="${Y + 6}" x2="${X + 6}" y2="${Y - 6}" />
          </g>
          ${lbl ? `<text x="${X + 10}" y="${Y - 8}" font-size="11" font-weight="800" fill="var(--accent-red)">${lbl}</text>` : ''}
        `;
      }).join('');

      const zerosSvg = c.zeros.map(([x, y, lbl]) => {
        const X = px(x), Y = py(y);
        return `
          <circle cx="${X}" cy="${Y}" r="6" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.6" />
          ${lbl ? `<text x="${X + 10}" y="${Y - 8}" font-size="11" font-weight="800" fill="var(--rwth-blue)">${lbl}</text>` : ''}
        `;
      }).join('');

      const ticksX = [-3, -2, -1, 1, 2].map((v) => `
        <line x1="${px(v)}" y1="${cy - 4}" x2="${px(v)}" y2="${cy + 4}" stroke="var(--text-muted)" />
        <text x="${px(v)}" y="${cy + 18}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${v}</text>
      `).join('');

      const ticksY = [-2, -1, 1, 2].map((v) => `
        <line x1="${cx - 4}" y1="${py(v)}" x2="${cx + 4}" y2="${py(v)}" stroke="var(--text-muted)" />
        <text x="${cx - 10}" y="${py(v) + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">j${v}</text>
      `).join('');

      document.getElementById('ulab1Svg').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${stripRects}
          <line x1="26" y1="${cy}" x2="${W - 22}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.5" />
          <line x1="${cx}" y1="14" x2="${cx}" y2="${H - 14}" stroke="${c.id === 'o' ? 'var(--accent-green)' : 'var(--text-muted)'}" stroke-width="${c.id === 'o' ? '2.5' : '1.5'}" />
          <text x="${W - 18}" y="${cy - 6}" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--text-muted)">Re{p}</text>
          <text x="${cx + 8}" y="26" font-size="11.5" font-weight="700" fill="var(--text-muted)">Im{p}</text>
          ${ticksX}${ticksY}${polesSvg}${zerosSvg}
          <text x="20" y="28" font-size="12" font-weight="800" fill="${c.ok ? 'var(--accent-green)' : 'var(--accent-red)'}">
            Aufgabe 2.4(${c.id}): ${c.ok ? '✓ GEÇERLİ KB' : '✗ GEÇERSİZ KB'}
          </text>
        </svg>
      `;

      document.getElementById('ulab1Info').innerHTML = `
        <div><strong>KB (ROC):</strong> ${c.roc} &nbsp;|&nbsp; <strong>Tip:</strong> ${c.side} &nbsp;|&nbsp; <strong>Durum:</strong> ${c.stab}</div>
        <div style="margin-top:5px"><strong>Neden?</strong> ${c.reason}</div>
        ${c.ok ? `<div style="margin-top:5px"><strong>H(p)</strong> = ${c.hp}<br/><strong>h(t)</strong> = ${c.ht}</div>` : ''}
      `;
    }

    mount.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cidx]');
      if (!btn) return;
      cur = parseInt(btn.dataset.cidx, 10);
      mount.querySelectorAll('[data-cidx]').forEach((b, i) => b.classList.toggle('active', i === cur));
      render();
    });
    render();
  }

  /* ---------- 7. LAB U2: AUFGABE 4.2 & 4.26 ALIASING + BANDPASS ---------- */
  function initUlabAliasingBp() {
    const mount = document.getElementById('ulab-aliasing-bp');
    if (!mount) return;
    let mode = '42'; // '42' or '426'
    let rateRatio = 0.75; // r / F

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-u2m="42">Aufgabe 4.2: cos(2πFt) &amp; TP f_g=1,2F</button>
          <button type="button" class="lab-preset-btn" data-u2m="426">Aufgabe 4.26: Bandpass f₀ &lt; |f| &lt; 2f₀ (r = 2f₀)</button>
        </div>
        <div class="lab-controls" id="ulab2Sub">
          <button type="button" class="lab-preset-btn active" data-u2r="0.75">r₁ = 3/4 F (3 kosinüs!)</button>
          <button type="button" class="lab-preset-btn" data-u2r="1.25">r₂ = 5/4 F (2 kosinüs)</button>
          <button type="button" class="lab-preset-btn" data-u2r="2.25">r₃ = 9/4 F (Hatasız!)</button>
          <div class="lab-slider-row">
            <span>Özel r / F:</span>
            <input type="range" id="u2Slider" min="0.5" max="3.0" step="0.05" value="0.75" />
            <span id="u2Val">0.75</span>
          </div>
        </div>
        <div class="lab-svg-wrap" id="ulab2Svg"></div>
        <div class="lab-readout" id="ulab2Info"></div>
      </div>
    `;

    function render() {
      const sub = document.getElementById('ulab2Sub');
      if (sub) sub.style.display = mode === '42' ? 'flex' : 'none';
      const W = 720, H = 220, cx = 360, baseY = 175;

      if (mode === '42') {
        const fg = 1.2;
        const fMax = 2.6;
        const sx = (f) => cx + (f / fMax) * 320;
        const lines = [];
        const passed = new Set();
        for (let n = -4; n <= 4; n++) {
          [n * rateRatio - 1, n * rateRatio + 1].forEach((pos) => {
            if (Math.abs(pos) <= fMax + 0.01) {
              const inside = Math.abs(pos) < fg - 1e-6;
              const isOrig = Math.abs(Math.abs(pos) - 1) < 1e-6;
              lines.push({ pos, inside, isOrig });
              if (inside && pos >= -1e-6) passed.add(Math.round(Math.abs(pos) * 1000) / 1000);
            }
          });
        }
        const impulsesSvg = lines.map((it) => {
          const x = sx(it.pos);
          const col = it.isOrig ? 'var(--rwth-blue)' : (it.inside ? 'var(--accent-red)' : 'var(--text-muted)');
          const h = it.isOrig ? 105 : 88;
          return `
            <line x1="${x}" y1="${baseY}" x2="${x}" y2="${baseY - h}" stroke="${col}" stroke-width="${it.inside ? 2.6 : 1.7}" />
            <polygon points="${x},${baseY - h - 7} ${x - 4},${baseY - h + 2} ${x + 4},${baseY - h + 2}" fill="${col}" />
          `;
        }).join('');

        const ticks = [-2, -1.2, -1, 0, 1, 1.2, 2].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="${Math.abs(v) === 1.2 ? 'var(--accent-green)' : 'var(--text-muted)'}">${v}F</text>
        `).join('');

        document.getElementById('ulab2Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${sx(-fg)}" y="46" width="${sx(fg) - sx(-fg)}" height="${baseY - 46}" fill="var(--accent-green)" opacity="0.12" stroke="var(--accent-green)" stroke-dasharray="5,4" stroke-width="1.8" />
            <text x="${sx(fg) - 6}" y="62" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-green)">İdeal TP: |f| ≤ 1,2F</text>
            <line x1="25" y1="${baseY}" x2="${W - 25}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            ${ticks}${impulsesSvg}
            <text x="30" y="28" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">Mavi = Orijinal ±F | Kırmızı = TP içine giren Alias bileşeni</text>
          </svg>
        `;

        const freqs = Array.from(passed).sort((a, b) => a - b);
        const clean = rateRatio > 2.2;
        document.getElementById('ulab2Info').innerHTML = `
          <div><strong>r = ${rateRatio.toFixed(2)}·F</strong> &nbsp;|&nbsp; İlk Alias konumu: |r − F| = ${Math.abs(rateRatio - 1).toFixed(2)}·F &nbsp;|&nbsp; TP Sınırı: f_g = 1,20·F</div>
          <div style="margin-top:5px"><strong>TP çıkışındaki pozitif frekanslar:</strong> ${freqs.map((f) => `${f.toFixed(2)}F`).join(' , ')} → <strong>${clean ? '✓ HATASIZ REKONSTRÜKSİYON (r > 2,2F!)' : 'ALIASING! Ek hayalet kosinüs(ler) geçti.'}</strong></div>
        `;
      } else {
        // Aufgabe 4.26 Bandpass sampling: S(f) on (-2f0,-f0) and (f0,2f0), sampled at r = 2f0
        const fMax = 4.2;
        const sx = (f) => cx + (f / fMax) * 320;
        const copies = [];
        for (let k = -2; k <= 2; k++) {
          const shift = k * 2;
          // positive lobe [1+shift, 2+shift] and negative lobe [-2+shift, -1+shift]
          copies.push({ a: 1 + shift, b: 2 + shift, orig: k === 0 });
          copies.push({ a: -2 + shift, b: -1 + shift, orig: k === 0 });
        }
        const lobesSvg = copies.map((lb) => {
          if (lb.b < -fMax || lb.a > fMax) return '';
          const xa = sx(lb.a), xb = sx(lb.b), xm = (xa + xb) / 2;
          const col = lb.orig ? 'var(--rwth-blue)' : 'var(--accent-amber)';
          return `<polygon points="${xa},${baseY} ${xm},${baseY - 82} ${xb},${baseY}" fill="${col}" fill-opacity="0.22" stroke="${col}" stroke-width="2" />`;
        }).join('');

        const bpSvg = `
          <rect x="${sx(1)}" y="72" width="${sx(2) - sx(1)}" height="${baseY - 72}" fill="var(--accent-green)" fill-opacity="0.14" stroke="var(--accent-green)" stroke-width="2.2" stroke-dasharray="5,4" />
          <rect x="${sx(-2)}" y="72" width="${sx(-1) - sx(-2)}" height="${baseY - 72}" fill="var(--accent-green)" fill-opacity="0.14" stroke="var(--accent-green)" stroke-width="2.2" stroke-dasharray="5,4" />
        `;
        const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((v) => `
          <line x1="${sx(v)}" y1="${baseY - 4}" x2="${sx(v)}" y2="${baseY + 4}" stroke="var(--text-muted)" />
          <text x="${sx(v)}" y="${baseY + 18}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${v === 0 ? '0' : `${v}f₀`}</text>
        `).join('');

        document.getElementById('ulab2Svg').innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            ${lobesSvg}${bpSvg}
            <line x1="25" y1="${baseY}" x2="${W - 25}" y2="${baseY}" stroke="var(--text-muted)" stroke-width="1.5" />
            <line x1="${cx}" y1="22" x2="${cx}" y2="${baseY + 10}" stroke="var(--text-muted)" stroke-width="1.4" />
            ${ticks}
            <text x="30" y="28" font-size="11.5" font-weight="800" fill="var(--accent-green)">Mavi = Orijinal S(f) | Turuncu = 2f₀ kaydırılmış kopyalar (ÇAKIŞMA YOK!) | Yeşil = İdeal Bandpass (f_m = 1,5f₀, B = f₀)</text>
          </svg>
        `;

        document.getElementById('ulab2Info').innerHTML = `
          <div><strong>Bant Geçiren Örnekleme (Aufgabe 4.26):</strong> En yüksek frekans 2f₀ olmasına rağmen bant genişliği yalnızca B = f₀!</div>
          <div style="margin-top:5px">r = 2f₀ ile kopyalar tam boşluklara [0, f₀] ve [−f₀, 0] oturur, <strong>Aliasing oluşmaz!</strong> Geri kazanım: Kazancı 1/r = 1/(2f₀), merkez frekansı <strong>3/2 f₀</strong>, bant genişliği <strong>f₀</strong> olan ideal <strong>Bandpass</strong>.</div>
        `;
      }
    }

    mount.addEventListener('click', (e) => {
      const mb = e.target.closest('[data-u2m]');
      if (mb) {
        mode = mb.dataset.u2m;
        mount.querySelectorAll('[data-u2m]').forEach((b) => b.classList.toggle('active', b.dataset.u2m === mode));
        render();
        return;
      }
      const rb = e.target.closest('[data-u2r]');
      if (rb) {
        rateRatio = parseFloat(rb.dataset.u2r);
        const sl = document.getElementById('u2Slider');
        const vl = document.getElementById('u2Val');
        if (sl) sl.value = String(rateRatio);
        if (vl) vl.textContent = rateRatio.toFixed(2);
        mount.querySelectorAll('[data-u2r]').forEach((b) => b.classList.toggle('active', b === rb));
        render();
      }
    });

    const sl = document.getElementById('u2Slider');
    if (sl) {
      sl.addEventListener('input', () => {
        rateRatio = parseFloat(sl.value);
        document.getElementById('u2Val').textContent = rateRatio.toFixed(2);
        mount.querySelectorAll('[data-u2r]').forEach((b) => b.classList.remove('active'));
        render();
      });
    }
    render();
  }

  /* ---------- 8. LAB U3: Z-PLANE & UNIT CIRCLE EXPLORER ---------- */
  function initUlabZplane() {
    const mount = document.getElementById('ulab-zplane');
    if (!mount) return;
    let p1 = 0.33, p2 = 2.0, rocMode = 'ring'; // 'outer', 'ring', 'inner'

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-zpre="416">Aufgabe 4.16 (1/3 &amp; 2)</button>
          <button type="button" class="lab-preset-btn" data-zpre="417">Aufgabe 4.17 (1/4 &amp; 1/3)</button>
          <button type="button" class="lab-preset-btn" data-zpre="421">Aufgabe 4.21 (−0,62 &amp; 1,62)</button>
          <button type="button" class="lab-preset-btn" data-zroc="outer">KB: |z| &gt; r_max (Kausal)</button>
          <button type="button" class="lab-preset-btn active" data-zroc="ring">KB: r_min &lt; |z| &lt; r_max (Çift Yanlı)</button>
          <button type="button" class="lab-preset-btn" data-zroc="inner">KB: |z| &lt; r_min (Antikausal)</button>
        </div>
        <div class="lab-controls">
          <div class="lab-slider-row"><span>Kutup |z_P1|:</span><input type="range" id="zp1" min="0.15" max="1.8" step="0.05" value="0.33" /><span id="zp1v">0.33</span></div>
          <div class="lab-slider-row"><span>Kutup |z_P2|:</span><input type="range" id="zp2" min="0.2" max="2.2" step="0.05" value="2.00" /><span id="zp2v">2.00</span></div>
        </div>
        <div class="lab-svg-wrap" id="ulab3Svg"></div>
        <div class="lab-readout" id="ulab3Info"></div>
      </div>
    `;

    function render() {
      const rMin = Math.min(p1, p2);
      const rMax = Math.max(p1, p2);
      const W = 440, H = 260, cx = 220, cy = 130, sc = 56;
      const inUnit = (rocMode === 'outer' && rMax < 1) ||
                     (rocMode === 'inner' && rMin > 1) ||
                     (rocMode === 'ring' && rMin < 1 && rMax > 1);

      let rocSvg = '';
      if (rocMode === 'outer') {
        rocSvg = `
          <rect x="20" y="10" width="400" height="240" fill="var(--accent-cyan)" opacity="0.16" />
          <circle cx="${cx}" cy="${cy}" r="${rMax * sc}" fill="var(--surface)" stroke="var(--accent-red)" stroke-dasharray="4,3" stroke-width="1.8" />
        `;
      } else if (rocMode === 'inner') {
        rocSvg = `<circle cx="${cx}" cy="${cy}" r="${rMin * sc}" fill="var(--accent-cyan)" opacity="0.20" stroke="var(--accent-red)" stroke-dasharray="4,3" stroke-width="1.8" />`;
      } else {
        rocSvg = `
          <circle cx="${cx}" cy="${cy}" r="${rMax * sc}" fill="var(--accent-cyan)" opacity="0.20" stroke="var(--accent-red)" stroke-dasharray="4,3" stroke-width="1.8" />
          <circle cx="${cx}" cy="${cy}" r="${rMin * sc}" fill="var(--surface)" stroke="var(--accent-red)" stroke-dasharray="4,3" stroke-width="1.8" />
        `;
      }

      const drawX = (r) => {
        const X = cx + r * sc;
        return `<g stroke="var(--accent-red)" stroke-width="2.6"><line x1="${X - 6}" y1="${cy - 6}" x2="${X + 6}" y2="${cy + 6}" /><line x1="${X - 6}" y1="${cy + 6}" x2="${X + 6}" y2="${cy - 6}" /></g>`;
      };

      document.getElementById('ulab3Svg').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${rocSvg}
          <circle cx="${cx}" cy="${cy}" r="${sc}" fill="none" stroke="${inUnit ? 'var(--accent-green)' : 'var(--accent-amber)'}" stroke-width="2.4" />
          <line x1="20" y1="${cy}" x2="${W - 20}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.3" />
          <line x1="${cx}" y1="10" x2="${cx}" y2="${H - 10}" stroke="var(--text-muted)" stroke-width="1.3" />
          ${drawX(p1)}${drawX(p2)}
          <text x="${cx + sc + 5}" y="${cy - 8}" font-size="11" font-weight="800" fill="${inUnit ? 'var(--accent-green)' : 'var(--accent-amber)'}">|z| = 1</text>
          <text x="${W - 24}" y="${cy - 6}" text-anchor="end" font-size="11" fill="var(--text-muted)">Re{z}</text>
          <text x="${cx + 7}" y="22" font-size="11" fill="var(--text-muted)">Im{z}</text>
        </svg>
      `;

      const rocStr = rocMode === 'outer' ? `|z| > ${rMax.toFixed(2)} (Sağ yanlı / Kausal)`
        : (rocMode === 'inner' ? `|z| < ${rMin.toFixed(2)} (Sol yanlı / Antikausal)`
          : `${rMin.toFixed(2)} < |z| < ${rMax.toFixed(2)} (Çift yanlı)`);
      document.getElementById('ulab3Info').innerHTML = `
        <div><strong>KB (ROC):</strong> ${rocStr}</div>
        <div style="margin-top:5px"><strong>Birim Çember |z|=1 KB içinde mi?</strong> ${inUnit ? '✓ EVET → Sistem BIBO-STABİL ve DTFT (z = e^(j2πf)) VARDIR!' : '✗ HAYIR → Sistem KARARSIZ ve DTFT yakınsamaz!'}</div>
      `;
    }

    mount.addEventListener('click', (e) => {
      const pb = e.target.closest('[data-zpre]');
      if (pb) {
        const k = pb.dataset.zpre;
        if (k === '416') { p1 = 0.33; p2 = 2.0; rocMode = 'ring'; }
        else if (k === '417') { p1 = 0.25; p2 = 0.33; rocMode = 'outer'; }
        else if (k === '421') { p1 = 0.62; p2 = 1.62; rocMode = 'outer'; }
        document.getElementById('zp1').value = String(p1);
        document.getElementById('zp2').value = String(p2);
        document.getElementById('zp1v').textContent = p1.toFixed(2);
        document.getElementById('zp2v').textContent = p2.toFixed(2);
        mount.querySelectorAll('[data-zpre]').forEach((b) => b.classList.toggle('active', b === pb));
        mount.querySelectorAll('[data-zroc]').forEach((b) => b.classList.toggle('active', b.dataset.zroc === rocMode));
        render();
        return;
      }
      const rb = e.target.closest('[data-zroc]');
      if (rb) {
        rocMode = rb.dataset.zroc;
        mount.querySelectorAll('[data-zroc]').forEach((b) => b.classList.toggle('active', b === rb));
        render();
      }
    });

    ['zp1', 'zp2'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          p1 = parseFloat(document.getElementById('zp1').value);
          p2 = parseFloat(document.getElementById('zp2').value);
          document.getElementById('zp1v').textContent = p1.toFixed(2);
          document.getElementById('zp2v').textContent = p2.toFixed(2);
          render();
        });
      }
    });
    render();
  }

  /* ---------- 9. LAB U4: AUFGABE 4.27 DFT CALCULATOR ---------- */
  function initUlabDft427() {
    const mount = document.getElementById('ulab-dft-427');
    if (!mount) return;

    const SIGNALS = {
      ai: { name: '4.27 a(i): M=7 (5 adet 1, 2 adet 0)', s: [1, 1, 1, 1, 1, 0, 0] },
      aii: { name: '4.27 a(ii): M=6 (4 adet 1, 2 adet 0)', s: [1, 1, 1, 1, 0, 0] },
      b: { name: '4.27 b: sin(2πn/3)·cos(πn/2), M=12', s: Array.from({ length: 12 }, (_, n) => Math.sin((2 * Math.PI * n) / 3) * Math.cos((Math.PI * n) / 2)) },
      c: { name: '4.27 c: 1 − sin(πn/4), M=4', s: Array.from({ length: 4 }, (_, n) => 1 - Math.sin((Math.PI * n) / 4)) },
      d: { name: '4.27 d: 1 − sin(πn/4), M=12', s: Array.from({ length: 12 }, (_, n) => 1 - Math.sin((Math.PI * n) / 4)) }
    };
    let curKey = 'b';

    mount.innerHTML = `
      <div class="lab-card">
        <div class="lab-controls">
          ${Object.keys(SIGNALS).map((k) => `<button type="button" class="lab-preset-btn${k === curKey ? ' active' : ''}" data-dftk="${k}">${SIGNALS[k].name}</button>`).join('')}
        </div>
        <div class="lab-svg-wrap" id="ulab4Svg"></div>
        <div class="lab-readout" id="ulab4Info"></div>
      </div>
    `;

    function computeDft(arr) {
      const M = arr.length;
      const out = [];
      for (let k = 0; k < M; k++) {
        let re = 0, im = 0;
        for (let n = 0; n < M; n++) {
          const ang = (-2 * Math.PI * n * k) / M;
          re += arr[n] * Math.cos(ang);
          im += arr[n] * Math.sin(ang);
        }
        if (Math.abs(re) < 1e-9) re = 0;
        if (Math.abs(im) < 1e-9) im = 0;
        out.push({ k, re, im, mag: Math.hypot(re, im) });
      }
      return out;
    }

    function render() {
      const sig = SIGNALS[curKey];
      const M = sig.s.length;
      const dft = computeDft(sig.s);
      const maxS = Math.max(1, ...sig.s.map(Math.abs));
      const maxD = Math.max(1, ...dft.map((d) => d.mag));

      const W = 740, H = 215;
      function stemPanel(vals, x0, w, title, col, maxV, lblPrefix) {
        const y0 = 148, scY = 92 / maxV;
        const step = (w - 40) / Math.max(1, vals.length - 1 || 1);
        const items = vals.map((v, i) => {
          const x = x0 + 20 + i * step;
          const y = y0 - v * scY;
          return `
            <line x1="${x}" y1="${y0}" x2="${x}" y2="${y}" stroke="${col}" stroke-width="2.4" />
            <circle cx="${x}" cy="${y}" r="4.2" fill="${col}" />
            <text x="${x}" y="${y0 + 16}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${i}</text>
          `;
        }).join('');
        return `
          <text x="${x0 + w / 2}" y="22" text-anchor="middle" font-size="12" font-weight="800" fill="${col}">${title}</text>
          <line x1="${x0 + 8}" y1="${y0}" x2="${x0 + w - 8}" y2="${y0}" stroke="var(--text-muted)" stroke-width="1.3" />
          ${items}
          <text x="${x0 + w / 2}" y="185" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${lblPrefix} = 0 … ${vals.length - 1}</text>
        `;
      }

      document.getElementById('ulab4Svg').innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${stemPanel(sig.s, 10, 345, 'Zaman Dizisi s(n)', 'var(--rwth-blue)', maxS, 'n')}
          <line x1="370" y1="14" x2="370" y2="195" stroke="var(--border)" />
          ${stemPanel(dft.map((d) => d.mag), 385, 345, 'DFT Genlik Spektrumu |S_d(k)|', 'var(--accent-purple)', maxD, 'k')}
        </svg>
      `;

      const rows = dft.map((d) => `k=${d.k}: ${d.re.toFixed(2)}${d.im >= 0 ? '+' : '−'}j${Math.abs(d.im).toFixed(2)} (|S|=${d.mag.toFixed(2)})`).join(' • ');
      document.getElementById('ulab4Info').innerHTML = `<strong>${sig.name}</strong><div style="margin-top:5px;line-height:1.5">${rows}</div>`;
    }

    mount.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dftk]');
      if (!btn) return;
      curKey = btn.dataset.dftk;
      mount.querySelectorAll('[data-dftk]').forEach((b) => b.classList.toggle('active', b.dataset.dftk === curKey));
      render();
    });
    render();
  }

  /* ---------- 10. 20-QUESTION ÜBUNG MINI-QUIZ WITH "NEDEN YANLIŞ?" ---------- */
  function initUebungQuiz() {
    const mount = document.getElementById('uquiz-mount');
    if (!mount) return;

    const QUESTIONS = [
      {
        tag: 'Kap. 1 • Aufgabe 1.1',
        q: 'RL yüksek geçiren devrede (çıkış bobin L üzerinden, T = L/R) F → 0 iken |H(F)| ve faz φ(F) nereye yaklaşır?',
        opts: ['|H| → 0 ve φ → +π/2 (+90°)', '|H| → 1 ve φ → 0°', '|H| → 0 ve φ → −π/2 (−90°)', '|H| → 1/√2 ve φ → +π/4'],
        ans: 0,
        why: 'H(F) = j2πFT / (1 + j2πFT) olduğundan F→0 iken pay j2πFT sıfıra gider; pozitif sanal j çarpanı fazı arctan(1/(2πFT)) → +π/2 yapar. (−π/2 RC alçak geçirende F→∞ sınırında çıkar!)'
      },
      {
        tag: 'Kap. 1 • Aufgabe 1.4',
        q: 'g(t) = s(t/3) ("Dehnung" — zaman genişletme) sistemi LTI midir?',
        opts: ['Lineer VE zamanla değişmez (LTI)', 'Lineerdir AMA zamanla değişir (nicht zeitinvariant)', 'Lineer değildir ama zamanla değişmez', 'Ne lineer ne zamanla değişmez'],
        ans: 1,
        why: 'Süperpozisyon sağlanır (lineer). Ancak girişi t₀ kaydırırsan Tr{s(t−t₀)} = s(t/3 − t₀) olur; oysa çıkışı kaydırırsan g(t−t₀) = s((t−t₀)/3) = s(t/3 − t₀/3) ≠ s(t/3 − t₀)! Bu yüzden zamanla değişir.'
      },
      {
        tag: 'Kap. 1 • Aufgabe 1.6',
        q: 'ε(t) * [e^t · ε(t)] ile [ε(t) * e^t] · ε(t) neden birbirinden farklıdır?',
        opts: ['İkisi eşittir, sadece yazım farkı vardır', 'Çarpma ve Faltung (konvolüsyon) sırası değiştirilemez: ilki ε(t)(e^t − 1), ikincisi ε(t)·e^t verir', 'İkincisi her zaman sıfırdır', 'İlki yakınsamaz'],
        ans: 1,
        why: 'İlkinde alt sınır τ=0’dan t’ye entegre edilir: e^t − 1. İkincisinde alt sınır −∞’dan t’ye entegre edilip sonradan ε(t) ile kesilir: e^t − 0 = e^t! Parantez sırası sonucu tamamen değiştirir.'
      },
      {
        tag: 'Kap. 1 • Aufgabe 1.12',
        q: 'h(t) = (1/T)ε(t)e^(−t/T) (T > 0) dürtü yanıtlı RC sistemi neden BIBO (amplitudenstabil) kararlıdır?',
        opts: ['Çünkü h(0) = 1/T sonludur', 'Çünkü ∫₀^∞ |h(τ)| dτ = 1 < ∞ (mutlak integrallenebilir)', 'Çünkü t < 0 için 0’dır', 'Çünkü sadece sinüs girişinde sınırlıdır'],
        ans: 1,
        why: 't < 0 için 0 olması Kausalität (nedensellik) şartıdır, kararlılık şartı değil! BIBO kararlılık şartı daima ∫<sub>-∞</sub><sup>∞</sup> |h(τ)| dτ < ∞ olmasıdır (burada değer tam 1 çıkar).'
      },
      {
        tag: 'Kap. 2 • Aufgabe 2.3',
        q: 'Sağ yanlı iki sinyalin S₁(p) (KB: Re{p}>−1) ve S₂(p) (KB: Re{p}>−1) toplamı S₁(p)+S₂(p) için KB neden Re{p}>−2’ye genişledi?',
        opts: ['Toplamda KB daima küçülür, genişleyemez', 'p = −1 noktasındaki kutuplar +1/(p+1) ve −1/(p+1) olarak birbirini yok etti (Pol-Auslöschung)', 'Sıfırlar KB’yi genişletti', 'Sağ yanlı sinyal sol yanlıya dönüştü'],
        ans: 1,
        why: 'Normalde toplamın KB’si en az R₁ ∩ R₂’dir; ancak kutup iptali olursa kalan en sağdaki kutup p = −2 olduğundan KB Re{p} > −2’ye genişler (Üst küme / Obermenge!).'
      },
      {
        tag: 'Kap. 2 • Aufgabe 2.4',
        q: 'Aufgabe 2.4(a)–(p) arasındaki 16 PN diyagramından hangisi HEM geçerli HEM de BIBO-stabil tek sistemdir?',
        opts: ['2.4(a): Re{p} > 0', '2.4(d): −2 < Re{p} < 0', '2.4(o): −2 < Re{p} < 2 (çift yanlı)', '2.4(p): −2 < Re{p} < 2'],
        ans: 2,
        why: '2.4(a) ve 2.4(d)’de jω ekseni sınırdaki kutupta kalır (KB içinde değil). 2.4(p) ise p=0’da 4-katlı kutup içerdiği için geçersizdir! Sadece 2.4(o) jω eksenini kutupsuz şerit içinde barındırır.'
      },
      {
        tag: 'Kap. 2 • Aufgabe 2.6',
        q: 'S(p) = (2p − 1) / [(p + 1)³(p + 4)] (Re{p} > −1) fonksiyonunda (p + 1)³ üç katlı kutbunun ters Laplace terimi −1/(p+1)³ zaman alanında neye dönüşür?',
        opts: ['−e^(−t)ε(t)', '−t·e^(−t)ε(t)', '−(1/2)t²·e^(−t)ε(t)', '−t³·e^(−t)ε(t)'],
        ans: 2,
        why: 'Genel tablo çifti: t^(k−1)/(k−1)! · e^(−at)ε(t) ∘─● 1/(p+a)^k. k=3 olduğundan paydada (3−1)! = 2! = 2 çarpanı mutlaka gelmelidir!'
      },
      {
        tag: 'Kap. 2 • Aufgabe 2.8 & 2.10',
        q: 'İdeal eviren (invertierend) OpAmp şemasında Z₁ girişte, Z₂ geri beslemedeyse H(p) = U₂(p)/U₀(p) nedir?',
        opts: ['+Z₂/Z₁', '−Z₁/Z₂', '−Z₂/Z₁', '1 + Z₂/Z₁'],
        ans: 2,
        why: 'Eviren (invertierend) girişte sanal toprak U₁(p) → 0 olur; akım I₁ = U₀/Z₁ = −U₂/Z₂ olduğundan H(p) = −Z₂/Z₁ çıkar. (1 + Z₂/Z₁ evirmeyen devrenindir!)'
      },
      {
        tag: 'Kap. 3 • Aufgabe 3.2(c)',
        q: 'Kompleks değerli s₃(t) = j·rect(t/T − 1/2) sinyalinin çift (gerade) bileşeni s<sub>3,g</sub>(t) nasıl tanımlanır?',
        opts: ['½[s₃(t) + s₃(−t)]', '½[s₃(t) + s₃*(−t)] (eşlenik şart!)', '½[s₃(t) − s₃*(−t)]', 'Kompleks sinyallerde tanımlanmaz'],
        ans: 1,
        why: 'Kompleks sinyallerde Hermitsel simetri geçerlidir: s_g(t) = ½[s(t) + s*(−t)]. j* = −j olduğundan s₃*(−t) = −j·rect(−t/T − 1/2) olur ve s<sub>3,g</sub>(t) grafikte tek gibi görünse de Hermitsel çifttir!'
      },
      {
        tag: 'Kap. 3 • Aufgabe 3.5',
        q: 'Gerçel ve tam simetrik (vollständig symmetrisch) s_p(t + T/2) = −s_p(t) sinyalinin Fourier serisinde hangi katsayılar kesinlikle sıfırdır?',
        opts: ['Tüm tek katsayılar S_p(2k+1)', 'Tüm çift katsayılar S_p(2k) (DC dahil)', 'Tüm sanal kısımlar Im{S_p(k)}', 'Sadece k = 0'],
        ans: 1,
        why: 'Yarım periyot kaydırma e^(jπk) = (−1)^k çarpanı getirir. (−1)^k = −1 şartı ancak k tek iken sağlanır; k çift (0, ±2, ±4, …) için S_p(2n) = −S_p(2n) ⇒ S_p(2n) = 0!'
      },
      {
        tag: 'Kap. 3 • Aufgabe 3.13',
        q: 'S(f) = (1/2)rect(f/2) spektrumuna karşılık gelen s(t) = si(2πt) sinyalinin toplam alanı ∫s(t)dt ve enerjisi E_s sırasıyla kaçtır?',
        opts: ['Alan = 1, Enerji = 1', 'Alan = 1/2, Enerji = 1/2', 'Alan = 2, Enerji = 1/4', 'Alan = 0, Enerji = 1/2'],
        ans: 1,
        why: 'Alan = S(0) = 1/2! Enerji ise Parseval teoreminden E_s = ∫|S(f)|² df = ∫₋₁¹ (1/2)² df = 2 · (1/4) = 1/2! İkisini de tek satırda frekans alanından bulabilirsin.'
      },
      {
        tag: 'Kap. 3 • Aufgabe 3.15',
        q: 's(t) = exp(j2πFt) kompleks üstelinin Hilbert dönüşümü s(t) * 1/(πt) nedir?',
        opts: ['−j·exp(j2πFt) (F ne olursa olsun)', '−j·sgn(F)·exp(j2πFt) (F=0’da 0, F<0’da +j!)', '+j·exp(j2πFt)', 'sin(2πFt)'],
        ans: 1,
        why: 'Frekans alanında H_Hilbert(f) = −j·sgn(f) ile δ(f − F) çarpılır → −j·sgn(F)·δ(f − F). F işaretine göre −j, 0 veya +j verir!'
      },
      {
        tag: 'Kap. 4A • Aufgabe 4.1',
        q: 'İdeal örnekleme g(t) = s(t)·∑δ(t − nT) tek başına neden LTI değildir?',
        opts: ['Lineer değildir ama zamanla değişmez', 'Lineerdir ama zamanla değişir (nicht zeitinvariant)', 'Çıktısı sınırsızdır', 'Sadece kosinüslerde lineerdir'],
        ans: 1,
        why: 'm(t) = ∑δ(t−nT) girişten bağımsız bir çarpım modülatörüdür: toplamsallık/ölçekleme tutar (lineer), ama girişi t₀ kaydırınca örnekler aynı nT anlarında değil farklı noktalardan alınır (zeitvariant)!'
      },
      {
        tag: 'Kap. 4A • Aufgabe 4.2(c)',
        q: 'cos(2πFt) sinyalini sınır frekansı f_g = 1,2F olan ideal alçak geçirenle hatasız geri kazanmak için minimum örnekleme hızı r ne olmalıdır?',
        opts: ['r > 2F', 'r > 2,2F', 'r > 2,4F', 'r > 1,2F'],
        ans: 1,
        why: 'İlk alias dürtüsü r − F konumundadır. Bu dürtünün f_g = 1,2F filtresinin dışında kalması için r − F > 1,2F ⇒ r > 2,2F gerekir! (Sadece 2F yetmez çünkü filtre 1,2F’ye kadar açıktır!)'
      },
      {
        tag: 'Kap. 4A • Aufgabe 4.5',
        q: 'Basamak eğrisi (Treppenkurve / ZOH) ile bozulan spektrumu düzeltmek için gereken denkleştirme filtresi H(f) nedir?',
        opts: ['si(πfT)·rect(f/(2f_g))', '[1 / si(πfT)] · rect(f/(2f_g))', '1 − si(πfT)', 'rect(f/f_g)'],
        ans: 1,
        why: 'Basamak tutma (rect(t/T) ile konvolüsyon) spektrumu T·si(πfT) ile çarpar. Bunu telafi etmek için geçirme bandında tersi olan 1/si(πfT) ile çarpmak gerekir; 1 − si(πfT) geri besleme kolundaki H_R(f)’dir!'
      },
      {
        tag: 'Kap. 4A • Aufgabe 4.12',
        q: 'g(n) − 2g(n−1) = s(n) + 2s(n−2) sisteminin dürtü yanıtı ve kararlılığı nedir?',
        opts: ['h(n) = 2^n[ε(n) + (1/2)ε(n−2)], kararsız', 'h(n) = (1/2)^n[ε(n) + 2ε(n−2)], stabil', 'h(n) = δ(n) + 2δ(n−2), FIR stabil', 'h(n) = 2^n ε(n), stabil'],
        ans: 0,
        why: 'IIR kısmı h₂(n) = 2^n ε(n), FIR kısmı δ(n) + 2δ(n−2). Konvolüsyon 2^n ε(n) + 2·2^(n−2)ε(n−2) = 2^n[ε(n) + ½ε(n−2)] verir. |b|=2 > 1 olduğu için hızla büyür → kararsız!'
      },
      {
        tag: 'Kap. 4B • Aufgabe 4.16',
        q: 'S(z) = 1 / [(1 − (1/3)z⁻¹)(1 − 2z⁻¹)] fonksiyonunun hangi KB (ROC) bölgesinde DTFT mevcuttur?',
        opts: ['|z| > 2 (kausal)', '|z| < 1/3 (antikausal)', '1/3 < |z| < 2 (çift yanlı)', 'Hepsinde DTFT vardır'],
        ans: 2,
        why: 'DTFT (z = e^(j2πf)), z-düzlemindeki |z| = 1 birim çemberidir! Birim çember yalnızca 1/3 < |z| < 2 halkasının içinde kalır.'
      },
      {
        tag: 'Kap. 4B • Aufgabe 4.24',
        q: 'H₁(z) = (1/2)z⁻¹(1−z⁻¹)/(1−(1/2)z⁻¹)² sisteminin kaskad tersi H₂(z) ile s(n−n₀) elde etmek için fiziksel gerçeklenebilir (kausal) en küçük gecikme n₀ kaçtır?',
        opts: ['n₀ = 0', 'n₀ = 1', 'n₀ = 2', 'Hiçbir n₀ için kausal olmaz'],
        ans: 1,
        why: 'H₂(z) = 2z^(−n₀)·(1/(1−z⁻¹))·(z − 1 + (1/4)z⁻¹) içindeki z^+1 terimi 1 adım geleceğe bakar (δ(n+1))! Bunu nedensel yapmak için z^(−n₀) ile en az n₀ = 1 gecikme eklenmelidir.'
      },
      {
        tag: 'Kap. 4B • Aufgabe 4.26',
        q: 'Spektrumu sadece f₀ < |f| < 2f₀ aralığında sıfırdan farklı bir bant geçiren sinyal r = 2f₀ hızıyla örneklenirse nasıl geri kazanılır?',
        opts: ['Geri kazanılamaz, mutlaka r ≥ 4f₀ gerekir', 'Merkez frekansı 3/2 f₀ ve bant genişliği f₀ olan ideal Bandpass ile hatasız geri kazanılır', 'Sınır frekansı f₀ olan alçak geçirenle geri kazanılır', 'Sınır frekansı 2f₀ olan alçak geçirenle geri kazanılır'],
        ans: 1,
        why: '2f₀ kaydırması negatif lobu [−2f₀, −f₀] → [0, f₀] boşluğuna, pozitif lobu [f₀, 2f₀] → [−f₀, 0] boşluğuna koyar: sıfır çakışma! Orijinal [f₀, 2f₀] lobu ideal Bandpass (f_m = 1,5f₀, B = f₀) ile çekilir.'
      },
      {
        tag: 'Kap. 4B • Aufgabe 4.27(b)',
        q: 's(n) = sin(2πn/3)cos(πn/2) (M = 12) dizisinin DFT’sinde S_d(k) = −j√3·sin(πk/3)·[1 + 2cos(πk/3)] formülünde k = 1 için S_d(1) kaçtır?',
        opts: ['0', '−j3', '+j3', '−j√3'],
        ans: 1,
        why: 'k = 1’de sin(π/3) = √3/2 ve 1 + 2cos(π/3) = 1 + 2(1/2) = 2. Çarpım: −j√3 · (√3/2) · 2 = −j3! (Resmi PDF s.71’deki 1+cos hatasına düşme!)'
      }
    ];

    let answers = {};
    function render() {
      const answered = Object.keys(answers).length;
      const correct = Object.keys(answers).filter((k) => answers[k] === QUESTIONS[k].ans).length;
      mount.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
          <div class="badge success" style="font-size:13px;padding:6px 12px">Puan: ${correct} / ${QUESTIONS.length} (Cevaplanan: ${answered})</div>
          <button type="button" class="btn" id="uquizReset">↺ Testi Sıfırla</button>
        </div>
        ${QUESTIONS.map((item, qi) => {
          const ch = answers[qi];
          const done = ch !== undefined;
          return `
            <div class="quiz-q">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                <span class="badge">${item.tag}</span>
                ${done ? `<span style="font-size:12px;font-weight:800;color:${ch === item.ans ? 'var(--accent-green)' : 'var(--accent-red)'}">${ch === item.ans ? '✓ Doğru' : '✗ Yanlış'}</span>` : ''}
              </div>
              <div style="font-weight:750;margin-bottom:8px">${qi + 1}. ${item.q}</div>
              ${item.opts.map((opt, oi) => {
                let cls = 'quiz-opt';
                if (done) {
                  if (oi === item.ans) cls += ' correct';
                  else if (oi === ch) cls += ' wrong';
                }
                return `<div class="${cls}" data-uqi="${qi}" data-uoi="${oi}"><strong>${String.fromCharCode(65 + oi)})</strong> <span>${opt}</span></div>`;
              }).join('')}
              ${done ? `
                <div class="quiz-feedback" style="background:${ch === item.ans ? 'var(--accent-green-bg)' : 'var(--accent-red-bg)'};border-left:4px solid ${ch === item.ans ? 'var(--accent-green)' : 'var(--accent-red)'}">
                  <strong>${ch === item.ans ? '✓ Harika! Neden doğru?' : '✗ Neden yanlış & doğru mantık:'}</strong> ${item.why}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      `;
    }

    mount.addEventListener('click', (e) => {
      if (e.target.closest('#uquizReset')) {
        answers = {};
        render();
        return;
      }
      const opt = e.target.closest('.quiz-opt[data-uqi]');
      if (!opt) return;
      const qi = parseInt(opt.dataset.uqi, 10);
      const oi = parseInt(opt.dataset.uoi, 10);
      if (answers[qi] !== undefined) return;
      answers[qi] = oi;
      render();
    });
    render();
  }

  /* ---------- 11. SAFE BOOTSTRAP ---------- */
  function safeInit(name, fn) {
    try { fn(); } catch (e) { console.error(`[ET3-Uebung] ${name} init error:`, e); }
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return;
    const parts = raw.split('/');
    const secId = decodeURIComponent(parts[0] || '');
    const anchorId = parts[1] ? decodeURIComponent(parts[1]) : '';
    const sec = document.getElementById(secId);
    if (sec && sec.classList.contains('section-view')) {
      window.goUebungSec(secId, anchorId || undefined);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    safeInit('mountSections', mountSections);
    safeInit('initChrome', initChrome);
    safeInit('initSteppers', initSteppers);
    safeInit('initHints', initHints);
    safeInit('initDeTooltips', initDeTooltips);
    safeInit('initUlabPnRoc', initUlabPnRoc);
    safeInit('initUlabAliasingBp', initUlabAliasingBp);
    safeInit('initUlabZplane', initUlabZplane);
    safeInit('initUlabDft427', initUlabDft427);
    safeInit('initUebungQuiz', initUebungQuiz);
    safeInit('applyHashRoute', applyHashRoute);
    window.addEventListener('hashchange', applyHashRoute);
  });
})();
