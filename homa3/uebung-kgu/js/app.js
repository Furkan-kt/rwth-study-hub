(function () {
  'use strict';

  /* ---------- 1. SAFE STORAGE & MATH HELPERS ---------- */
  const STORAGE_THEME = 'rwth_hub_theme_v1';
  const STORAGE_SIDEBAR = 'rwth_sidebar_collapsed_v1';
  const STORAGE_DONE = 'rwth_hm3_uk_done_v1';

  function safeGet(k, fb) {
    try {
      const v = localStorage.getItem(k);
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
  function safeJsonParse(raw, fb) {
    try {
      const p = JSON.parse(raw);
      return p === null || p === undefined ? fb : p;
    } catch (e) {
      return fb;
    }
  }
  function escHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function normTr(s) {
    if (window.RWTHHub && typeof window.RWTHHub.normTr === 'function') return window.RWTHHub.normTr(s);
    return String(s || '').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }
  function fmtNum(v, d) {
    const dec = d === undefined ? 3 : d;
    if (!Number.isFinite(v)) return '∞';
    const clean = Math.abs(v) < 1e-9 ? 0 : v;
    return clean.toFixed(dec);
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function makePolylinePoints(xs, ys, mapX, mapY) {
    const pts = [];
    for (let i = 0; i < xs.length; i++) {
      if (Number.isFinite(ys[i])) {
        pts.push(`${mapX(xs[i]).toFixed(2)},${mapY(ys[i]).toFixed(2)}`);
      }
    }
    return pts.join(' ');
  }

  /* ---------- 2. SECTION MOUNTING & MATH FALLBACK ---------- */
  function mountSections() {
    const map = window.HM3_UK_SECTIONS || {};
    const convert = (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function')
      ? window.RWTHMath.convertHtml
      : (s) => s;
    Object.keys(map).forEach((id) => {
      if (!map[id]) return;
      const el = document.getElementById(id);
      if (el) el.innerHTML = convert(map[id]);
    });
  }

  /* ---------- 3. CHROME, NAVIGATION, PROGRESS, THEME & SEARCH ---------- */
  let doneSet = new Set();
  const savedDone = safeJsonParse(safeGet(STORAGE_DONE, '[]'), []);
  if (Array.isArray(savedDone)) doneSet = new Set(savedDone);

  let hidePopoverFn = null;

  function getTotalSecs() {
    return document.querySelectorAll('.nav-item[data-sec]').length || 12;
  }

  function updateProgressUI() {
    const navItems = document.querySelectorAll('.nav-item[data-sec]');
    const total = getTotalSecs();
    let count = 0;
    navItems.forEach((btn) => {
      const isDone = doneSet.has(btn.dataset.sec);
      btn.classList.toggle('done', isDone);
      if (isDone) count++;
    });
    document.querySelectorAll('.done-toggle[data-done]').forEach((btn) => {
      const isDone = doneSet.has(btn.dataset.done);
      btn.classList.toggle('checked', isDone);
      btn.textContent = isDone ? '☑ Tamamlandı' : '☐ Tamamlandı İşaretle';
    });
    const pt = document.getElementById('progressText');
    const pb = document.getElementById('progressBar');
    if (pt) pt.textContent = `${count} / ${total} Bölüm`;
    if (pb) pb.style.width = `${Math.round((count / Math.max(total, 1)) * 100)}%`;
  }

  window.goHukSec = function (secId, anchorId) {
    const targetSec = document.getElementById(secId);
    if (!targetSec) return;
    document.querySelectorAll('.section-view').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item[data-sec]').forEach((b) => b.classList.remove('active'));
    targetSec.classList.add('active');
    const navBtn = document.querySelector(`.nav-item[data-sec="${secId}"]`);
    if (navBtn) navBtn.classList.add('active');

    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');
    if (hidePopoverFn) hidePopoverFn();

    if (anchorId) {
      setTimeout(() => {
        const anchor = document.getElementById(anchorId);
        if (anchor) {
          try {
            anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } catch (e) {
            anchor.scrollIntoView();
          }
          const prevOutline = anchor.style.outline;
          const prevOffset = anchor.style.outlineOffset;
          anchor.style.outline = '3px solid var(--accent-cyan)';
          anchor.style.outlineOffset = '4px';
          setTimeout(() => {
            anchor.style.outline = prevOutline;
            anchor.style.outlineOffset = prevOffset;
          }, 1500);
        }
      }, 45);
    } else {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }
  };
  window.goSec = window.goHukSec;

  function initChrome() {
    document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
      btn.addEventListener('click', () => window.goHukSec(btn.dataset.sec));
    });

    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.done-toggle[data-done]');
      if (!btn) return;
      const id = btn.dataset.done;
      if (doneSet.has(id)) doneSet.delete(id);
      else doneSet.add(id);
      safeSet(STORAGE_DONE, JSON.stringify(Array.from(doneSet)));
      updateProgressUI();
    });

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
      safeSet(STORAGE_SIDEBAR, next ? '1' : '0');
      syncSidebarUI();
    }
    if (safeGet(STORAGE_SIDEBAR, '0') === '1') {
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

    const themeBtn = document.getElementById('themeBtn');
    const ICON_SUN = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>';
    const ICON_MOON = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    const isDarkInit = document.documentElement.classList.contains('dark') || safeGet(STORAGE_THEME, 'light') === 'dark';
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
        safeSet(STORAGE_THEME, nextDark ? 'dark' : 'light');
        syncThemeBtn();
      });
    }
    window.addEventListener('storage', (ev) => {
      if (!ev || ev.key !== STORAGE_THEME) return;
      const nextDark = ev.newValue === 'dark';
      document.documentElement.classList.toggle('dark', nextDark);
      document.body.classList.toggle('dark', nextDark);
      syncThemeBtn();
    });

    const navSearch = document.getElementById('navSearch');
    if (navSearch) {
      navSearch.addEventListener('input', () => {
        const q = normTr(navSearch.value.trim());
        const groups = document.querySelectorAll('.nav-group');
        if (groups.length) {
          groups.forEach((grp) => {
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
        } else {
          document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
            const secEl = document.getElementById(btn.dataset.sec);
            const hay = normTr(btn.textContent + ' ' + (secEl ? secEl.textContent : ''));
            btn.style.display = (!q || hay.includes(q)) ? '' : 'none';
          });
        }
      });
    }

    const abbrFilter = document.getElementById('abbrFilter');
    if (abbrFilter) {
      abbrFilter.addEventListener('input', () => {
        const q = normTr(abbrFilter.value.trim());
        document.querySelectorAll('#abbrGrid .abbr-chip').forEach((chip) => {
          chip.style.display = (!q || normTr(chip.textContent).includes(q)) ? '' : 'none';
        });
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
    if (window.ResizeObserver) {
      const tbEl = document.querySelector('.topbar');
      if (tbEl) new window.ResizeObserver(syncHeaderHeight).observe(tbEl);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(syncHeaderHeight).catch(() => {});
    }

    updateProgressUI();
  }

  /* ---------- 4. UNIFIED STEPPERS (PRE-RENDERED + AUTO-INJECT) ---------- */
  function initSteppers() {
    document.querySelectorAll('.stepper').forEach((stepper) => {
      if (stepper.dataset.stepperInit === '1') return;
      const items = Array.from(stepper.children).filter((el) => el.classList.contains('step-item'));
      if (!items.length) return;
      stepper.dataset.stepperInit = '1';

      let shown = 1;
      const hasControls = !!stepper.querySelector('.step-controls') || !!stepper.querySelector('[data-step-action]');

      if (!hasControls) {
        const ctrl = document.createElement('div');
        ctrl.className = 'step-controls';

        const counter = document.createElement('span');
        counter.className = 'step-counter';
        counter.style.fontSize = '13px';
        counter.style.fontWeight = '700';
        counter.style.color = 'var(--rwth-blue)';

        const btnWrap = document.createElement('div');
        btnWrap.style.display = 'flex';
        btnWrap.style.gap = '8px';
        btnWrap.style.flexWrap = 'wrap';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'step-btn';
        prevBtn.dataset.stepAction = 'prev';
        prevBtn.textContent = '◀ Önceki';

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'step-btn primary';
        nextBtn.dataset.stepAction = 'next';

        const allBtn = document.createElement('button');
        allBtn.type = 'button';
        allBtn.className = 'step-btn';
        allBtn.dataset.stepAction = 'all';

        btnWrap.appendChild(prevBtn);
        btnWrap.appendChild(nextBtn);
        btnWrap.appendChild(allBtn);
        ctrl.appendChild(counter);
        ctrl.appendChild(btnWrap);
        stepper.insertBefore(ctrl, stepper.firstChild);
      }

      function sync() {
        items.forEach((it, idx) => {
          const vis = idx < shown;
          it.classList.toggle('revealed', vis);
          it.style.display = vis ? 'block' : 'none';
        });
        const allOpen = shown >= items.length;
        const prevBtn = stepper.querySelector('[data-step-action="prev"]');
        const nextBtn = stepper.querySelector('[data-step-action="next"]');
        const allBtn = stepper.querySelector('[data-step-action="all"]');
        const ctrEl = stepper.querySelector('.step-counter');
        if (ctrEl) ctrEl.textContent = `Adım ${shown} / ${items.length}`;
        if (prevBtn) {
          prevBtn.disabled = shown <= 1;
          prevBtn.style.opacity = shown <= 1 ? '0.55' : '1';
        }
        if (nextBtn) {
          nextBtn.disabled = allOpen;
          nextBtn.style.opacity = allOpen ? '0.6' : '1';
          nextBtn.textContent = allOpen ? '✓ Tüm Adımlar Açık' : `Sonraki Adım (${shown + 1}/${items.length}) ▶`;
        }
        if (allBtn) {
          allBtn.textContent = allOpen ? 'İlk Adıma Dön ↺' : 'Tüm Adımları Göster';
        }
      }

      stepper.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-step-action]');
        if (!btn || !stepper.contains(btn)) return;
        const act = btn.dataset.stepAction;
        if (act === 'next' && shown < items.length) shown++;
        else if (act === 'prev' && shown > 1) shown--;
        else if (act === 'all') shown = shown >= items.length ? 1 : items.length;
        sync();
      });

      sync();
    });
  }

  /* ---------- 5. PROGRESSIVE HINTS (.practice-card) ---------- */
  function initHints() {
    document.body.addEventListener('click', (e) => {
      const btn = e.target.closest('.hint-btn[data-hint]');
      if (!btn) return;
      const card = btn.closest('.practice-card');
      if (!card) return;
      const num = btn.dataset.hint;
      const panel = card.querySelector(`.hint-panel[data-hint-panel="${num}"]`);
      if (!panel) return;
      const isOpen = panel.classList.toggle('open');
      btn.classList.toggle('open', isOpen);
    });
  }

  /* ---------- 6. INLINE MINI-QUIZZES (.mini-quiz) ---------- */
  function initMiniQuizzes() {
    document.body.addEventListener('click', (e) => {
      const opt = e.target.closest('.mq-opt');
      if (!opt) return;
      const mq = opt.closest('.mini-quiz');
      if (!mq || mq.dataset.locked === '1') return;

      const opts = Array.from(mq.querySelectorAll('.mq-opt'));
      const usesDataCorrect = opt.hasAttribute('data-correct');
      let isRight = false;

      if (usesDataCorrect) {
        isRight = opt.dataset.correct === 'true';
        opts.forEach((el) => {
          el.classList.remove('correct', 'wrong');
          if (el.dataset.correct === 'true') el.classList.add('correct');
          else if (el === opt) el.classList.add('wrong');
        });
      } else if (opt.hasAttribute('data-idx') && mq.dataset.ans !== undefined) {
        const ansIdx = Number(mq.dataset.ans);
        const pickedIdx = Number(opt.dataset.idx);
        isRight = pickedIdx === ansIdx;
        opts.forEach((el) => {
          const idx = Number(el.dataset.idx);
          el.classList.remove('correct', 'wrong');
          if (idx === ansIdx) el.classList.add('correct');
          else if (idx === pickedIdx) el.classList.add('wrong');
        });
      } else {
        return;
      }

      mq.dataset.locked = '1';

      const fb = mq.querySelector('.mq-fb');
      if (fb) {
        let msg = '';
        if (opt.dataset.fb) {
          msg = opt.dataset.fb;
        } else if (isRight && fb.dataset.fbCorrect) {
          msg = fb.dataset.fbCorrect;
        } else if (!isRight && fb.dataset.fbWrong) {
          msg = fb.dataset.fbWrong;
        } else if (fb.dataset.fb) {
          msg = fb.dataset.fb;
        } else if (fb.innerHTML.trim()) {
          msg = fb.innerHTML.trim();
        } else {
          msg = isRight
            ? 'Doğru cevap! Kavramı net biçimde yakaladın.'
            : 'Dikkat — yeşil ile işaretlenen doğru seçeneği ve ilgili çözümü incele.';
        }
        const hasIcon = /^[✓✗✓✗]/.test(msg.trim());
        fb.innerHTML = hasIcon ? msg : `${isRight ? '✓ Doğru! ' : '✗ Yanlış! '}${msg}`;
        fb.classList.remove('correct', 'wrong');
        fb.classList.add(isRight ? 'correct' : 'wrong', 'show');
        fb.style.display = 'block';
      }
    });
  }

  /* ---------- 7. GERMAN TERM POPOVER TOOLTIPS (.de-term) ---------- */
  function initDeTooltips() {
    const pop = document.createElement('div');
    pop.className = 'de-popover';
    pop.id = 'dePopover';
    pop.style.display = 'none';
    pop.setAttribute('role', 'tooltip');
    document.body.appendChild(pop);

    let activeEl = null;
    let pinned = false;

    function positionPopover(target) {
      const rect = target.getBoundingClientRect();
      pop.style.display = 'block';
      const pw = pop.offsetWidth || 260;
      const ph = pop.offsetHeight || 64;
      let left = rect.left + rect.width / 2 - pw / 2;
      left = Math.max(10, Math.min(window.innerWidth - pw - 10, left));
      let top = rect.top - ph - 8;
      if (top < 68) top = rect.bottom + 8;
      pop.style.left = `${left}px`;
      pop.style.top = `${top}px`;
    }

    function showPop(el, pin) {
      const tr = el.getAttribute('data-tr');
      if (!tr) return;
      if (activeEl && activeEl !== el) activeEl.classList.remove('active');
      activeEl = el;
      pinned = !!pin;
      el.classList.add('active');
      pop.innerHTML = `<strong>DE · ${escHtml(el.textContent.trim())}</strong><span>TR · ${escHtml(tr)}</span>`;
      positionPopover(el);
    }

    function hidePop() {
      if (activeEl) activeEl.classList.remove('active');
      activeEl = null;
      pinned = false;
      pop.style.display = 'none';
    }
    hidePopoverFn = hidePop;

    document.body.addEventListener('mouseover', (e) => {
      const el = e.target.closest('.de-term[data-tr]');
      if (el && !pinned) showPop(el, false);
    });
    document.body.addEventListener('mouseout', (e) => {
      const el = e.target.closest('.de-term[data-tr]');
      if (el && !pinned && !pop.contains(e.relatedTarget)) hidePop();
    });
    document.body.addEventListener('click', (e) => {
      const el = e.target.closest('.de-term[data-tr]');
      if (el) {
        e.stopPropagation();
        if (activeEl === el && pinned) hidePop();
        else showPop(el, true);
        return;
      }
      if (!pop.contains(e.target)) hidePop();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hidePop();
    });
  }

  /* ---------- 8. LAB 1: BLATT 3 B5 KURVENGEOMETRIE & BLATT 5 B10d 27-ECK (#lab-huk-curves) ---------- */
  function initLabHukCurves() {
    const mount = document.getElementById('lab-huk-curves');
    if (!mount) return;

    let mode = 'b5';
    let curveId = 'g3';
    let uParam = 0.50; // normalized [0, 1] -> hits t=0 on g3!
    let homS = 0.0;

    const CURVES = {
      g1: {
        name: 'γ₁(t) = (cos t, sin t), t ∈ [0, 2π]',
        tMin: 0, tMax: 2 * Math.PI,
        pos: (t) => [Math.cos(t), Math.sin(t)],
        vel: (t) => [-Math.sin(t), Math.cos(t)],
        speed: () => 1,
        einfach: true, geschlossen: true, regulaer: true,
        lenTxt: '2π ≈ 6.283',
        note: 'Birim çember tam 1 kez pozitif (CCW) dönülür: γ₁(0)=γ₁(2π), ara noktalarda çakışma yok ve hız sabit |γ̇₁(t)| = 1 ≠ 0.',
      },
      g2: {
        name: 'γ₂(t) = (cos 2t, sin 2t), t ∈ [0, 2π]',
        tMin: 0, tMax: 2 * Math.PI,
        pos: (t) => [Math.cos(2 * t), Math.sin(2 * t)],
        vel: (t) => [-2 * Math.sin(2 * t), 2 * Math.cos(2 * t)],
        speed: () => 2,
        einfach: false, geschlossen: true, regulaer: true,
        lenTxt: '4π ≈ 12.566',
        note: 'Çift tur çember! γ₂(0) = γ₂(π) = (1, 0) olduğu için KENDİNİ KESER (einfach DEĞİL ✗), fakat kapalı ve |γ̇₂| = 2 ≠ 0 düzenlidir.',
      },
      g3: {
        name: 'γ₃(t) = (t², t³), t ∈ [−1, 1] (Neilsche Parabel)',
        tMin: -1, tMax: 1,
        pos: (t) => [t * t, t * t * t],
        vel: (t) => [2 * t, 3 * t * t],
        speed: (t) => Math.hypot(2 * t, 3 * t * t),
        einfach: true, geschlossen: false, regulaer: false,
        lenTxt: '(13√13 − 8)/27 ≈ 1.440 × 2',
        note: 't ↦ t³ birebir olduğundan einfach ✓! Ancak t = 0 anında γ̇₃(0) = (0, 0) → hız sıfırlanır, keskin sivri uç (cusp) oluşur → regulär DEĞİL ✗!',
      },
      g4: {
        name: 'γ₄(t) = (cos t, sin t, t), t ∈ [0, 3π] (3B Helis)',
        tMin: 0, tMax: 3 * Math.PI,
        pos: (t) => {
          // Isometric 2D projection of (cos t, sin t, t)
          const x = Math.cos(t), y = Math.sin(t), z = (t / (3 * Math.PI)) * 2.2 - 1.1;
          return [0.85 * x - 0.45 * y, 0.32 * x + 0.32 * y + 0.85 * z];
        },
        vel: (t) => {
          const vx = -Math.sin(t), vy = Math.cos(t), vz = 2.2 / (3 * Math.PI);
          return [0.85 * vx - 0.45 * vy, 0.32 * vx + 0.32 * vy + 0.85 * vz];
        },
        speed: () => Math.SQRT2,
        einfach: true, geschlossen: false, regulaer: true,
        lenTxt: '3π√2 ≈ 13.329',
        note: '3B sarmal (1.5 tur): z(t) = t kesin artan olduğundan kendini hiç kesmez (einfach ✓), açık (γ₄(0) ≠ γ₄(3π)) ve |γ̇₄| = √2 ≠ 0 (regulär ✓).',
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 1: Blatt 3 B5 Kurvengeometrie &amp; Blatt 5 B10d Offenes 27-Eck Homotopie</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme A: γ₁..γ₄ teğet hızı &amp; sivri uç (cusp) testi • Sekme B: 26 kirişin 52π/27 çember yayına radyal homotopisi</div>
          </div>
          <span class="slide-badge">LAB 1</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-cmode="b5">Sekme A: Blatt 3 B5 (γ₁–γ₄)</button>
          <button type="button" class="lab-preset-btn" data-cmode="b10d">Sekme B: Blatt 5 B10d (Açık 27-Gen)</button>
        </div>
        <div id="hukCControls" class="lab-controls"></div>
        <div class="lab-svg-wrap" id="hukCSvg"></div>
        <div class="lab-readout" id="hukCReadout"></div>
      </div>
    `;

    const ctrlEl = document.getElementById('hukCControls');
    const svgEl = document.getElementById('hukCSvg');
    const roEl = document.getElementById('hukCReadout');

    function buildControls() {
      if (mode === 'b5') {
        ctrlEl.innerHTML = `
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="lab-preset-btn ${curveId === 'g1' ? 'active' : ''}" data-cid="g1">γ₁: Birim Çember</button>
            <button type="button" class="lab-preset-btn ${curveId === 'g2' ? 'active' : ''}" data-cid="g2">γ₂: Çift Tur</button>
            <button type="button" class="lab-preset-btn ${curveId === 'g3' ? 'active' : ''}" data-cid="g3">γ₃: (t², t³) Cusp!</button>
            <button type="button" class="lab-preset-btn ${curveId === 'g4' ? 'active' : ''}" data-cid="g4">γ₄: 3B Helis</button>
          </div>
          <label class="lab-slider-row">
            <span>Parametre t = <code id="hukCTVal">0.00</code></span>
            <input type="range" id="hukCT" min="0" max="1" step="0.01" value="${uParam}" />
          </label>
          ${curveId === 'g3' ? '<button type="button" class="btn" id="hukCSnap0">t = 0 (Cusp!)</button>' : ''}
        `;
        ctrlEl.querySelectorAll('[data-cid]').forEach((b) => {
          b.addEventListener('click', () => {
            curveId = b.dataset.cid;
            uParam = curveId === 'g3' ? 0.50 : 0.25;
            buildControls();
            render();
          });
        });
        document.getElementById('hukCT').addEventListener('input', (e) => {
          uParam = parseFloat(e.target.value);
          render();
        });
        const snap0 = document.getElementById('hukCSnap0');
        if (snap0) {
          snap0.addEventListener('click', () => {
            uParam = 0.5;
            document.getElementById('hukCT').value = '0.5';
            render();
          });
        }
      } else {
        ctrlEl.innerHTML = `
          <button type="button" class="btn" id="huk27S0">s = 0 (26 Düz Kiriş)</button>
          <button type="button" class="btn" id="huk27S5">s = 0.5 (Ara Halka)</button>
          <button type="button" class="btn" id="huk27S1">s = 1 (Çember Yayı)</button>
          <label class="lab-slider-row">
            <span>Homotopi s = <code id="huk27Val">${fmtNum(homS, 2)}</code></span>
            <input type="range" id="huk27Sl" min="0" max="1" step="0.02" value="${homS}" />
          </label>
        `;
        const sl = document.getElementById('huk27Sl');
        sl.addEventListener('input', (e) => { homS = parseFloat(e.target.value); render(); });
        document.getElementById('huk27S0').addEventListener('click', () => { homS = 0; sl.value = '0'; render(); });
        document.getElementById('huk27S5').addEventListener('click', () => { homS = 0.5; sl.value = '0.5'; render(); });
        document.getElementById('huk27S1').addEventListener('click', () => { homS = 1; sl.value = '1'; render(); });
      }
    }

    function render() {
      const W = 600, H = 310;
      if (mode === 'b5') {
        const c = CURVES[curveId];
        const t = c.tMin + uParam * (c.tMax - c.tMin);
        const tLbl = document.getElementById('hukCTVal');
        if (tLbl) tLbl.textContent = fmtNum(t, 2);

        const cx = 210, cy = H / 2, sc = 96;
        const mx = (x) => cx + x * sc;
        const my = (y) => cy - y * sc;

        const xs = [], ys = [];
        const N = 260;
        for (let i = 0; i <= N; i++) {
          const tt = c.tMin + (i / N) * (c.tMax - c.tMin);
          const [px, py] = c.pos(tt);
          xs.push(px); ys.push(py);
        }

        const [px, py] = c.pos(t);
        const [vx, vy] = c.vel(t);
        const spd = c.speed(t);
        const vNorm = Math.hypot(vx, vy);
        const arrLen = vNorm > 1e-4 ? clamp(28 * vNorm, 14, 72) : 0;
        const ax2 = vNorm > 1e-4 ? mx(px) + (vx / vNorm) * arrLen : mx(px);
        const ay2 = vNorm > 1e-4 ? my(py) - (vy / vNorm) * arrLen : my(py);

        // Speed gauge panel on right side (x: 415..575)
        const maxSpd = curveId === 'g3' ? Math.hypot(2, 3) : 2.2;
        const gaugeFrac = clamp(spd / maxSpd, 0, 1);
        const isZeroSpd = spd < 0.06;
        const gaugeCol = isZeroSpd ? 'var(--accent-red)' : 'var(--accent-green)';

        const mkBadge = (ok, lbl, yPos) => `
          <rect x="405" y="${yPos}" width="175" height="30" rx="8" fill="${ok ? 'var(--accent-green-bg)' : 'var(--accent-red-bg)'}" stroke="${ok ? 'var(--accent-green)' : 'var(--accent-red)'}" stroke-width="1.4"/>
          <text x="492" y="${yPos + 19}" text-anchor="middle" font-size="12" font-weight="800" fill="${ok ? 'var(--accent-green)' : 'var(--accent-red)'}">${ok ? '✓' : '✗'} ${lbl}</text>
        `;

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <defs>
              <marker id="hukCArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-amber)"/>
              </marker>
            </defs>
            <line x1="28" y1="${cy}" x2="380" y2="${cy}" stroke="var(--border)" stroke-width="1.3"/>
            <line x1="${cx}" y1="22" x2="${cx}" y2="${H - 22}" stroke="var(--border)" stroke-width="1.3"/>
            <polyline points="${makePolylinePoints(xs, ys, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="3"/>
            ${curveId === 'g3' ? `<circle cx="${mx(0)}" cy="${my(0)}" r="6" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2"/><text x="${mx(0) - 10}" y="${my(0) + 18}" text-anchor="end" font-size="10.5" font-weight="800" fill="var(--accent-red)">Cusp (0,0)</text>` : ''}
            ${arrLen > 0 ? `<line x1="${mx(px).toFixed(1)}" y1="${my(py).toFixed(1)}" x2="${ax2.toFixed(1)}" y2="${ay2.toFixed(1)}" stroke="var(--accent-amber)" stroke-width="3" marker-end="url(#hukCArr)"/>` : ''}
            <circle cx="${mx(px).toFixed(1)}" cy="${my(py).toFixed(1)}" r="6" fill="${isZeroSpd ? 'var(--accent-red)' : 'var(--accent-cyan)'}" stroke="var(--surface)" stroke-width="2"/>
            <text x="34" y="24" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">${escHtml(c.name)}</text>

            <!-- Right Telemetry Panel -->
            <text x="405" y="42" font-size="12" font-weight="800" fill="var(--text)">Anlık Hız |γ′(t)|</text>
            <rect x="405" y="52" width="175" height="22" rx="6" fill="var(--surface-alt)" stroke="var(--border)"/>
            <rect x="405" y="52" width="${(175 * gaugeFrac).toFixed(1)}" height="22" rx="6" fill="${gaugeCol}"/>
            <text x="492" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="${gaugeCol}">|γ′(${fmtNum(t, 2)})| = ${fmtNum(spd, 3)} ${isZeroSpd ? 'SIFIR!' : ''}</text>

            ${mkBadge(c.einfach, 'Einfach (Basit)', 118)}
            ${mkBadge(c.geschlossen, 'Geschlossen (Kapalı)', 158)}
            ${mkBadge(c.regulaer, 'Regulär (γ′ ≠ 0)', 198)}
            <text x="492" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--text-muted)">Uzunluk L ≈ ${escHtml(c.lenTxt)}</text>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>Eğri:</strong> ${escHtml(c.name)} &nbsp;|&nbsp; <strong>|γ′(${fmtNum(t, 2)})|:</strong> ${fmtNum(spd, 3)}</div>
          <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">${c.note}</div>
        `;
      } else {
        const sLbl = document.getElementById('huk27Val');
        if (sLbl) sLbl.textContent = fmtNum(homS, 2);

        const cx = 210, cy = H / 2, sc = 112;
        const mx = (x) => cx + x * sc;
        const my = (y) => cy - y * sc;

        // 27 vertices k = 0..26, 26 straight segments morphed via H(s, t) = gamma(t) / (1 - s + s * |gamma(t)|)
        // Amplify chord sag visually? No, mathematically true + highlight zoomed gap between p26 and p0!
        // Actually for N=27, cos(pi/27) = 0.9932, which is visually super close to circle!
        // Let's also show a subtle visual exaggeration toggle? Better: draw exact 27-gon with vertex dots AND an inset zoom lens on segments p0..p3 and the open gap p26..p0 so the radial morphing is 100% unmistakably visible!
        const verts = [];
        for (let k = 0; k <= 26; k++) {
          const th = (2 * Math.PI * k) / 27;
          verts.push([Math.cos(th), Math.sin(th)]);
        }

        const polyPts = [];
        const subPerEdge = 6;
        for (let k = 0; k < 26; k++) {
          const [x1, y1] = verts[k], [x2, y2] = verts[k + 1];
          for (let j = 0; j < subPerEdge; j++) {
            const u = j / subPerEdge;
            const gx = (1 - u) * x1 + u * x2;
            const gy = (1 - u) * y1 + u * y2;
            const r = Math.hypot(gx, gy);
            const denom = (1 - homS) + homS * r;
            polyPts.push(`${mx(gx / denom).toFixed(2)},${my(gy / denom).toFixed(2)}`);
          }
        }
        polyPts.push(`${mx(verts[26][0]).toFixed(2)},${my(verts[26][1]).toFixed(2)}`);

        let vDots = '';
        verts.forEach(([vx, vy], idx) => {
          const col = idx === 0 ? 'var(--accent-green)' : idx === 26 ? 'var(--accent-red)' : 'var(--rwth-blue)';
          const rad = (idx === 0 || idx === 26) ? 5.2 : 2.6;
          vDots += `<circle cx="${mx(vx).toFixed(1)}" cy="${my(vy).toFixed(1)}" r="${rad}" fill="${col}"/>`;
        });

        // Inset schematic on right showing 1 chord radially projecting outward onto the unit circle!
        const icx = 485, icy = 195, ir = 95;
        const a1 = -0.95, a2 = -2.18;
        const q1x = icx + ir * Math.cos(a1), q1y = icy + ir * Math.sin(a1);
        const q2x = icx + ir * Math.cos(a2), q2y = icy + ir * Math.sin(a2);
        const insetPts = [];
        for (let j = 0; j <= 24; j++) {
          const u = j / 24;
          const dx = (1 - u) * Math.cos(a1) + u * Math.cos(a2);
          const dy = (1 - u) * Math.sin(a1) + u * Math.sin(a2);
          const rr = Math.hypot(dx, dy);
          const den = (1 - homS) + homS * rr;
          insetPts.push(`${(icx + (dx / den) * ir).toFixed(1)},${(icy + (dy / den) * ir).toFixed(1)}`);
        }

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <circle cx="${cx}" cy="${cy}" r="${sc}" fill="none" stroke="var(--border)" stroke-width="1.5" stroke-dasharray="4,3"/>
            <line x1="${mx(verts[26][0]).toFixed(1)}" y1="${my(verts[26][1]).toFixed(1)}" x2="${mx(verts[0][0]).toFixed(1)}" y2="${my(verts[0][1]).toFixed(1)}" stroke="var(--accent-red)" stroke-width="1.8" stroke-dasharray="3,3"/>
            <polyline points="${polyPts.join(' ')}" fill="none" stroke="var(--rwth-blue)" stroke-width="3"/>
            ${vDots}
            <circle cx="${cx}" cy="${cy}" r="6" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2"/>
            <text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">×</text>
            <text x="${mx(1) + 9}" y="${my(0) - 4}" font-size="11" font-weight="800" fill="var(--accent-green)">p₀(1,0)</text>
            <text x="${mx(verts[26][0]) + 9}" y="${my(verts[26][1]) + 10}" font-size="11" font-weight="800" fill="var(--accent-red)">p₂₆ (AÇIK!)</text>
            <text x="20" y="22" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">26 Kiriş: p₀ → … → p₂₆ (s = ${fmtNum(homS, 2)})</text>

            <!-- Zoom inset of radial chord morph -->
            <rect x="380" y="34" width="206" height="236" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
            <text x="483" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">Kiriş Radyal Büyütme (H(s,t))</text>
            <path d="M ${q2x.toFixed(1)} ${q2y.toFixed(1)} A ${ir} ${ir} 0 0 1 ${q1x.toFixed(1)} ${q1y.toFixed(1)}" fill="none" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="4,3"/>
            <line x1="${q1x.toFixed(1)}" y1="${q1y.toFixed(1)}" x2="${q2x.toFixed(1)}" y2="${q2y.toFixed(1)}" stroke="var(--text-muted)" stroke-width="1.5" stroke-dasharray="3,3"/>
            <polyline points="${insetPts.join(' ')}" fill="none" stroke="var(--accent-amber)" stroke-width="3.2"/>
            <line x1="${icx}" y1="${icy}" x2="${q1x.toFixed(1)}" y2="${q1y.toFixed(1)}" stroke="var(--border)" stroke-width="1.2"/>
            <line x1="${icx}" y1="${icy}" x2="${q2x.toFixed(1)}" y2="${q2y.toFixed(1)}" stroke="var(--border)" stroke-width="1.2"/>
            <circle cx="${icx}" cy="${icy}" r="4.5" fill="var(--accent-red)"/>
            <circle cx="${q1x.toFixed(1)}" cy="${q1y.toFixed(1)}" r="4.5" fill="var(--rwth-blue)"/>
            <circle cx="${q2x.toFixed(1)}" cy="${q2y.toFixed(1)}" r="4.5" fill="var(--rwth-blue)"/>
            <text x="483" y="222" text-anchor="middle" font-size="10.8" font-weight="700" fill="var(--text)">r_min ≥ cos(π/27) ≈ 0.993 &gt; 0</text>
            <text x="483" y="242" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--accent-green)">Orijine (0,0) ASLA çarpmaz ✓</text>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>Homotopi H(s,t) = γ(t) / (1 − s + s|γ(t)|) (s = ${fmtNum(homS, 2)}):</strong> Uç noktalar p₀ ve p₂₆ SABİT!</div>
          <div style="margin-top:4px"><strong>Radyal kısım:</strong> ∫ F<sub>rad</sub>·dx = φ<sub>rad</sub>(|p₂₆|) − φ<sub>rad</sub>(|p₀|) = φ<sub>rad</sub>(1) − φ<sub>rad</sub>(1) = <strong>0.000</strong> &nbsp;|&nbsp; <strong>Girdap kısmı:</strong> ∫ F<sub>vort</sub>·dx = <strong>52π/27 ≈ 6.0505</strong> (s\'den bağımsız!)</div>
        `;
      }
    }

    mount.querySelectorAll('.lab-preset-btn[data-cmode]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.cmode;
        mount.querySelectorAll('.lab-preset-btn[data-cmode]').forEach((x) => x.classList.toggle('active', x === b));
        buildControls();
        render();
      });
    });

    buildControls();
    render();
  }

  /* ---------- 9. LAB 2: BLATT 4 TOPOLOGY & HOMOTOPY SLIDER (#lab-huk-topology) ---------- */
  function initLabHukTopology() {
    const mount = document.getElementById('lab-huk-topology');
    if (!mount) return;

    let preset = 'a13_g1';
    let s = 0.0;

    const CASES = {
      a13_g1: {
        btn: 'A13 G₁ (Kesikli Halka ✓)',
        title: 'Blatt 4 A13(a) G₁ = {1 < r < 3} ∖ {x ≤ 0, y = 0}',
        ok: true,
        verdict: '✓ Einfach zusammenhängend (EVET!) — Büzülebilir ✓',
        intTxt: '∮ F_vort·dx = 0 (her kapalı eğri tek noktaya büzülür)',
        note: 'Sol kesik iç deliği dış sınıra bağlar: (r, φ) ∈ (1,3)×(−π,π) açık dikdörtgene homeomorftur; hiçbir eğri orijini saramaz!',
        loop: (ss, th) => {
          // Small loop centered at (2, 0) shrinking smoothly to (2, 0)
          const rad = (1 - ss) * 0.58;
          return [2.0 + rad * Math.cos(th), rad * Math.sin(th)];
        },
        hitsHole: () => false,
      },
      a13_g2: {
        btn: 'A13 G₂ (Yarım Kesik ✗)',
        title: 'Blatt 4 A13(a) G₂ = {r < 3} ∖ ({r ≤ 1} ∪ [2,3]×{0})',
        ok: false,
        verdict: '✗ Einfach zusammenhängend DEĞİL! (r ≤ 1 deliği kapalı kaldı)',
        intTxt: '∮(r=1.5) F_vort·dx = +2π ≈ +6.283 ≠ 0',
        note: 'Kesik x=2\'de durduğu için r = 1.5 çemberi içteki r ≤ 1 deliğini tamamen sarar; noktaya küçültülürken deliğe ÇARPAR!',
        loop: (ss, th) => {
          const rad = 1.5 * (1 - ss);
          return [rad * Math.cos(th), rad * Math.sin(th)];
        },
        hitsHole: (ss) => 1.5 * (1 - ss) <= 1.02,
      },
      b7_g1: {
        btn: 'B7 G₁ (Baklava Delik ✗)',
        title: 'Blatt 4 B7(a) G₁ = B₂(0) ∖ {|x| + |y| ≤ 1}',
        ok: false,
        verdict: '✗ Einfach zusammenhängend DEĞİL! (Sınırlı baklava deliği)',
        intTxt: '∮(r=1.45) F_vort·dx = +2π ≈ +6.283 ≠ 0',
        note: 'Sınırlı |x|+|y| ≤ 1 baklavası bölge içinde kapalı delik bırakır (A14); etrafından geçen çember küçülürken deliğe çarpar!',
        loop: (ss, th) => {
          const rad = 1.48 * (1 - ss);
          return [rad * Math.cos(th), rad * Math.sin(th)];
        },
        hitsHole: (ss) => 1.48 * (1 - ss) <= 0.99,
      },
      b7_g2: {
        btn: 'B7 G₂ (x>0 ∖ B₁ ✓)',
        title: 'Blatt 4 B7(a) G₂ = {x > 0} ∖ B̄₁(0)',
        ok: true,
        verdict: '✓ Einfach zusammenhängend (EVET!) — Sınırsız tümleyen ✓',
        intTxt: '∮ F_vort·dx = 0 (tüm kapalı eğriler G₂ içinde büzülür)',
        note: 'B̄₁(0) diski x ≤ 0 duvarına yapışıktır; polar (r > 1, φ ∈ (−π/2, π/2)) açık yarı şeride eşdeğerdir, delik yoktur!',
        loop: (ss, th) => {
          const rad = (1 - ss) * 0.55;
          return [1.95 + rad * Math.cos(th), 0.35 + rad * Math.sin(th)];
        },
        hitsHole: () => false,
      },
      a15_a: {
        btn: 'A15(a) (2 Delik: Homotopik ✗)',
        title: 'Blatt 4 A15(a) Ω₁ = ℝ² ∖ {(0,0), (3,0)}: γ₀ vs γ₁',
        ok: false,
        verdict: '✗ HOMOTOPİK DEĞİL! (γ₀ (0,0)\'ı, γ₁ (3,0)\'ı sarıyor)',
        intTxt: 'F₀ = (−y,x)/(x²+y²): ∮(γ₀) = +2π ≠ 0 = ∮(γ₁)',
        note: 'γ₀ = (2 cos θ, sin θ) ve γ₁ = (3+cos θ, sin θ) doğrusal kaydırılırsa her iki delikten de geçmek zorunda kalır!',
        loop: (ss, th) => [3 * ss + (2 - ss) * Math.cos(th), Math.sin(th)],
        hitsHole: (ss) => Math.abs(ss - 0.5) < 0.16,
      },
      b8_b: {
        btn: 'B8(b) (r=1 → r=2 ✓)',
        title: 'Blatt 4 B8(b) Ω = ℝ² ∖ {0}: r = 1 → r = 2 (CCW)',
        ok: true,
        verdict: '✓ HOMOTOPİK! H(s,t) = ((1+s)cos 2πt, (1+s)sin 2πt)',
        intTxt: 'Her s ∈ [0, 1] için ∮(H(s,·)) F_vort·dx = +2π (SABİT ✓)',
        note: 'Yarıçap r(s) = 1 + s ≥ 1 > 0 olduğundan eğri hiçbir an orijine (0,0) değmeden büyür; integral +2π korunur!',
        loop: (ss, th) => [(1 + ss) * Math.cos(th), (1 + ss) * Math.sin(th)],
        hitsHole: () => false,
      },
      b8_c: {
        btn: 'B8(c) (CCW vs CW ✗)',
        title: 'Blatt 4 B8(c) Ω = ℝ² ∖ {0}: CCW vs CW Birim Çember',
        ok: false,
        verdict: '✗ HOMOTOPİK DEĞİL! (Ters yönelim: +2π ≠ −2π)',
        intTxt: '∮(γ₀) F_vort·dx = +2π ≠ −2π = ∮(γ₁) F_vort·dx',
        note: 'Doğrusal deformasyon H(s,t) = (cos 2πt, (1−2s)sin 2πt) tam s = 0.5 anında y = 0 eksenine çöker ve (0,0) deliğine ÇARPAR!',
        loop: (ss, th) => [Math.cos(th), (1 - 2 * ss) * Math.sin(th)],
        hitsHole: (ss) => Math.abs(ss - 0.5) < 0.08,
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 2: Blatt 4 Einfacher Zusammenhang &amp; Homotopie Gezgini (A13, A15, B7, B8)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Homotopi sürgüsü s ∈ [0, 1] ile kapalı eğriyi deforme et — yasak delik çarpışmasını ve ∮ F·dx değerini canlı gör!</div>
          </div>
          <span class="slide-badge">LAB 2</span>
        </div>
        <div class="lab-controls">
          ${Object.keys(CASES).map((k) => `<button type="button" class="lab-preset-btn ${k === preset ? 'active' : ''}" data-tcase="${k}">${CASES[k].btn}</button>`).join('')}
        </div>
        <div class="lab-controls">
          <button type="button" class="btn" id="hukTS0">s = 0 (γ₀)</button>
          <button type="button" class="btn" id="hukTS5">s = 0.5 (Orta)</button>
          <button type="button" class="btn" id="hukTS1">s = 1 (γ₁ / Hedef)</button>
          <label class="lab-slider-row">
            <span>Deformasyon s = <code id="hukTVal">0.00</code></span>
            <input type="range" id="hukTSl" min="0" max="1" step="0.02" value="0" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="hukTSvg"></div>
        <div class="lab-readout" id="hukTReadout"></div>
      </div>
    `;

    const sl = document.getElementById('hukTSl');
    const sLbl = document.getElementById('hukTVal');
    const svgEl = document.getElementById('hukTSvg');
    const roEl = document.getElementById('hukTReadout');

    function render() {
      const c = CASES[preset];
      sLbl.textContent = fmtNum(s, 2);

      const W = 580, H = 310;
      const isA15 = preset === 'a15_a';
      const cx = isA15 ? 210 : W / 2;
      const cy = H / 2;
      const sc = isA15 ? 62 : 46;
      const mx = (x) => cx + x * sc;
      const my = (y) => cy - y * sc;

      // Domain background geometry
      let domSvg = '';
      if (preset === 'a13_g1') {
        domSvg = `
          <circle cx="${cx}" cy="${cy}" r="${3 * sc}" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3"/>
          <circle cx="${cx}" cy="${cy}" r="${1 * sc}" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2"/>
          <line x1="${mx(-3.1)}" y1="${cy}" x2="${mx(-1)}" y2="${cy}" stroke="var(--accent-red)" stroke-width="4.5"/>
          <text x="${mx(-2.1)}" y="${cy - 10}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">Kesik (x ≤ 0)</text>
        `;
      } else if (preset === 'a13_g2') {
        domSvg = `
          <circle cx="${cx}" cy="${cy}" r="${3 * sc}" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3"/>
          <circle cx="${cx}" cy="${cy}" r="${1 * sc}" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.4"/>
          <line x1="${mx(2)}" y1="${cy}" x2="${mx(3)}" y2="${cy}" stroke="var(--accent-red)" stroke-width="4.5"/>
          <text x="${mx(2.5)}" y="${cy - 10}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">[2,3] kesik</text>
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">r ≤ 1 delik</text>
        `;
      } else if (preset === 'b7_g1') {
        const dPts = `${mx(1)},${my(0)} ${mx(0)},${my(1)} ${mx(-1)},${my(0)} ${mx(0)},${my(-1)}`;
        domSvg = `
          <circle cx="${cx}" cy="${cy}" r="${2 * sc}" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="2" stroke-dasharray="5,3"/>
          <polygon points="${dPts}" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.4"/>
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">|x|+|y|≤1</text>
        `;
      } else if (preset === 'b7_g2') {
        domSvg = `
          <rect x="${cx}" y="16" width="${W - cx - 20}" height="${H - 32}" fill="var(--rwth-blue)" fill-opacity="0.14"/>
          <rect x="20" y="16" width="${cx - 20}" height="${H - 32}" fill="var(--accent-red-bg)" fill-opacity="0.5"/>
          <circle cx="${cx}" cy="${cy}" r="${1 * sc}" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="var(--accent-red)" stroke-width="2.4" stroke-dasharray="5,3"/>
          <text x="${cx - 62}" y="${cy}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">x ≤ 0 (hariç)</text>
          <text x="${mx(2.9)}" y="36" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">G₂ (x &gt; 0, r &gt; 1)</text>
        `;
      } else if (preset === 'a15_a') {
        domSvg = `
          <rect x="20" y="16" width="${W - 40}" height="${H - 32}" rx="8" fill="var(--rwth-blue)" fill-opacity="0.07"/>
          <circle cx="${mx(0)}" cy="${my(0)}" r="7" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.4"/>
          <text x="${mx(0)}" y="${my(0) + 18}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">(0,0) ×</text>
          <circle cx="${mx(3)}" cy="${my(0)}" r="7" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.4"/>
          <text x="${mx(3)}" y="${my(0) + 18}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">(3,0) ×</text>
        `;
      } else {
        domSvg = `
          <rect x="20" y="16" width="${W - 40}" height="${H - 32}" rx="8" fill="var(--rwth-blue)" fill-opacity="0.07"/>
          <circle cx="${cx}" cy="${cy}" r="7.5" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.4"/>
          <text x="${cx}" y="${cy + 20}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">(0,0) Delik ×</text>
        `;
      }

      const sampleLoop = (ss) => {
        const xs = [], ys = [];
        for (let i = 0; i <= 140; i++) {
          const th = (i / 140) * 2 * Math.PI;
          const [px, py] = c.loop(ss, th);
          xs.push(px); ys.push(py);
        }
        return makePolylinePoints(xs, ys, mx, my);
      };

      const pts0 = sampleLoop(0);
      const pts1 = sampleLoop(1);
      const ptsCur = sampleLoop(s);
      const collided = c.hitsHole(s);
      const loopCol = collided ? 'var(--accent-red)' : 'var(--accent-cyan)';

      // Direction arrow on active loop at th = pi/4
      const [pA, pB] = [c.loop(s, 0.72), c.loop(s, 0.85)];
      const adx = mx(pB[0]) - mx(pA[0]), ady = my(pB[1]) - my(pA[1]);
      const am = Math.hypot(adx, ady);
      const dirArrow = am > 2
        ? `<line x1="${mx(pA[0]).toFixed(1)}" y1="${my(pA[1]).toFixed(1)}" x2="${(mx(pA[0]) + (adx / am) * 16).toFixed(1)}" y2="${(my(pA[1]) + (ady / am) * 16).toFixed(1)}" stroke="${loopCol}" stroke-width="3" marker-end="url(#hukTArr)"/>`
        : '';

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <defs>
            <marker id="hukTArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="${loopCol}"/>
            </marker>
          </defs>
          ${domSvg}
          <line x1="20" y1="${cy}" x2="${W - 20}" y2="${cy}" stroke="var(--border)" stroke-width="1"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="var(--border)" stroke-width="1"/>
          <polyline points="${pts0}" fill="none" stroke="var(--rwth-blue)" stroke-width="1.8" stroke-dasharray="5,4" stroke-opacity="0.7"/>
          <polyline points="${pts1}" fill="none" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="2,3" stroke-opacity="0.8"/>
          <polyline points="${ptsCur}" fill="none" stroke="${loopCol}" stroke-width="3.4"/>
          ${dirArrow}
          ${collided ? `<rect x="${W / 2 - 125}" y="22" width="250" height="28" rx="8" fill="var(--accent-red)"/><text x="${W / 2}" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#fff"> DELİKLE ÇARPIŞMA! (Ω dışına çıktı)</text>` : ''}
        </svg>
      `;

      roEl.innerHTML = `
        <div><strong>${escHtml(c.title)}</strong> &nbsp;|&nbsp; <strong>${c.verdict}</strong></div>
        <div style="margin-top:4px"><strong>Girdap İntegrali:</strong> ${escHtml(c.intTxt)}</div>
        <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">${c.note}</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-tcase]').forEach((b) => {
      b.addEventListener('click', () => {
        preset = b.dataset.tcase;
        s = 0;
        sl.value = '0';
        mount.querySelectorAll('.lab-preset-btn[data-tcase]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    sl.addEventListener('input', () => { s = parseFloat(sl.value); render(); });
    document.getElementById('hukTS0').addEventListener('click', () => { s = 0; sl.value = '0'; render(); });
    document.getElementById('hukTS5').addEventListener('click', () => { s = 0.5; sl.value = '0.5'; render(); });
    document.getElementById('hukTS1').addEventListener('click', () => { s = 1; sl.value = '1'; render(); });
    render();
  }

  /* ---------- 10. LAB 3: BLATT 5 A19 Φ(s) & BLATT 2/5 GAUß-FOURIER I(β) (#lab-huk-param-gauss) ---------- */
  function initLabHukParamGauss() {
    const mount = document.getElementById('lab-huk-param-gauss');
    if (!mount) return;

    let s = 0.60;
    let alpha = 1.0;
    let beta = 1.5;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 3: Blatt 5 A19 Süreksiz Φ(s) &amp; Blatt 2/5 Gauß-Fourier I(β)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Panel A: Kaydırılmış birim çember γ_s &amp; sıçrama Φ(1)=π • Panel B: e^(−αx²)cos(βx) &amp; I(β) = ½√(π/α)·e^(−β²/(4α))</div>
          </div>
          <span class="slide-badge">LAB 3</span>
        </div>

        <!-- PANEL A: BLATT 5 A19 -->
        <div style="margin-bottom:16px;padding-bottom:14px;border-bottom:1px solid var(--border)">
          <h4 style="margin:0 0 8px">Panel A — Blatt 5 A19: Unstetiges Parameterintegral Φ(s) = ∫<sub>0</sub><sup>2π</sup> (1 + s·cos θ)/(1 + 2s·cos θ + s²) dθ</h4>
          <div class="lab-controls">
            <button type="button" class="lab-preset-btn" data-a19s="0">s = 0 (Φ = 2π)</button>
            <button type="button" class="lab-preset-btn active" data-a19s="0.6">s = 0.6 (İçerde: 2π)</button>
            <button type="button" class="lab-preset-btn" data-a19s="1">s = 1.0 (Tekillik: π!)</button>
            <button type="button" class="lab-preset-btn" data-a19s="1.6">s = 1.6 (Dışarda: 0)</button>
            <label class="lab-slider-row">
              <span>Kaydırma s = <code id="pgSVal">0.60</code></span>
              <input type="range" id="pgSSl" min="0" max="2.2" step="0.02" value="0.6" />
            </label>
          </div>
          <div class="lab-svg-wrap" id="pgSvgA"></div>
          <div class="lab-readout" id="pgReadA"></div>
        </div>

        <!-- PANEL B: BLATT 2/5 A7, A8, A18, A20 -->
        <div>
          <h4 style="margin:0 0 8px">Panel B — Blatt 2/5 (A7, A8, A18, A20): Gauß-Fourier I(β) = ∫<sub>0</sub><sup>∞</sup> e<sup>−αx²</sup>cos(βx) dx</h4>
          <div class="lab-controls">
            <label class="lab-slider-row">
              <span>Sönüm α = <code id="pgAVal">1.0</code></span>
              <input type="range" id="pgASl" min="0.2" max="3.0" step="0.1" value="1.0" />
            </label>
            <label class="lab-slider-row">
              <span>Frekans β = <code id="pgBVal">1.5</code></span>
              <input type="range" id="pgBSl" min="0" max="5.0" step="0.1" value="1.5" />
            </label>
          </div>
          <div class="lab-svg-wrap" id="pgSvgB"></div>
          <div class="lab-readout" id="pgReadB"></div>
        </div>
      </div>
    `;

    const sSl = document.getElementById('pgSSl');
    const sLbl = document.getElementById('pgSVal');
    const svgA = document.getElementById('pgSvgA');
    const readA = document.getElementById('pgReadA');

    const aSl = document.getElementById('pgASl');
    const bSl = document.getElementById('pgBSl');
    const aLbl = document.getElementById('pgAVal');
    const bLbl = document.getElementById('pgBVal');
    const svgB = document.getElementById('pgSvgB');
    const readB = document.getElementById('pgReadB');

    function renderA() {
      sLbl.textContent = fmtNum(s, 2);
      const isSing = Math.abs(s - 1.0) < 0.015;
      const phiVal = isSing ? Math.PI : (s < 1 ? 2 * Math.PI : 0);

      const W = 620, H = 240;
      // Left half (0..300): shifted unit circle (s + cos t, sin t)
      const ox = 105, oy = 124, sc = 52;
      const mxL = (x) => ox + x * sc;
      const myL = (y) => oy - y * sc;
      const circCol = isSing ? 'var(--accent-red)' : (s < 1 ? 'var(--accent-green)' : 'var(--rwth-blue)');

      // Right half (330..600): step function Phi(s) for s in [0, 2.2]
      const rL = 356, rR = 596, rT = 28, rB = 198;
      const mxR = (sv) => rL + (sv / 2.2) * (rR - rL);
      const myR = (pv) => rB - (pv / (2.4 * Math.PI)) * (rB - rT);

      svgA.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <!-- Left: Shifted Circle -->
          <rect x="12" y="12" width="292" height="214" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
          <line x1="20" y1="${oy}" x2="296" y2="${oy}" stroke="var(--border)" stroke-width="1.2"/>
          <line x1="${ox}" y1="22" x2="${ox}" y2="216" stroke="var(--border)" stroke-width="1.2"/>
          <circle cx="${mxL(s).toFixed(1)}" cy="${oy}" r="${sc}" fill="${circCol}" fill-opacity="0.14" stroke="${circCol}" stroke-width="2.8"/>
          <circle cx="${mxL(s).toFixed(1)}" cy="${oy}" r="3.5" fill="${circCol}"/>
          <circle cx="${ox}" cy="${oy}" r="6.5" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2.2"/>
          <text x="${ox}" y="${oy + 3.5}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">×</text>
          <text x="${ox - 6}" y="${oy + 20}" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">(0,0)</text>
          <text x="22" y="28" font-size="11" font-weight="800" fill="${circCol}">γ_${fmtNum(s, 2)}(θ) = (${fmtNum(s, 2)} + cos θ, sin θ)</text>
          ${isSing ? `<text x="158" y="214" text-anchor="middle" font-size="10.8" font-weight="800" fill="var(--accent-red)"> θ = π noktasında (0,0) deliğine DEĞİYOR!</text>` : ''}

          <!-- Right: Step Function Phi(s) -->
          <rect x="318" y="12" width="290" height="214" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
          <line x1="${rL}" y1="${rB}" x2="${rR}" y2="${rB}" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="${rL}" y1="${rT}" x2="${rL}" y2="${rB}" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="${mxR(1)}" y1="${rT}" x2="${mxR(1)}" y2="${rB}" stroke="var(--accent-red)" stroke-width="1.2" stroke-dasharray="4,3"/>

          <!-- 2pi segment [0,1) -->
          <line x1="${mxR(0)}" y1="${myR(2 * Math.PI).toFixed(1)}" x2="${mxR(1).toFixed(1)}" y2="${myR(2 * Math.PI).toFixed(1)}" stroke="var(--accent-green)" stroke-width="3.2"/>
          <circle cx="${mxR(1).toFixed(1)}" cy="${myR(2 * Math.PI).toFixed(1)}" r="4.5" fill="var(--surface)" stroke="var(--accent-green)" stroke-width="2.2"/>

          <!-- Isolated dot (1, pi) -->
          <circle cx="${mxR(1).toFixed(1)}" cy="${myR(Math.PI).toFixed(1)}" r="5.5" fill="var(--accent-amber)" stroke="var(--surface)" stroke-width="1.5"/>

          <!-- 0 segment (1, 2.2] -->
          <line x1="${mxR(1).toFixed(1)}" y1="${myR(0).toFixed(1)}" x2="${mxR(2.2).toFixed(1)}" y2="${myR(0).toFixed(1)}" stroke="var(--rwth-blue)" stroke-width="3.2"/>
          <circle cx="${mxR(1).toFixed(1)}" cy="${myR(0).toFixed(1)}" r="4.5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.2"/>

          <!-- Live cursor -->
          <line x1="${mxR(s).toFixed(1)}" y1="${rB}" x2="${mxR(s).toFixed(1)}" y2="${myR(phiVal).toFixed(1)}" stroke="var(--accent-red)" stroke-width="1.5" stroke-dasharray="3,2"/>
          <circle cx="${mxR(s).toFixed(1)}" cy="${myR(phiVal).toFixed(1)}" r="5.5" fill="var(--accent-red)" stroke="var(--surface)" stroke-width="2"/>

          <text x="${rL - 6}" y="${myR(2 * Math.PI) + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-green)">2π</text>
          <text x="${rL - 6}" y="${myR(Math.PI) + 4}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-amber)">π</text>
          <text x="${rL - 6}" y="${rB + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">0</text>
          <text x="${mxR(1).toFixed(1)}" y="${rB + 16}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">s = 1</text>
          <text x="${mxR(2).toFixed(1)}" y="${rB + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">2</text>
          <text x="330" y="28" font-size="11" font-weight="800" fill="var(--text)">Φ(s) Sıçrama Grafiği</text>
        </svg>
      `;

      const status = isSing
        ? '<strong style="color:var(--accent-amber)">s = 1 (TEKİLLİK!):</strong> (1+cos θ)/(2+2cos θ) = ½ (θ≠π) ⇒ Φ(1) = <strong>π ≈ 3.1416</strong>! Payda (1, π)\'de 0 olduğundan Satz 3.1 (sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt) ile çelişmez!'
        : s < 1
          ? '<strong style="color:var(--accent-green)">0 ≤ s &lt; 1:</strong> Çember (0,0) deliğini 1 kez CCW sarar ⇒ Homotopi ile Φ(s) = Φ(0) = <strong>2π ≈ 6.2832</strong>!'
          : '<strong style="color:var(--rwth-blue)">s &gt; 1:</strong> Çember tamamen basit bağlantılı {x &gt; 0} sağ yarı düzleminde kalır ⇒ F = ∇arctan(y/x) ⇒ Φ(s) = <strong>0.0000</strong>!';

      readA.innerHTML = `<div>${status}</div>`;
    }

    function renderB() {
      aLbl.textContent = fmtNum(alpha, 1);
      bLbl.textContent = fmtNum(beta, 1);

      const i0 = 0.5 * Math.sqrt(Math.PI / alpha);
      const iBeta = i0 * Math.exp(-(beta * beta) / (4 * alpha));
      const dIBeta = -(beta / (2 * alpha)) * iBeta;

      const W = 620, H = 235;
      // Left: integrand e^(-alpha x^2) cos(beta x) for x in [0, 4.5]
      const lL = 44, lR = 294, lT = 30, lB = 198;
      const xMax = 4.5;
      const mx1 = (x) => lL + (x / xMax) * (lR - lL);
      const my1 = (y) => lB - ((y + 1.05) / 2.2) * (lB - lT);

      const xs1 = [], ys1 = [], envP = [], envM = [];
      for (let i = 0; i <= 180; i++) {
        const xv = (i / 180) * xMax;
        const env = Math.exp(-alpha * xv * xv);
        xs1.push(xv);
        ys1.push(env * Math.cos(beta * xv));
        envP.push(env);
        envM.push(-env);
      }

      // Right: I(b) curve for b in [0, 5.0]
      const rL = 360, rR = 598, rT = 30, rB = 198;
      const bMax = 5.0;
      const yMax2 = Math.max(2.1, i0 * 1.15);
      const mx2 = (bv) => rL + (bv / bMax) * (rR - rL);
      const my2 = (iv) => rB - (iv / yMax2) * (rB - rT);

      const bs = [], is = [];
      for (let i = 0; i <= 160; i++) {
        const bv = (i / 160) * bMax;
        bs.push(bv);
        is.push(i0 * Math.exp(-(bv * bv) / (4 * alpha)));
      }

      svgB.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <!-- Left: Integrand -->
          <rect x="12" y="12" width="292" height="210" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
          <line x1="${lL}" y1="${my1(0).toFixed(1)}" x2="${lR}" y2="${my1(0).toFixed(1)}" stroke="var(--text)" stroke-width="1.3"/>
          <line x1="${lL}" y1="${lT}" x2="${lL}" y2="${lB}" stroke="var(--text)" stroke-width="1.3"/>
          <polyline points="${makePolylinePoints(xs1, envP, mx1, my1)}" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3"/>
          <polyline points="${makePolylinePoints(xs1, envM, mx1, my1)}" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3"/>
          <polyline points="${makePolylinePoints(xs1, ys1, mx1, my1)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
          <text x="24" y="26" font-size="11" font-weight="800" fill="var(--rwth-blue)">e^(−${fmtNum(alpha, 1)}x²)·cos(${fmtNum(beta, 1)}x)</text>
          <text x="${lR}" y="${lB + 14}" text-anchor="end" font-size="10" fill="var(--text-muted)">x ∈ [0, 4.5]</text>

          <!-- Right: I(beta) -->
          <rect x="318" y="12" width="290" height="210" rx="8" fill="var(--surface-alt)" stroke="var(--border)"/>
          <line x1="${rL}" y1="${rB}" x2="${rR}" y2="${rB}" stroke="var(--text)" stroke-width="1.3"/>
          <line x1="${rL}" y1="${rT}" x2="${rL}" y2="${rB}" stroke="var(--text)" stroke-width="1.3"/>
          <polyline points="${makePolylinePoints(bs, is, mx2, my2)}" fill="none" stroke="var(--accent-cyan)" stroke-width="3"/>
          <line x1="${mx2(beta).toFixed(1)}" y1="${rB}" x2="${mx2(beta).toFixed(1)}" y2="${my2(iBeta).toFixed(1)}" stroke="var(--accent-amber)" stroke-width="1.8" stroke-dasharray="3,2"/>
          <circle cx="${mx2(beta).toFixed(1)}" cy="${my2(iBeta).toFixed(1)}" r="5.5" fill="var(--accent-amber)" stroke="var(--surface)" stroke-width="2"/>
          <text x="330" y="26" font-size="11" font-weight="800" fill="var(--accent-cyan)">I(β) = ½√(π/α)·e^(−β²/(4α))</text>
          <text x="${rL - 6}" y="${my2(i0) + 4}" text-anchor="end" font-size="10" font-weight="700" fill="var(--accent-cyan)">${fmtNum(i0, 2)}</text>
          <text x="${mx2(beta).toFixed(1)}" y="${rB + 14}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-amber)">β=${fmtNum(beta, 1)}</text>
        </svg>
      `;

      readB.innerHTML = `
        <div><strong>I(0) = ½√(π/${fmtNum(alpha, 1)}):</strong> <strong>${fmtNum(i0, 4)}</strong> &nbsp;|&nbsp; <strong>I(${fmtNum(beta, 1)}):</strong> <strong>${fmtNum(iBeta, 5)}</strong> &nbsp;|&nbsp; <strong>DGL Kontrolü I′(β) = −(β/2α)·I(β):</strong> ${fmtNum(dIBeta, 5)}</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-a19s]').forEach((b) => {
      b.addEventListener('click', () => {
        s = parseFloat(b.dataset.a19s);
        sSl.value = String(s);
        mount.querySelectorAll('.lab-preset-btn[data-a19s]').forEach((x) => x.classList.toggle('active', x === b));
        renderA();
      });
    });
    sSl.addEventListener('input', () => {
      s = parseFloat(sSl.value);
      mount.querySelectorAll('.lab-preset-btn[data-a19s]').forEach((x) => x.classList.remove('active'));
      renderA();
    });
    aSl.addEventListener('input', () => { alpha = parseFloat(aSl.value); renderB(); });
    bSl.addEventListener('input', () => { beta = parseFloat(bSl.value); renderB(); });

    renderA();
    renderB();
  }

  /* ---------- 10B. LAB 4: BLATT 7–8 FOURIER POLYNOME & GIBBS (#lab-huk-fourier-gibbs) ---------- */
  function initLabHukFourierGibbs() {
    const mount = document.getElementById('lab-huk-fourier-gibbs');
    if (!mount) return;

    let fnId = 'b21';
    let N = 9;

    const FNS = {
      b21: {
        btn: 'B21: Kare Dalga (Gibbs!)',
        name: 'Blatt 8 B21: Rechteckschwingung f = +½ (0,π), −½ (π,2π)',
        yMin: -0.78, yMax: 0.78,
        exact: (x) => {
          const r = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          if (Math.abs(r) < 1e-4 || Math.abs(r - Math.PI) < 1e-4) return 0;
          return r < Math.PI ? 0.5 : -0.5;
        },
        approx: (x, n) => {
          let s = 0;
          for (let k = 1; k <= n; k += 2) s += Math.sin(k * x) / k;
          return (2 / Math.PI) * s;
        },
        note: 'x = 0 ve x = π sıçramalarında Gibbs aşımı ASLA kaybolmaz! M = ⌈N/2⌉ için ilk tepe x = π/(2M) noktasında (1/π)∫₀^π (sin t)/t dt ≈ 0.5895 (+%8.95) değerine oturur.',
      },
      a28: {
        btn: 'A28: |sin x|',
        name: 'Blatt 7 A28: f(x) = |sin x| (Çift & π-periyodik)',
        yMin: -0.15, yMax: 1.18,
        exact: (x) => Math.abs(Math.sin(x)),
        approx: (x, n) => {
          let s = 2 / Math.PI;
          for (let m = 1; 2 * m <= n; m++) {
            s -= (4 / (Math.PI * (4 * m * m - 1))) * Math.cos(2 * m * x);
          }
          return s;
        },
        note: 'Her yerde sürekli 2π-periyodik ve parçalı C¹ (Satz 8.25): tek harmonikler 0, çift katsayılar O(1/k²) hızıyla çöktüğü için T_N f düzgün ve süper hızlı yakınsar!',
      },
      a29: {
        btn: 'A29: x·sin x',
        name: 'Blatt 8 A29: f(x) = x·sin x auf [0, 2π) (Sürekli!)',
        yMin: -5.4, yMax: 3.0,
        exact: (x) => {
          const r = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          return r * Math.sin(r);
        },
        approx: (x, n) => {
          let s = -1;
          if (n >= 1) s += -0.5 * Math.cos(x) + Math.PI * Math.sin(x);
          for (let k = 2; k <= n; k++) s += (2 / (k * k - 1)) * Math.cos(k * x);
          return s;
        },
        note: 'f(0⁺) = 0 = f(2π⁻) olduğundan 2π-periyodik olarak süreklidir! x = 0 noktasında T_N f(0) = −1/N − 1/(N+1) → 0 teleskopik yakınsar.',
      },
      a32: {
        btn: 'A32: Yarım Dalga sin x',
        name: 'Blatt 8 A32: Einweggleichrichtung f = sin x [0,π), 0 [π,2π)',
        yMin: -0.22, yMax: 1.18,
        exact: (x) => {
          const r = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          return r < Math.PI ? Math.sin(r) : 0;
        },
        approx: (x, n) => {
          let s = 1 / Math.PI;
          if (n >= 1) s += 0.5 * Math.sin(x);
          for (let m = 1; 2 * m <= n; m++) {
            s -= (2 / (Math.PI * (4 * m * m - 1))) * Math.cos(2 * m * x);
          }
          return s;
        },
        note: 'f(x) = ½(sin x + |sin x|): Sadece DC (1/π), temel sinüs (½ sin x) ve çift kosinüsler (2m) içerir; her yerde sürekli olduğundan Gibbs aşımı yoktur!',
      },
      b19: {
        btn: 'B19: Yarım Testere',
        name: 'Blatt 8 B19: f = x [0,π), 0 [π,2π) (Sıçrama x = π!)',
        yMin: -0.55, yMax: 3.65,
        exact: (x) => {
          const r = ((x % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
          return r < Math.PI ? r : 0;
        },
        approx: (x, n) => {
          let s = Math.PI / 4;
          for (let k = 1; k <= n; k++) {
            const ak = (k % 2 === 1) ? (-2 / (Math.PI * k * k)) : 0;
            const bk = (k % 2 === 1 ? 1 : -1) / k;
            s += ak * Math.cos(k * x) + bk * Math.sin(k * x);
          }
          return s;
        },
        note: 'x = π noktasında π → 0 sıçraması olduğundan T_N f(π) → π/2 ≈ 1.571 ortalamasına gider ve sıçrama yanında yine Gibbs aşımı görülür! Çift bileşen |x|/2 → a_k, tek bileşen x/2 → b_k.',
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 4: Blatt 7–8 Fourier-Polynome T<sub>N</sub>f &amp; Gibbs-Phänomen</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Kesikli çizgi: gerçek f(x) • Mavi eğri: N. Fourier polinomu T<sub>N</sub>f(x) • N sürgüsüyle yakınsamayı &amp; Gibbs aşımını izle!</div>
          </div>
          <span class="slide-badge">LAB 4</span>
        </div>
        <div class="lab-controls">
          ${Object.keys(FNS).map((k) => `<button type="button" class="lab-preset-btn ${k === fnId ? 'active' : ''}" data-fgfn="${k}">${FNS[k].btn}</button>`).join('')}
        </div>
        <div class="lab-controls">
          <button type="button" class="btn" id="fgN1">N = 1</button>
          <button type="button" class="btn" id="fgN5">N = 5</button>
          <button type="button" class="btn" id="fgN15">N = 15</button>
          <button type="button" class="btn" id="fgN35">N = 35</button>
          <label class="lab-slider-row">
            <span>Harmonik Derece N = <code id="fgNVal">${N}</code></span>
            <input type="range" id="fgNSl" min="1" max="35" step="1" value="${N}" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="fgSvg"></div>
        <div class="lab-readout" id="fgReadout"></div>
      </div>
    `;

    const sl = document.getElementById('fgNSl');
    const nLbl = document.getElementById('fgNVal');
    const svgEl = document.getElementById('fgSvg');
    const roEl = document.getElementById('fgReadout');

    function render() {
      const f = FNS[fnId];
      nLbl.textContent = String(N);

      const W = 620, H = 265;
      const pL = 52, pR = 602, pT = 26, pB = 230;
      const xMin = 0, xMax = 2 * Math.PI;
      const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (pR - pL);
      const my = (y) => pB - ((y - f.yMin) / (f.yMax - f.yMin)) * (pB - pT);

      const xs = [], ysEx = [], ysAp = [];
      const SAMPLES = 320;
      let maxErr = 0;
      for (let i = 0; i <= SAMPLES; i++) {
        const xv = xMin + (i / SAMPLES) * (xMax - xMin);
        const ex = f.exact(xv);
        const ap = f.approx(xv, N);
        xs.push(xv);
        ysEx.push(ex);
        ysAp.push(ap);
        // Ignore exact discontinuity point for interior max error estimate
        if (Math.abs(xv) > 0.04 && Math.abs(xv - Math.PI) > 0.04 && Math.abs(xv - 2 * Math.PI) > 0.04) {
          maxErr = Math.max(maxErr, Math.abs(ap - ex));
        }
      }

      // Gibbs peak marker for B21
      let gibbsMark = '';
      let extraTelemetry = '';
      if (fnId === 'b21') {
        const M = Math.floor((N + 1) / 2);
        const xPeak = Math.PI / (2 * M);
        const yPeak = f.approx(xPeak, 2 * M - 1);
        gibbsMark = `
          <line x1="${pL}" y1="${my(0.58949).toFixed(1)}" x2="${pR}" y2="${my(0.58949).toFixed(1)}" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="3,3"/>
          <circle cx="${mx(xPeak).toFixed(1)}" cy="${my(yPeak).toFixed(1)}" r="5" fill="var(--accent-red)" stroke="var(--surface)" stroke-width="1.5"/>
          <text x="${Math.min(pR - 95, mx(xPeak) + 8).toFixed(1)}" y="${Math.max(pT + 14, my(yPeak) - 6).toFixed(1)}" font-size="10.8" font-weight="800" fill="var(--accent-red)">Tepe (${fmtNum(yPeak, 4)} &gt; 0.50)</text>
        `;
        extraTelemetry = ` &nbsp;|&nbsp; <strong style="color:var(--accent-red)">B21 Gibbs Tepesi T<sub>${2 * M - 1}</sub>(π/${2 * M}) = ${fmtNum(yPeak, 4)}</strong> (Limit: 0.5895)`;
      } else if (fnId === 'a29') {
        const t0 = f.approx(0, N);
        const th0 = N >= 2 ? (-1 / N - 1 / (N + 1)) : -1.5;
        extraTelemetry = ` &nbsp;|&nbsp; <strong>A29(c) T<sub>${N}</sub>f(0) = ${fmtNum(t0, 4)}</strong> (Teori −1/N − 1/(N+1) = ${fmtNum(th0, 4)} → 0)`;
      }

      const y0 = clamp(my(0), pT, pB);
      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <rect x="${pL}" y="${pT}" width="${pR - pL}" height="${pB - pT}" fill="var(--surface-alt)" stroke="var(--border)" />
          <line x1="${pL}" y1="${y0.toFixed(1)}" x2="${pR}" y2="${y0.toFixed(1)}" stroke="var(--text)" stroke-width="1.2"/>
          <line x1="${mx(Math.PI).toFixed(1)}" y1="${pT}" x2="${mx(Math.PI).toFixed(1)}" y2="${pB}" stroke="var(--border)" stroke-width="1.2" stroke-dasharray="4,3"/>
          <polyline points="${makePolylinePoints(xs, ysEx, mx, my)}" fill="none" stroke="var(--text-muted)" stroke-width="1.8" stroke-dasharray="5,4"/>
          <polyline points="${makePolylinePoints(xs, ysAp, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
          ${gibbsMark}
          <text x="${pL + 8}" y="${pT + 15}" font-size="11" font-weight="800" fill="var(--rwth-blue)">${escHtml(f.name)} (N = ${N})</text>
          <text x="${pL}" y="${pB + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
          <text x="${mx(Math.PI / 2).toFixed(1)}" y="${pB + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">π/2</text>
          <text x="${mx(Math.PI).toFixed(1)}" y="${pB + 16}" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--text)">π</text>
          <text x="${mx(1.5 * Math.PI).toFixed(1)}" y="${pB + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">3π/2</text>
          <text x="${pR}" y="${pB + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">2π</text>
          <text x="${pL - 6}" y="${pT + 8}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtNum(f.yMax, 1)}</text>
          <text x="${pL - 6}" y="${pB + 3}" text-anchor="end" font-size="10" fill="var(--text-muted)">${fmtNum(f.yMin, 1)}</text>
        </svg>
      `;

      roEl.innerHTML = `
        <div><strong>İç Bölge Maks. Hata:</strong> ${fmtNum(maxErr, 4)}${extraTelemetry}</div>
        <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">${f.note}</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-fgfn]').forEach((b) => {
      b.addEventListener('click', () => {
        fnId = b.dataset.fgfn;
        mount.querySelectorAll('.lab-preset-btn[data-fgfn]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    sl.addEventListener('input', () => { N = parseInt(sl.value, 10); render(); });
    document.getElementById('fgN1').addEventListener('click', () => { N = 1; sl.value = '1'; render(); });
    document.getElementById('fgN5').addEventListener('click', () => { N = 5; sl.value = '5'; render(); });
    document.getElementById('fgN15').addEventListener('click', () => { N = 15; sl.value = '15'; render(); });
    document.getElementById('fgN35').addEventListener('click', () => { N = 35; sl.value = '35'; render(); });
    render();
  }

  /* ---------- 10C. LAB 5: BLATT 9 STOCHASTIK (B23 ENGINES, ★ MONTY HALL q, A35 PÓLYA) ---------- */
  function initLabHukStochastik() {
    const mount = document.getElementById('lab-huk-stochastik');
    if (!mount) return;

    let tab = 'engines';
    let theta = 0.25;
    let qParam = 0.50;
    let pR = 3, pB = 5, pC = 4;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 5: Blatt 9 Stokastik (2 vs 4 Motor B23 · ★ Ziegenproblem · Pólya A35)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme A: 2 ve 4 motorlu uçak güvenilirlik kırılımı ϑ = 1/3 • Sekme B: Ziegenproblem 1/(1+q) &amp; Pólya ters Bayes</div>
          </div>
          <span class="slide-badge">LAB 5</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-sttab="engines">Sekme A: 2 vs 4 Motor (B23)</button>
          <button type="button" class="lab-preset-btn" data-sttab="monty">Sekme B: ★ Ziegenproblem &amp; Pólya (A35)</button>
        </div>
        <div id="stCtrl" class="lab-controls"></div>
        <div class="lab-svg-wrap" id="stSvg"></div>
        <div class="lab-readout" id="stRead"></div>
      </div>
    `;

    const ctrlEl = document.getElementById('stCtrl');
    const svgEl = document.getElementById('stSvg');
    const roEl = document.getElementById('stRead');

    function buildControls() {
      if (tab === 'engines') {
        ctrlEl.innerHTML = `
          <button type="button" class="btn" id="stT10">ϑ = 0.10 (4 Motor ✓)</button>
          <button type="button" class="btn" id="stT33">ϑ = 1/3 (Eşit: 8/9!)</button>
          <button type="button" class="btn" id="stT50">ϑ = 0.50 (2 Motor ✓)</button>
          <label class="lab-slider-row">
            <span>Arıza Olasılığı ϑ = <code id="stTVal">${fmtNum(theta, 2)}</code></span>
            <input type="range" id="stTSl" min="0.01" max="0.99" step="0.01" value="${theta}" />
          </label>
        `;
        const sl = document.getElementById('stTSl');
        sl.addEventListener('input', () => { theta = parseFloat(sl.value); render(); });
        document.getElementById('stT10').addEventListener('click', () => { theta = 0.10; sl.value = '0.10'; render(); });
        document.getElementById('stT33').addEventListener('click', () => { theta = 1 / 3; sl.value = '0.33'; render(); });
        document.getElementById('stT50').addEventListener('click', () => { theta = 0.50; sl.value = '0.50'; render(); });
      } else {
        ctrlEl.innerHTML = `
          <label class="lab-slider-row">
            <span>★ Sunucu q = <code id="stQVal">${fmtNum(qParam, 2)}</code></span>
            <input type="range" id="stQSl" min="0" max="1" step="0.02" value="${qParam}" />
          </label>
          <label class="lab-slider-row">
            <span>Pólya r = <code id="stRVal">${pR}</code></span>
            <input type="range" id="stRSl" min="1" max="10" step="1" value="${pR}" />
          </label>
          <label class="lab-slider-row">
            <span>b = <code id="stBVal">${pB}</code></span>
            <input type="range" id="stBSl" min="1" max="10" step="1" value="${pB}" />
          </label>
          <label class="lab-slider-row">
            <span>c = <code id="stCVal">${pC}</code></span>
            <input type="range" id="stCSl" min="0" max="10" step="1" value="${pC}" />
          </label>
        `;
        document.getElementById('stQSl').addEventListener('input', (e) => { qParam = parseFloat(e.target.value); render(); });
        document.getElementById('stRSl').addEventListener('input', (e) => { pR = parseInt(e.target.value, 10); render(); });
        document.getElementById('stBSl').addEventListener('input', (e) => { pB = parseInt(e.target.value, 10); render(); });
        document.getElementById('stCSl').addEventListener('input', (e) => { pC = parseInt(e.target.value, 10); render(); });
      }
    }

    function render() {
      const W = 620, H = 250;
      if (tab === 'engines') {
        const tLbl = document.getElementById('stTVal');
        if (tLbl) tLbl.textContent = fmtNum(theta, 2);

        const p2 = 1 - theta * theta;
        const p4 = 1 - 4 * Math.pow(theta, 3) + 3 * Math.pow(theta, 4);
        const diff = p4 - p2;

        const pL = 56, pR_x = 384, pT = 26, pB_y = 212;
        const mx = (t) => pL + t * (pR_x - pL);
        const my = (p) => pB_y - p * (pB_y - pT);

        const ts = [], y2s = [], y4s = [];
        for (let i = 0; i <= 100; i++) {
          const tv = i / 100;
          ts.push(tv);
          y2s.push(1 - tv * tv);
          y4s.push(1 - 4 * Math.pow(tv, 3) + 3 * Math.pow(tv, 4));
        }

        const winner = Math.abs(theta - 1 / 3) < 0.008
          ? 'EŞİT GÜVENİLİRLİK (8/9 ≈ %88.9)!'
          : (diff > 0 ? '4 MOTORLU UÇAK DAHA GÜVENİLİR ✓' : '2 MOTORLU UÇAK DAHA GÜVENİLİR ✓');
        const winCol = Math.abs(theta - 1 / 3) < 0.008 ? 'var(--accent-red)' : (diff > 0 ? 'var(--accent-purple)' : 'var(--rwth-blue)');

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${pL}" y="${pT}" width="${pR_x - pL}" height="${pB_y - pT}" fill="var(--surface-alt)" stroke="var(--border)"/>
            <line x1="${mx(1 / 3).toFixed(1)}" y1="${pT}" x2="${mx(1 / 3).toFixed(1)}" y2="${pB_y}" stroke="var(--accent-red)" stroke-width="1.3" stroke-dasharray="4,3"/>
            <polyline points="${makePolylinePoints(ts, y2s, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
            <polyline points="${makePolylinePoints(ts, y4s, mx, my)}" fill="none" stroke="var(--accent-purple)" stroke-width="2.6"/>
            <line x1="${mx(theta).toFixed(1)}" y1="${pB_y}" x2="${mx(theta).toFixed(1)}" y2="${my(Math.max(p2, p4)).toFixed(1)}" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="3,2"/>
            <circle cx="${mx(theta).toFixed(1)}" cy="${my(p2).toFixed(1)}" r="5" fill="var(--rwth-blue)" stroke="var(--surface)" stroke-width="1.5"/>
            <circle cx="${mx(theta).toFixed(1)}" cy="${my(p4).toFixed(1)}" r="5" fill="var(--accent-purple)" stroke="var(--surface)" stroke-width="1.5"/>
            <circle cx="${mx(1 / 3).toFixed(1)}" cy="${my(8 / 9).toFixed(1)}" r="4.5" fill="var(--accent-red)"/>
            <text x="${mx(1 / 3).toFixed(1)}" y="${pB_y + 16}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-red)">ϑ=1/3</text>
            <text x="${pL}" y="${pB_y + 16}" text-anchor="middle" font-size="10" fill="var(--text-muted)">0</text>
            <text x="${pR_x}" y="${pB_y + 16}" text-anchor="middle" font-size="10" fill="var(--text-muted)">1</text>
            <text x="${pL - 6}" y="${pT + 6}" text-anchor="end" font-size="10" fill="var(--text-muted)">1.0</text>
            <text x="${pL - 6}" y="${pB_y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">0.0</text>

            <!-- Right Telemetry -->
            <rect x="404" y="26" width="204" height="186" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
            <text x="506" y="48" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Anlık Güvenilirlik (ϑ=${fmtNum(theta, 2)})</text>
            <text x="416" y="76" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">2 Motor p₂(ϑ): ${(p2 * 100).toFixed(2)}%</text>
            <text x="416" y="100" font-size="11.5" font-weight="800" fill="var(--accent-purple)">4 Motor p₄(ϑ): ${(p4 * 100).toFixed(2)}%</text>
            <text x="416" y="124" font-size="11" fill="var(--text)">Fark p₄ − p₂: ${(diff >= 0 ? '+' : '') + fmtNum(diff, 4)}</text>
            <rect x="414" y="144" width="184" height="48" rx="8" fill="var(--surface)" stroke="${winCol}" stroke-width="1.8"/>
            <text x="506" y="172" text-anchor="middle" font-size="10.4" font-weight="800" fill="${winCol}">${winner}</text>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>p₄(ϑ) − p₂(ϑ) = ϑ²(ϑ − 1)(3ϑ − 1) = ${(diff >= 0 ? '+' : '') + fmtNum(diff, 5)}</strong> &nbsp;|&nbsp; <strong style="color:${winCol}">${winner}</strong></div>
        `;
      } else {
        const qLbl = document.getElementById('stQVal');
        const rLbl = document.getElementById('stRVal');
        const bLbl = document.getElementById('stBVal');
        const cLbl = document.getElementById('stCVal');
        if (qLbl) qLbl.textContent = fmtNum(qParam, 2);
        if (rLbl) rLbl.textContent = String(pR);
        if (bLbl) bLbl.textContent = String(pB);
        if (cLbl) cLbl.textContent = String(pC);

        const pSwitch = 1 / (1 + qParam);
        const pRn = pR / (pR + pB);
        const pR1GivenR2 = (pR + pC) / (pR + pB + pC);
        const pB1GivenR2 = pB / (pR + pB + pC);

        // Left: Ziegenproblem curve 1/(1+q); Right: Pólya Bar comparison
        const lL = 48, lR = 290, lT = 36, lB = 205;
        const mx = (qv) => lL + qv * (lR - lL);
        const my = (pv) => lB - pv * (lB - lT);
        const qs = [], ps = [];
        for (let i = 0; i <= 50; i++) {
          const qv = i / 50;
          qs.push(qv);
          ps.push(1 / (1 + qv));
        }

        const barW = 190;
        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <!-- Left: Ziegenproblem -->
            <rect x="12" y="14" width="292" height="222" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
            <text x="158" y="30" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--accent-green)">★ Ziegenproblem: P(A₃|M₂) = 1/(1+q)</text>
            <line x1="${lL}" y1="${lB}" x2="${lR}" y2="${lB}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${lL}" y1="${lT}" x2="${lL}" y2="${lB}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${lL}" y1="${my(0.5).toFixed(1)}" x2="${lR}" y2="${my(0.5).toFixed(1)}" stroke="var(--accent-red)" stroke-width="1.2" stroke-dasharray="4,3"/>
            <polyline points="${makePolylinePoints(qs, ps, mx, my)}" fill="none" stroke="var(--accent-green)" stroke-width="2.8"/>
            <circle cx="${mx(qParam).toFixed(1)}" cy="${my(pSwitch).toFixed(1)}" r="5.5" fill="var(--rwth-blue)" stroke="var(--surface)" stroke-width="2"/>
            <text x="${lL - 6}" y="${my(1) + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">1.0</text>
            <text x="${lL - 6}" y="${my(0.5) + 4}" text-anchor="end" font-size="10" font-weight="800" fill="var(--accent-red)">0.5</text>
            <text x="${mx(qParam).toFixed(1)}" y="${lB + 16}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--rwth-blue)">q=${fmtNum(qParam, 2)}</text>

            <!-- Right: Pólya Urne -->
            <rect x="318" y="14" width="290" height="222" rx="10" fill="var(--surface-alt)" stroke="var(--border)"/>
            <text x="463" y="32" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--rwth-blue)">A35 Pólya Urne (r=${pR}, b=${pB}, c=${pC})</text>
            <text x="336" y="64" font-size="11" font-weight="700" fill="var(--text)">P(Rₙ) = r/(r+b) = ${(pRn * 100).toFixed(1)}% (her n için sabit!)</text>
            <rect x="336" y="72" width="${barW}" height="18" rx="6" fill="var(--surface)" stroke="var(--border)"/>
            <rect x="336" y="72" width="${(barW * pRn).toFixed(1)}" height="18" rx="6" fill="var(--rwth-blue)"/>

            <text x="336" y="118" font-size="11" font-weight="700" fill="var(--accent-green)">P(R₁ | R₂) = (r+c)/(r+b+c) = ${(pR1GivenR2 * 100).toFixed(1)}%</text>
            <rect x="336" y="126" width="${barW}" height="18" rx="6" fill="var(--surface)" stroke="var(--border)"/>
            <rect x="336" y="126" width="${(barW * pR1GivenR2).toFixed(1)}" height="18" rx="6" fill="var(--accent-green)"/>

            <text x="336" y="172" font-size="11" font-weight="700" fill="var(--accent-purple)">P(R₁ᶜ | R₂) = b/(r+b+c) = ${(pB1GivenR2 * 100).toFixed(1)}%</text>
            <rect x="336" y="180" width="${barW}" height="18" rx="6" fill="var(--surface)" stroke="var(--border)"/>
            <rect x="336" y="180" width="${(barW * pB1GivenR2).toFixed(1)}" height="18" rx="6" fill="var(--accent-purple)"/>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>★ Ziegenproblem (q = ${fmtNum(qParam, 2)}):</strong> Değiştirme kazanma olasılığı <strong>P(A₃|M₂) = ${fmtNum(pSwitch, 4)} (${(pSwitch * 100).toFixed(1)}%) ≥ 50%</strong>!</div>
          <div style="margin-top:4px"><strong>A35 Pólya (r=${pR}, b=${pB}, c=${pC}):</strong> P(Rₙ) = ${pR}/${pR + pB} = ${(pRn * 100).toFixed(1)}% &nbsp;|&nbsp; P(R₁|R₂) = ${pR + pC}/${pR + pB + pC} = ${(pR1GivenR2 * 100).toFixed(1)}% (${pC === 0 ? 'c=0 ⇒ bağımsız!' : 'c>0 ⇒ pozitif korelasyon!'})</div>
        `;
      }
    }

    mount.querySelectorAll('.lab-preset-btn[data-sttab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.dataset.sttab;
        mount.querySelectorAll('.lab-preset-btn[data-sttab]').forEach((x) => x.classList.toggle('active', x === b));
        buildControls();
        render();
      });
    });

    buildControls();
    render();
  }

  /* ---------- 11. 20-QUESTION BLATT 1–5 & TEIL 1 TIMED QUIZ (#huk-quiz-mount) ---------- */
  function initHukQuiz() {
    const mount = document.getElementById('huk-quiz-mount');
    if (!mount) return;

    const QUESTIONS = [
      // Blatt 1 (3)
      {
        grp: 'b12',
        tag: 'Blatt 1 · A1 (Teil A)',
        q: '1. F(x₁, x₂, x₃) = (x₁, x₂x₃, 2x₃²)ᵀ vektör alanı için Jacobimatrix DF(x)\'ten okunan div F(x) ve rot F(x) nedir?',
        opts: [
          'div F = 1 + 4x₃, rot F = (0, 0, 0)ᵀ',
          'div F = 1 + 5x₃, rot F = (−x₂, 0, 0)ᵀ',
          'div F = 1 + 5x₃, rot F = (+x₂, 0, 0)ᵀ',
          'div F = x₃ + 4x₃, rot F = (0, −x₂, 0)ᵀ',
        ],
        ans: 1,
        exp: 'Blatt 1 A1(b): DF köşegen toplamı (Spur) = 1 + x₃ + 4x₃ = 1 + 5x₃. Rotasyonun 1. bileşeni ∂F₃/∂x₂ − ∂F₂/∂x₃ = 0 − x₂ = −x₂; diğer iki bileşen 0!',
      },
      {
        grp: 'b12',
        tag: 'Blatt 1 · A3 (Teil A)',
        q: '2. ℝⁿ∖{0} (n ≥ 2) üzerinde f(x) = |x|^α için Δ|x|^α = α(α + n − 2)|x|^(α−2) formülüne göre 3D\'de (n=3) hangi sıfırdan farklı α değeri f\'yi harmonik (Δf = 0) yapar?',
        opts: ['α = −2', 'α = −1 (yani 1/r Coulomb potansiyeli!)', 'α = +1', 'α = −3'],
        ans: 1,
        exp: 'Blatt 1 A3(c): α(α + n − 2) = 0 ⇔ α = 0 veya α = 2 − n. n = 3 için α = 2 − 3 = −1 ⇒ |x|⁻¹ = 1/r harmoniktir (n=2\'de ise ln r harmoniktir)!',
      },
      {
        grp: 'b12',
        tag: 'Blatt 1 · A4 (Teil A)',
        q: '3. Sabit m ∈ ℝ³ ve a ≠ 0 için a·rot F = m denkleminin bir özel çözümü F(x) = (1/(2a))(m × x) tir. Bu çözüm ℝ³\'te tekil (eindeutig) midir?',
        opts: [
          'Evet, çünkü m × x lineerdir',
          'Hayır! Herhangi bir C² skaler φ için F + ∇φ eklenirse rot(∇φ) = 0 olduğundan denklem yine sağlanır!',
          'Evet, çünkü div(m × x) = 0\'dır',
          'Hayır, yalnızca sabit vektör eklenebilir, ∇φ eklenemez',
        ],
        ans: 1,
        exp: 'Blatt 1 A4(b): rot(m × x) = 2m ⇒ F = (1/(2a))(m × x) çözer. Ancak rot(F + ∇φ) = rot F + 0 = m/a olduğu için çözüm sonsuz çeşitlidir (Ayar serbestliği!).',
      },

      // Blatt 2 (4)
      {
        grp: 'b12',
        tag: 'Blatt 2 · A5 (Teil A)',
        q: '4. Levi-Civita daraltma özdeşliği ∑ₖ₌₁³ εᵢⱼₖ·εₖₘₙ neye eşittir ve hangi vektör özdeşliğini doğrudan kanıtlar?',
        opts: [
          'δᵢₘδⱼₙ + δᵢₙδⱼₘ (Skaler çarpım)',
          'δᵢₘδⱼₙ − δᵢₙδⱼₘ (Graßmann özdeşliği: a×(b×c) = b(a·c) − c(a·b))',
          'δᵢⱼδₘₙ (Jacobi özdeşliği)',
          '0 (çünkü εᵢⱼₖ antisimetriktir)',
        ],
        ans: 1,
        exp: 'Blatt 2 A5(a)–(b): Döngüsel simetriyle εₖₘₙ = εₘₙₖ yazıldığında ∑_k εᵢⱼₖεₘₙₖ = δᵢₘδⱼₙ − δᵢₙδⱼₘ çıkar ve bu Graßmann (BAC−CAB) özdeşliğini tek satırda verir!',
      },
      {
        grp: 'b12',
        tag: 'Blatt 2 · A7 & A8 (Teil A)',
        q: '5. F(t) = ∫<sub>−∞</sub>^∞ e^(−x²)cos(xt) dx parametreli integrali için kısmi integrasyon sonucu hangi DGL ve kapalı çözüm elde edilir?',
        opts: [
          'F′(t) = −(t/2)F(t), F(0) = √π ⇒ F(t) = √π · e^(−t²/4)',
          'F′(t) = −2t·F(t), F(0) = √π ⇒ F(t) = √π · e^(−t²)',
          'F′(t) = +(t/2)F(t) ⇒ F(t) = √π · e^(+t²/4)',
          'F′(t) = −F(t) ⇒ F(t) = √π · e^(−t)',
        ],
        ans: 0,
        exp: 'Blatt 2 A7: Majorant |x|e^(−x²) ∈ L¹ ile türev integral altına girer: F′(t) = −∫ x·e^(−x²)sin(xt)dx. Kısmi integrasyonla F′(t) = −(t/2)F(t) ve F(0) = √π ⇒ F(t) = √π·e^(−t²/4)!',
      },
      {
        grp: 'b12',
        tag: 'Blatt 2 · B1 (Teil B · KGÜ)',
        q: '6. C² fonksiyonlar f, g: ℝ³ → ℝ için Laplace çarpım kuralı Δ(fg) ve 2B\'de F⊥ = (−F₂, F₁)ᵀ için div(F⊥) nedir?',
        opts: [
          'Δ(fg) = fΔg + gΔf ve div(F⊥) = +rot F',
          'Δ(fg) = fΔg + gΔf + 2(∇f · ∇g) ve div(F⊥) = −rot F',
          'Δ(fg) = fΔg − gΔf + ∇f·∇g ve div(F⊥) = 0',
          'Δ(fg) = Δf · Δg ve div(F⊥) = div F',
        ],
        ans: 1,
        exp: 'Blatt 2 B1: Δ(fg) = div(g∇f + f∇g) = gΔf + fΔg + 2∇f·∇g (çapraz 2∇f·∇g terimini asla unutma!). Ve div(−F₂, F₁) = −∂₁F₂ + ∂₂F₁ = −rot F!',
      },
      {
        grp: 'b12',
        tag: 'Blatt 2 · B3 (Teil B · KGÜ)',
        q: '7. B(t) = (0, 0, bt)ᵀ için A(x,t) = (bt/2)(−y, x, 0)ᵀ ve E = −∂_t A alındığında, A′ = A + f dönüşümünün HEM B\'yi HEM E\'yi değiştirmemesi için f(x, t) ne olmalıdır?',
        opts: [
          'f(x, t) = ∇φ(x, t) (zamana bağlı herhangi bir gradyan)',
          'f(x, t) = ∇φ(x) — yani ZAMANDAN BAĞIMSIZ bir skaler potansiyelin gradyanı!',
          'f(x, t) yalnızca 0 olabilir',
          'div f = 0 olması yeterlidir',
        ],
        ans: 1,
        exp: 'Blatt 2 B3(d): rot f = 0 (B korunsun) ⇒ f = ∇φ; ayrıca E = −∂_t A korunsun diye ∂_t f = 0 olmalı! Dolayısıyla f(x) = ∇φ(x) zamandan bağımsızdır!',
      },

      // Blatt 3 (3)
      {
        grp: 'b34',
        tag: 'Blatt 3 · A9 & B6 (Teil A & B)',
        q: '8. Blatt 3 A9\'da merkezi alan F(x) = f(x)·ê_r (ℝ³∖{0}) bir Gradientenfeld ise neden f(x) yalnızca yarıçap r = |x|\'e bağlı (radialsymmetrisch) olmak zorundadır?',
        opts: [
          'rot F = ∇f × ê_r = 0 ⇒ ∇f ∥ ê_r ⇒ S_r(0) küresi üzerindeki her teğet yönde ∂_v f = 0 ⇒ B6\'daki küre eğrisiyle f(x) = f(y)!',
          'Çünkü her merkezi alan otomatik olarak radialsymmetrisch\'tir',
          'Çünkü div F = 0 olur',
          'Çünkü S_r(0) küresi tek noktadan oluşur',
        ],
        ans: 0,
        exp: 'Blatt 3 A9 + B6: rot(f ê_r) = ∇f × ê_r = 0 olduğundan ∇f tamamen radyal yöndedir; S_r(0) küresi üzerindeki her eğride γ̇ ⊥ ê_r ⇒ d/dt f(γ(t)) = 0 ⇒ küre üzerinde f sabittir!',
      },
      {
        grp: 'b34',
        tag: 'Blatt 3 · A10 & A12 (Teil A)',
        q: '9. Helis γ₂(t) = (cos t, sin t, t)ᵀ (t ∈ [0, 2π]) uzunluğu L(γ₂) ile F = (2xy + e^x, x² + 2y)ᵀ alanının (0,0) → (1,2) eğri integrali sırasıyla nedir?',
        opts: [
          'L(γ₂) = 2π ve ∫ F·dx = e + 4',
          'L(γ₂) = 2π√2 ve ∫ F·dx = e + 5',
          'L(γ₂) = 4π ve ∫ F·dx = e + 6',
          'L(γ₂) = 2π√2 ve ∫ F·dx = 2e + 5',
        ],
        ans: 1,
        exp: 'Blatt 3 A10(b): |γ̇₂| = √(sin²t + cos²t + 1) = √2 ⇒ L = 2π√2. A12: φ(x,y) = x²y + e^x + y² ⇒ φ(1,2) − φ(0,0) = (2 + e + 4) − (0 + 1 + 0) = e + 5!',
      },
      {
        grp: 'b34',
        tag: 'Blatt 3 · B5 (Teil B · KGÜ)',
        q: '10. Neilsche Parabel γ₃(t) = (t², t³)ᵀ (t ∈ [−1, 1]) eğrisi için (einfach, geschlossen, regulär) üçlüsü hangisidir?',
        opts: [
          '(EVET, HAYIR, EVET)',
          '(HAYIR, HAYIR, HAYIR)',
          '(EVET, HAYIR, HAYIR) — çünkü t ↦ t³ birebir ama γ̇₃(0) = (0, 0)ᵀ (cusp)!',
          '(EVET, EVET, HAYIR)',
        ],
        ans: 2,
        exp: 'Blatt 3 B5: t ↦ t³ kesin artan olduğundan γ₃(t₁) = γ₃(t₂) ⇒ t₁ = t₂ (einfach ✓). γ₃(−1)=(1,−1)≠(1,1)=γ₃(1) (geschlossen ✗). γ̇₃(0)=(0,0) ⇒ regulär DEĞİL ✗!',
      },

      // Blatt 4 (4)
      {
        grp: 'b34',
        tag: 'Blatt 4 · A13 (Teil A)',
        q: '11. 3B küresel kabuk H₃ = {1 < x² + y² + z² < 9} ⊂ ℝ³ ile 2B yarım kesikli halka G₂ = {r<3} ∖ ({r≤1} ∪ [2,3]×{0}) ⊂ ℝ² basit bağlantılı (einfach zusammenhängend) mıdır?',
        opts: [
          'H₃ HAYIR, G₂ EVET',
          'Her ikisi de HAYIR',
          'H₃ EVET (𝕊² üzerindeki her C¹ eğri en az bir p noktasını ıskalar!), G₂ HAYIR (r=1.5 çemberi iç deliği sarar!)',
          'Her ikisi de EVET',
        ],
        ans: 2,
        exp: 'Blatt 4 A13: 3B\'de H₃ içindeki kapalı eğri r=2 küresine projekte edilip ıskalanan p noktasının karşısına büzülebilir (EVET ✓). 2B\'de G₂\'nin kesiği x=2\'de bittiği için r≤1 deliği kapalı kalır (HAYIR ✗)!',
      },
      {
        grp: 'b34',
        tag: 'Blatt 4 · A14 & B7 (Teil A & B)',
        q: '12. Blatt 4 B7\'deki H₁ = B₁(0)∖{0} ⊂ ℝ³, H₂ = ℝ³∖(z-ekseni) ve H₃ = {(x,y,z) ∈ ℝ³: z ≠ 0} bölgelerinden hangileri basit bağlantılıdır?',
        opts: [
          'Yalnızca H₁ = B₁(0)∖{0} EVET; H₂ (z-ekseni teli) ve H₃ (bağlantılı bile değil!) HAYIR!',
          'H₁ ve H₂ EVET; H₃ HAYIR',
          'H₁ ve H₃ EVET; H₂ HAYIR',
          'Üçü de HAYIR',
        ],
        ans: 0,
        exp: 'Blatt 4 B7(b): H₁\'deki delik tek nokta olduğundan 3B\'de etrafından kaydırılıp büzülür (EVET ✓). H₂ sonsuz tel çıkarır (∮ F_vort = 2π ≠ 0 → HAYIR). H₃ iki kopuk yarı uzaydır (wegzusammenhängend bile değil → HAYIR)!',
      },
      {
        grp: 'b34',
        tag: 'Blatt 4 · A15 & B8 (Teil A & B)',
        q: '13. Ω = ℝ²∖{0} içinde γ₀(t) = (cos 2πt, sin 2πt)ᵀ ile γ₁(t) = (cos 2πt, −sin 2πt)ᵀ (B8c) neden HOMOTOPİK DEĞİLDİR?',
        opts: [
          'Çünkü yarıçapları farklıdır',
          'Çünkü F = (−y,x)/(x²+y²) için rot F = 0 iken ∮<sub>γ₀</sub> F·dx = +2π ≠ −2π = ∮<sub>γ₁</sub> F·dx (zıt yönelim)!',
          'Çünkü başlangıç noktaları (1, 0) farklıdır',
          'Aslında homotopiktirler',
        ],
        ans: 1,
        exp: 'Blatt 4 B8(c): Homotopik kapalı eğrilerde rot F = 0 olan her alan aynı çizgi integralini vermelidir (Satz 2.22 — homotopi değişmezliği: Rot F = 0 iken homotopik eğrilerde ∫_{γ₀} F·dx = ∫_{γ₁} F·dx). Burada +2π ≠ −2π olduğundan homotopi imkansızdır!',
      },
      {
        grp: 'b34',
        tag: 'Blatt 4 · A16 & B9 (Teil A & B)',
        q: '14. Blatt 4 A16\'daki Φ(x) = ∫<sub>γ_x</sub> F·dx potansiyel inşası neden Ω = ℝ²∖{(0, 1)} bölgesinde BOZULUR?',
        opts: [
          'Çünkü (0,0) ∉ Ω olur',
          'Çünkü Ω basit bağlantılı değildir: (0,1) etrafındaki girdap alanında (0,1)\'in solundan ve sağından giden iki yolun integrali 2π fark eder (Φ iyi tanımlı değil!)',
          'Çünkü F sürekli değildir',
          'Çünkü ∂_j Φ = F_j türev adımı 2B\'de çalışmaz',
        ],
        ans: 1,
        exp: 'Blatt 4 A16: Basit bağlantılılık olmadan iki farklı yolun farkı olan kapalı döngü (0,1) deliğini sarıp 2π ≠ 0 verebilir; bu yüzden Φ(x) tek bir sayıya iyi tanımlı olmaz!',
      },

      // Blatt 5 (3)
      {
        grp: 'b5',
        tag: 'Blatt 5 · A17 & A18 (Teil A)',
        q: '15. Blatt 5 A17\'deki A = (−∫<sub>−∞</sub>^y F₃ dt, 0, ∫<sub>−∞</sub>^y F₁ dt)ᵀ formülünün (rot A)₂ = F₂ eşitliğini kanıtlarken hangi hipotez kritik rol oynar?',
        opts: [
          'rot F = 0 şartı',
          'div F = 0 şartı: −(∂_x F₁ + ∂_z F₃) = ∂_y F₂ yazılarak t-integrali FTC ile F₂(x,y,z) − 0 = F₂ verir!',
          'F₂ ≡ 0 varsayımı',
          'F\'nin radyal simetrik olması',
        ],
        ans: 1,
        exp: 'Blatt 5 A17(a): (rot A)₂ = ∂_z A₁ − ∂_x A₃ = −∫<sub>−∞</sub>^y (∂_z F₃ + ∂_x F₁) dt. div F = 0 sayesinde integrand tam ∂_t F₂(x,t,z) olur ve kompakt destekle alt sınır 0 gider ⇒ F₂!',
      },
      {
        grp: 'b5',
        tag: 'Blatt 5 · A19 (Teil A)',
        q: '16. Blatt 5 A19\'daki Φ(s) = ∫₀<sup>2π</sup> (1 + s·cos θ)/(1 + 2s·cos θ + s²) dθ fonksiyonu s = 1\'de 2π → π → 0 sıçraması yapar. Bu neden Satz 3.1 (süreklilik) ile ÇELİŞMEZ?',
        opts: [
          'Çünkü integral aralığı [0, 2π] sonsuzdur',
          'Çünkü integrand g(s, θ), (s, θ) = (1, π) noktasında paydası 1 − 2 + 1 = 0 olduğundan [0, 2]×[0, 2π] üzerinde SÜREKLİ DEĞİLDİR!',
          'Çünkü cos θ türevlenemez',
          'Çünkü Φ(1) tanımsızdır (var değildir)',
        ],
        ans: 1,
        exp: 'Blatt 5 A19(b): s = 1\'de θ ≠ π için integrand ½ olduğundan Φ(1) = π mevcuttur! Ancak g(s, θ) noktası (1, π)\'de tekil (süreksiz) olduğu için Satz 3.1 (sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt) hipotezi bozulur.',
      },
      {
        grp: 'b5',
        tag: 'Blatt 5 · B10d, B11 & B12 (Teil B · KGÜ)',
        q: '17. Blatt 5 B12\'de 3B Coulomb alanı E(x) = x/|x|³ (div E = 0) için ℝ³∖{0} üzerinde global bir A (rot A = E) vektör potansiyeli neden YOKTUR?',
        opts: [
          'Çünkü div E ≠ 0\'dır',
          'Çünkü U₊ ve U₋ üzerinde tanımlı A₊, A₋ için A₊ − A₋ = (2/(x²+y²))(−y,x,0)ᵀ olup xy-birim çemberinde ∮(A₊−A₋)·dx = 4π ≠ 0 çıkar (global A olsaydı 0 olmalıydı!)',
          'Çünkü ℝ³∖{0} basit bağlantılı değildir',
          'Çünkü E(x) sürekli değildir',
        ],
        ans: 1,
        exp: 'Blatt 5 B12(c): Global A olsaydı U_± yıldız bölgelerinde A−A_± = ∇φ_± ⇒ A₊−A₋ = ∇(φ₋−φ₊) olur ve her kapalı döngüde integrali 0 çıkardı; oysa xy-çemberinde 4π ≠ 0 (çelişki!).',
      },

      // Teil 1 Fragenkatalog (3)
      {
        grp: 't1',
        tag: 'Teil 1 · Frage 1 (Fragenkatalog)',
        q: '18. div F = 0 ve rot F = 0 sağlayan her harmonik alan için Ω₁ = ℝ³∖{0} ve Ω₂ = ℝ³∖{3 dikey doğru} bölgelerinde (Gradientenfeld?, Rotationsfeld?) yanıtları nedir?',
        opts: [
          'Ω₁: (EVET, EVET) • Ω₂: (HAYIR, HAYIR)',
          'Ω₁: (EVET, HAYIR — Coulomb!) • Ω₂: (HAYIR — Girdap!, EVET!)',
          'Ω₁: (HAYIR, EVET) • Ω₂: (EVET, HAYIR)',
          'Her ikisinde de (HAYIR, HAYIR)',
        ],
        ans: 1,
        exp: 'Teil 1 Frage 1: ℝ³∖{0} basit bağlantılıdır (Gradient ✓) ama kapalı boşluk/delik yüzünden Coulomb\'un vektör potansiyeli yoktur (Rotation ✗). 3 dikey doğru çıkarılınca girdap alanı Gradient olamaz (✗) ama kapalı oyuk olmadığından her div=0 alan Rotationsfeld olur (✓)!',
      },
      {
        grp: 't1',
        tag: 'Teil 1 · Frage 2 & 3 (Fragenkatalog)',
        q: '19. Frage 3\'teki kompakt silindir destekli F = (1 − ρ²)² e₃ (ρ ≤ 1) alanı için ρ > 1 dışında F ≡ 0 olmasına karşın neden HİÇBİR A (rot A = F) vektör potansiyeli tüm ρ > 1\'de sıfır olamaz?',
        opts: [
          'Çünkü R > 1 çemberinde Stokes teoremiyle ∮<sub>K_R</sub> A·dx = ∬<sub>D_R</sub> F₃ dx dy = π/3 ≠ 0 olmak zorundadır (Aharonov–Bohm etkisi!)',
          'Çünkü F süreksizdir',
          'Çünkü Poincaré formülü daima yanlıştır',
          'Çünkü div A = 0 seçilmemiştir',
        ],
        ans: 0,
        exp: 'Teil 1 Frage 3: Akı ∬<sub>ρ≤1</sub> (1−ρ²)² dA = 2π∫₀¹ ρ(1−ρ²)² dρ = π/3 ≠ 0! Stokes gereği R > 1 çemberinde ∮<sub>K_R</sub> A·dx = π/3 ≠ 0 kalır; bu yüzden A asla tüm ρ > 1\'de 0 olamaz!',
      },
      {
        grp: 't1',
        tag: 'Teil 1 · Frage 4 (Fragenkatalog)',
        q: '20. γ(t) = (t·sin(2πt), t + 2t²)ᵀ (t ∈ [1, 2]) eğrisi boyunca girdap alanı F₂(x,y) = (−y, x)/(x² + y²) integrali ∫_γ F₂·dx kaçtır?',
        opts: [
          '2π (çünkü F₂ girdap alanıdır)',
          'Hesaplanamaz (çünkü F₂ konservatif değildir)',
          '0 — çünkü y(t) = t + 2t² ≥ 3 > 0 olduğundan γ tamamen basit bağlantılı {y > 0} üst yarı düzleminde kalır ve φ₂(0,10) − φ₂(0,3) = π/2 − π/2 = 0!',
          'π/2',
        ],
        ans: 2,
        exp: 'Teil 1 Frage 4(2): BÜYÜK TUZAK! F₂ tüm ℝ²∖{0}\'da konservatif değildir, AMA {y > 0} üst yarı düzleminde φ₂(x,y) = π/2 − arctan(x/y) potansiyeline sahiptir! Uçlar γ(1)=(0,3), γ(2)=(0,10) ⇒ 0!',
      },

      // Blatt 6–7 (8)
      {
        grp: 'b67',
        tag: 'Blatt 6 · A21 (Teil A)',
        q: '21. f(x,y) = (2 − xy)xy·e^(−xy) fonksiyonu için [0,1]×[0,∞) üzerinde ∫₀¹(∫₀^∞ f dy)dx = 0 ≠ 1 = ∫₀^∞(∫₀¹ f dx)dy çıkar. Bu neden Fubini Teoremi (Satz 3.9) ile ÇELİŞMEZ?',
        opts: [
          'Çünkü f sürekli değildir',
          'Çünkü bölge [0,1]×[0,∞) sınırsızdır (kompakt değil!) ve ayrıca mutlak integral ∫₀¹∫₀^∞ |f| dy dx = 8e⁻²∫₀¹ (1/x) dx = +∞ ıraksar!',
          'Çünkü x ve y yer değiştiremez',
          'Çünkü f(0,0) = 0\'dır',
        ],
        ans: 1,
        exp: 'Blatt 6 A21: Satz 3.9 kompakt dikdörtgen [a,b]×[c,d] gerektirir; sınırsız bölgede genelleştirilmiş Fubini için de ∬|f| < ∞ şarttır, oysa burada ∬|f| = ∞!',
      },
      {
        grp: 'b67',
        tag: 'Blatt 6 · A22 & A23 (Teil A)',
        q: '22. Taban alanı Area(A) ve yüksekliği h olan genel koni K(A,h) için z₀ ∈ [0,h] yüksekliğindeki kesit alanı nedir ve A23\'teki G = {0≤y≤1, y≤x≤1+y²} x-dış kaç Normalbereich\'e bölünür?',
        opts: [
          'Area(S(z₀)) = (1 − z₀/h)·Area(A) ve G tek parçadır',
          'Area(S(z₀)) = (1 − z₀/h)²·Area(A) (2B alan λ² ile ölçeklenir!) ve G, x = 1 noktasında 2 parçaya (G₁ ∪ G₂) bölünür!',
          'Area(S(z₀)) = (1 − z₀/h)³·Area(A) ve G 3 parçaya bölünür',
          'Area(S(z₀)) = Area(A) sabittir ve G 2 parçaya bölünür',
        ],
        ans: 1,
        exp: 'Blatt 6 A22–A23: 2B ölçeklemede alan λ² = (1−z₀/h)² ile çarpılır ⇒ Cavalieri ile vol = ⅓ Area(A)h! A23\'te x=1\'de hem alt hem üst sınır kuralı değiştiği için G = G₁ ∪ G₂ olur.',
      },
      {
        grp: 'b67',
        tag: 'Blatt 6 · A24 & B13 (Teil A & B)',
        q: '23. B13(b)\'deki ∫₀¹∫₀¹ x·e^(xy) dx dy integralini en hızlı çözmek için Fubini ile hangi sıraya geçilir ve sonuç kaç çıkar?',
        opts: [
          'Önce dx bırakılır; sonuç e − 1',
          'Önce dy alınır: ∫₀¹ x·e^(xy) dy = [e^(xy)]₀¹ = e^x − 1, sonra ∫₀¹(e^x − 1)dx = e − 2!',
          'Önce dy alınır; sonuç e + 2',
          'Fubini uygulanamaz; sonuç 1',
        ],
        ans: 1,
        exp: 'Blatt 6 B13(b): Kompakt [0,1]² üzerinde sürekli ⇒ önce dy alınca x çarpanı e^(xy)\'nin iç türevini tamamlar: ∫₀¹(e^x − 1)dx = e − 2!',
      },
      {
        grp: 'b67',
        tag: 'Blatt 6 · B14 & B15 (Teil B · KGÜ)',
        q: '24. B14\'te P = {x² ≤ y ≤ 2} parabol diliminin ağırlık merkezi (x_S, y_S) ile B15\'te R = {1 ≤ x²+y² ≤ 4} halkasında ∫_R x² d(x,y) sırasıyla nedir?',
        opts: [
          '(0, 1) ve 3π',
          '(0, 6/5) ve 15π/4',
          '(0, 4/5) ve 15π/2',
          '(1, 6/5) ve 4π',
        ],
        ans: 1,
        exp: 'Blatt 6 B14: Simetriden x_S = 0, y_S = (16√2/5)/(8√2/3) = 6/5. B15: 4 kartezyen parçadan J(2)−J(1) = (π/4)(2⁴−1⁴) = 15π/4!',
      },
      {
        grp: 'b67',
        tag: 'Blatt 7 · A25 & A26 (Teil A)',
        q: '25. A25(b) oktahedronu M = {|x|+|y|+|z| ≤ 1} ile A26 eğik silindiri V = {−1−x ≤ z ≤ 1+x, x²+y² ≤ 1} hacimleri sırasıyla kaçtır?',
        opts: [
          'vol(M) = 4/3 ve vol(V) = 2π',
          'vol(M) = 2/3 ve vol(V) = π',
          'vol(M) = 8/3 ve vol(V) = 4π',
          'vol(M) = 4/3 ve vol(V) = 0',
        ],
        ans: 0,
        exp: 'Blatt 7 A25(b): Kesit alanı A(z) = 2(1−|z|)² ⇒ vol(M) = 4∫₀¹(1−z)²dz = 4/3. A26: ∬_{B₁}(2+2x)dA = 2π + 0 = 2π!',
      },
      {
        grp: 'b67',
        tag: 'Blatt 7 · B16 & B17 (Teil B · KGÜ)',
        q: '26. B17\'de D = B₃(0) ∖ (L₁ ∪ L₂) (r₁ = r₂ = ½ olan 2 ayrık delik) bölgesinde F = ½(−y, x)ᵀ için pozitif yönlü ∂D sınır integrali ∮_{∂D} F·dx kaçtır?',
        opts: [
          '9π + π/4 + π/4 = 19π/2 (delikler CCW)',
          '9π − π/4 − π/4 = 17π/2 (dış sınır CCW, her iki iç delik CW!)',
          '9π − π/2 − π/2 = 8π',
          '0 (çünkü kapalı eğri)',
        ],
        ans: 1,
        exp: 'Blatt 7 B17: Sol el kuralına göre dış sınır CCW (+9π), iç delikler CW (−π/4 ve −π/4)! Green ile sağlama: rot F = 1 ⇒ ∬_D 1 = Area(D) = 9π − π/2 = 17π/2!',
      },
      {
        grp: 'b67',
        tag: 'Blatt 7 · A27 & A28 (Teil A)',
        q: '27. f(x) = |sin x| fonksiyonunun Fourier serisinde neden TÜM b_k = 0 ve TÜM tek a_{2m+1} = 0 çıkar?',
        opts: [
          'Çünkü f tek fonksiyondur',
          'Çünkü |sin x| hem ÇİFT (⇒ b_k = 0) hem de π-periyodiktir (f(x+π) = f(x) ⇒ tek harmonikler 0)!',
          'Çünkü |sin x| süreksizdir',
          'Yalnızca b_k = 0 olur, a₁ ≠ 0 çıkar',
        ],
        ans: 1,
        exp: 'Blatt 7 A28: |sin(−x)| = |sin x| (çift ⇒ b_k = 0) ve |sin(x+π)| = |sin x| (π-periyodik ⇒ a_k çarpanı 1+(−1)^k tek k\'larda 0)! Sadece a₀ = 4/π ve a_{2m} = −4/(π(4m²−1)) kalır.',
      },
      {
        grp: 'b67',
        tag: 'Blatt 7 · B18 (Teil B · KGÜ)',
        q: '28. Dirichlet çekirdeği D_N(t) = ∑_{k=−N}^N e^(ikt) için kapalı formül ve t = 0 noktasındaki değeri nedir?',
        opts: [
          'sin(Nt)/sin(t) ve D_N(0) = N',
          'sin((N+½)t)/sin(t/2) (t ∉ 2πℤ) ve D_N(0) = 2N + 1!',
          'cos((N+½)t)/cos(t/2) ve D_N(0) = 2N',
          'sin(Nt)/sin(t/2) ve D_N(0) = 2N − 1',
        ],
        ans: 1,
        exp: 'Blatt 7 B18(c): sin(t/2)·D_N(t) teleskopik toplamla sin((N+½)t) verir; t = 2πm noktalarında ∑_{k=−N}^N 1 = 2N + 1 çıkar!',
      },

      // Blatt 8–9 (8)
      {
        grp: 'b89',
        tag: 'Blatt 8 · A29 & A30 (Teil A)',
        q: '29. Periyodik faltung (f∗g)(x) = (1/2π)∫₀^{2π} f(x−y)g(y) dy için c_k(f∗g) neye eşittir ve χ∗χ fonksiyonu [−π,π] üzerinde hangi fonksiyona eşittir?',
        opts: [
          'c_k(f) + c_k(g) ve χ∗χ = x²',
          'c_k(f)·c_k(g) ve (χ∗χ)(x) = |x|/(2π) ⇒ c_k(|x|) = 2π·(c_k(χ))²!',
          '2π·c_k(f)·c_k(g) ve χ∗χ = |x|',
          'c_k(f)·c_k(g) ve χ∗χ = sin x',
        ],
        ans: 1,
        exp: 'Blatt 8 A30: Fubini + kaydırma ile c_k(f∗g) = c_k(f)·c_k(g)! Kare dalga χ\'nin kendiyle faltungu |x|/(2π) üçgen dalgasını verir ⇒ c_0(|x|)=π/2 ve tek k için c_k(|x|)=−2/(πk²).',
      },
      {
        grp: 'b89',
        tag: 'Blatt 8 · A31 & A32 (Teil A)',
        q: '30. A31(b)\'de 2-periyodik e^t (t∈[−1,1)) için c_k(g) katsayısı ile A32 yarım dalga doğrultucu f = ½(sin x + |sin x|) için b₁ katsayısı nedir?',
        opts: [
          'c_k(g) = (−1)^k sinh(1)/(1 − iπk) ve b₁ = 1/2!',
          'c_k(g) = cosh(1)/(1 + iπk) ve b₁ = 1',
          'c_k(g) = (−1)^k sinh(1)/(1 + π²k²) ve b₁ = 0',
          'c_k(g) = sinh(1)/(1 − ik) ve b₁ = −1/2',
        ],
        ans: 0,
        exp: 'Blatt 8 A31(b): ½∫_{−1}^1 e^((1−iπk)t)dt = (−1)^k sinh(1)/(1−iπk). A32: ½(sin x + |sin x|) olduğundan tek sinüs terimi ½ sin x ⇒ b₁ = ½!',
      },
      {
        grp: 'b89',
        tag: 'Blatt 8 · B19 & B20 (Teil B · KGÜ)',
        q: '31. B20\'de 2π-periyodik f için c_k(f′) = ik·c_k(f) kuralının parçalı C¹ fonksiyonlarda da geçerli olabilmesi için hangi ek şart ZORUNLUDUR?',
        opts: [
          'f çift fonksiyon olmalıdır',
          'f tüm ℝ\'de SÜREKLİ (özellikle sınırda f(0) = f(2π), sıçrama YOK!) olmalıdır ki kısmi integrasyondaki ara ve uç sınır terimleri teleskopik iptal olsun!',
          'f\'nin 2. türevi var olmalıdır',
          'Ek şart gerekmez, her parçalı C¹ fonksiyonda geçerlidir',
        ],
        ans: 1,
        exp: 'Blatt 8 B20(c): x² (on [−π,π]) sürekli olduğu için (x²)′ = 2x kuralı çalışır; oysa sıçramalı Sägezahn s(x) = (π−x)/2\'de f(0⁺)≠f(2π⁻) olduğundan kural bozulur!',
      },
      {
        grp: 'b89',
        tag: 'Blatt 8 · B21 (Teil B · KGÜ)',
        q: '32. B21(b)\'de ∫₀^π (sin t)/t dt > π/2 kanıtında sin t ≥ t − t³/6 eşitsizliği neden doğrudan [0, π]\'nin tamamında değil [0, √6] + [√6, π] diye bölünerek uygulanır?',
        opts: [
          'Çünkü t = √6\'da sin t = 0 olur',
          'Çünkü t > √6 için 1 − t²/6 NEGATİFLEŞİR (∫₀^π(1−t²/6)dt ≈ 1.419 < π/2)! Oysa [0,√6]\'da 2√6/3 ≈ 1.633 > π/2 ve [√6,π]\'de (sin t)/t > 0!',
          'Çünkü integral [√6, π]\'de ıraksar',
          'Çünkü √6 = π/2\'dir',
        ],
        ans: 1,
        exp: 'Blatt 8 B21(b): Alt sınır polinomu t = √6\'da sıfırdan geçip negatife düşer; integrali √6\'da bölünce 2√6/3 = √(8/3) > π/2 (8/3 > π²/4) anında kesin kanıt verir!',
      },
      {
        grp: 'b89',
        tag: 'Blatt 9 · A33 & A34 (Teil A)',
        q: '33. ∑_{i=1}^∞ ℙ(A_i) < ∞ ise 1. Borel–Cantelli Lemması ℙ(⋂_{k=1}^∞ ⋃_{i=k}^∞ A_i) = 0 ne anlama gelir ve A_i\'lerin bağımsız olması gerekir mi?',
        opts: [
          'Hiçbir A_i gerçekleşmez; bağımsızlık şarttır',
          'Sonsuz sayıda A_i olayının birden gerçekleşme olasılığı 0\'dır (neredeyse kesinlikle sadece sonlu sayıda A_i olur); BAĞIMSIZLIK GEREKMEZ!',
          'Tüm A_i\'ler gerçekleşir; bağımsızlık şarttır',
          'Yalnızca A₁ gerçekleşir; bağımsızlık gerekmez',
        ],
        ans: 1,
        exp: 'Blatt 9 A33(c): ⋂_k ⋃_{i≥k} A_i = {ω : ω sonsuz çok A_i\'dedir}. Kanıtta sadece üstten süreklilik ve σ-alttoplamsallık kullanılır — bağımsızlık GEREKMEZ!',
      },
      {
        grp: 'b89',
        tag: 'Blatt 9 · A35 & A36 (Teil A)',
        q: '34. A35 Pólya kavanozunda (r kırmızı, b mavi, +c aynı renk ekleme) 100. çekiliş olasılığı ℙ(R₁₀₀) ve ters koşullu olasılık ℙ(R₁ | R₂) nedir?',
        opts: [
          'ℙ(R₁₀₀) = (r+99c)/(r+b+99c) ve ℙ(R₁|R₂) = r/(r+b)',
          'ℙ(R₁₀₀) = r/(r+b) (n ve c\'den bağımsız!) ve ℙ(R₁|R₂) = (r+c)/(r+b+c)!',
          'ℙ(R₁₀₀) = 1/2 ve ℙ(R₁|R₂) = c/(r+b+c)',
          'ℙ(R₁₀₀) = r/(r+b+c) ve ℙ(R₁|R₂) = r/(r+b)',
        ],
        ans: 1,
        exp: 'Blatt 9 A35: İlk adıma koşullamalı tümevarımla her n≥1 için ℙ(R_n) = r/(r+b)! Bayes ile ℙ(R₁|R₂) = ℙ(R₂|R₁)·ℙ(R₁)/ℙ(R₂) = ℙ(R₂|R₁) = (r+c)/(r+b+c)!',
      },
      {
        grp: 'b89',
        tag: 'Blatt 9 · B22 & B23 (Teil B · KGÜ)',
        q: '35. B22\'de ℙ(A)=0.4, ℙ(B)=0.7, ℙ(A∩B)=0.3 için minimal |Ω| kaçtır ve B23\'te 4 motorlu uçak ϑ\'nın hangi aralığında 2 motorludan daha güvenilirdir?',
        opts: [
          '|Ω|_min = 3 ve ϑ ∈ (0, 1/2)',
          '|Ω|_min = 4 (4 Venn atomu da > 0!) ve ϑ ∈ (0, 1/3) (p₄ − p₂ = ϑ²(ϑ−1)(3ϑ−1) > 0)!',
          '|Ω|_min = 4 ve ϑ ∈ (1/3, 1)',
          '|Ω|_min = 2 ve ϑ ∈ (0, 1/3)',
        ],
        ans: 1,
        exp: 'Blatt 9 B22–B23: 4 ayrık Venn bölgesinin olasılıkları (0.3, 0.1, 0.4, 0.2) hepsi > 0 ⇒ |Ω| ≥ 4! Motor farkı p₄ − p₂ = ϑ²(ϑ−1)(3ϑ−1), 0 < ϑ < 1/3 iken pozitiftir.',
      },
      {
        grp: 'b89',
        tag: 'Blatt 9 · B24 & ★ Ziegenproblem (Teil B)',
        q: '36. ★ Ziegenproblem\'de aday Kapı 1\'i seçip sunucu Kapı 2\'yi açtığında (araba 1\'deyse sunucu q∈[0,1] olasılıkla 2\'yi açar), ℙ(A₃ | M₂) kaçtır ve q bilinmeden ne garantidir?',
        opts: [
          'ℙ(A₃ | M₂) = q/(1+q) ∈ [0, 1/2]',
          'ℙ(A₃ | M₂) = 1/(1+q) ∈ [1/2, 1] — yani q ne olursa olsun DEĞİŞTİRMEK asla kalmaktan daha kötü değildir (q = ½ ⇒ 2/3)!',
          'ℙ(A₃ | M₂) = 1/2 sabittir (q\'dan bağımsız)',
          'ℙ(A₃ | M₂) = 2/3 sabittir (her q için)',
        ],
        ans: 1,
        exp: 'Blatt 9 ★: ℙ(M₂) = (q + 0 + 1)/3 = (1+q)/3 ⇒ ℙ(A₃|M₂) = (1/3)/((1+q)/3) = 1/(1+q). q∈[0,1] için 1/(1+q) ∈ [1/2, 1]!',
      },
    ];

    let answers = {};
    let grpFilter = 'all';
    let showWrongOnly = false;
    let secLeft = 35 * 60;
    let timerId = null;

    function fmtClock(sec) {
      const m = Math.floor(sec / 60);
      const r = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    const FILTERS = [
      { id: 'all', lbl: 'Tümü (36)' },
      { id: 'b12', lbl: 'Blatt 1–2 (7)' },
      { id: 'b34', lbl: 'Blatt 3–4 (7)' },
      { id: 'b5', lbl: 'Blatt 5 (3)' },
      { id: 't1', lbl: 'Teil 1 (3)' },
      { id: 'b67', lbl: 'Blatt 6–7 (8)' },
      { id: 'b89', lbl: 'Blatt 8–9 (8)' },
    ];

    mount.innerHTML = `
      <div class="controls-row" style="justify-content:space-between;background:var(--surface-alt);padding:12px 15px;border-radius:10px;border:1px solid var(--border)">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <span style="font-family:var(--font-mono);font-size:18px;font-weight:800;color:var(--rwth-blue)" id="hqTimer">35:00</span>
          <button type="button" class="btn primary" id="hqTimerBtn">▶ Süreyi Başlat</button>
          <span style="font-weight:800;font-size:15px" id="hqScore">Puan: 0 / 36 (Cevaplanan: 0)</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn" id="hqWrongBtn">Sadece Yanlışları Göster</button>
          <button type="button" class="btn" id="hqResetBtn">↺ Sıfırla</button>
        </div>
      </div>
      <div class="controls-row" style="margin-top:10px;gap:6px">
        ${FILTERS.map((f) => `<button type="button" class="scenario-btn ${f.id === 'all' ? 'active' : ''}" data-hqf="${f.id}">${f.lbl}</button>`).join('')}
      </div>
      <div id="hqList" style="margin-top:12px"></div>
    `;

    const timerEl = document.getElementById('hqTimer');
    const timerBtn = document.getElementById('hqTimerBtn');
    const scoreEl = document.getElementById('hqScore');
    const wrongBtn = document.getElementById('hqWrongBtn');
    const resetBtn = document.getElementById('hqResetBtn');
    const listEl = document.getElementById('hqList');

    function updateTimerUI() {
      timerEl.textContent = ` ${fmtClock(secLeft)}`;
      timerEl.style.color = secLeft <= 120 ? 'var(--accent-red)' : 'var(--rwth-blue)';
    }

    timerBtn.addEventListener('click', () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = null;
        timerBtn.textContent = '▶ Devam Et';
        return;
      }
      timerBtn.textContent = 'Duraklat';
      timerId = setInterval(() => {
        if (secLeft > 0) {
          secLeft--;
          updateTimerUI();
        } else {
          clearInterval(timerId);
          timerId = null;
          timerBtn.textContent = 'Süre Doldu';
        }
      }, 1000);
    });

    wrongBtn.addEventListener('click', () => {
      showWrongOnly = !showWrongOnly;
      wrongBtn.classList.toggle('primary', showWrongOnly);
      wrongBtn.textContent = showWrongOnly ? 'Tüm Soruları Göster' : 'Sadece Yanlışları Göster';
      renderQuiz();
    });

    resetBtn.addEventListener('click', () => {
      answers = {};
      showWrongOnly = false;
      wrongBtn.classList.remove('primary');
      wrongBtn.textContent = 'Sadece Yanlışları Göster';
      if (timerId) { clearInterval(timerId); timerId = null; }
      secLeft = 35 * 60;
      timerBtn.textContent = '▶ Süreyi Başlat';
      updateTimerUI();
      renderQuiz();
    });

    mount.querySelectorAll('.scenario-btn[data-hqf]').forEach((b) => {
      b.addEventListener('click', () => {
        grpFilter = b.dataset.hqf;
        mount.querySelectorAll('.scenario-btn[data-hqf]').forEach((x) => x.classList.toggle('active', x === b));
        renderQuiz();
      });
    });

    function renderQuiz() {
      const answeredKeys = Object.keys(answers);
      const correctCount = answeredKeys.filter((k) => answers[k] === QUESTIONS[k].ans).length;
      scoreEl.textContent = `Puan: ${correctCount} / ${QUESTIONS.length} (Cevaplanan: ${answeredKeys.length})`;

      const rows = QUESTIONS.map((item, qi) => ({ item, qi })).filter(({ item, qi }) => {
        if (grpFilter !== 'all' && item.grp !== grpFilter) return false;
        if (!showWrongOnly) return true;
        return answers[qi] !== undefined && answers[qi] !== item.ans;
      });

      if (!rows.length) {
        listEl.innerHTML = '<div class="callout success">Bu filtrede yanlış cevapladığın soru yok! Harika gidiyorsun.</div>';
        return;
      }

      listEl.innerHTML = rows.map(({ item, qi }) => {
        const chosen = answers[qi];
        const isAns = chosen !== undefined;
        return `
          <div class="quiz-q">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
              <span class="badge">${item.tag}</span>
              ${isAns ? `<span style="font-size:12px;font-weight:800;color:${chosen === item.ans ? 'var(--accent-green)' : 'var(--accent-red)'}">${chosen === item.ans ? '✓ Doğru' : '✗ Yanlış'}</span>` : ''}
            </div>
            <div style="font-weight:750;margin-bottom:8px">${item.q}</div>
            ${item.opts.map((opt, oi) => {
              let cls = 'quiz-opt';
              if (isAns) {
                if (oi === item.ans) cls += ' correct';
                else if (oi === chosen) cls += ' wrong';
              }
              return `<div class="${cls}" data-qi="${qi}" data-oi="${oi}"><strong>${String.fromCharCode(65 + oi)})</strong> <span>${opt}</span></div>`;
            }).join('')}
            ${isAns ? `
              <div class="quiz-feedback" style="background:${chosen === item.ans ? 'var(--accent-green-bg)' : 'var(--accent-red-bg)'};border-left:4px solid ${chosen === item.ans ? 'var(--accent-green)' : 'var(--accent-red)'}">
                <strong>${chosen === item.ans ? '✓ Doğru!' : '✗ Dikkat (Tuzak!):'}</strong> ${item.exp}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      listEl.querySelectorAll('.quiz-opt').forEach((optEl) => {
        optEl.addEventListener('click', () => {
          const qi = parseInt(optEl.dataset.qi, 10);
          const oi = parseInt(optEl.dataset.oi, 10);
          if (answers[qi] !== undefined) return;
          answers[qi] = oi;
          renderQuiz();
        });
      });
    }

    updateTimerUI();
    renderQuiz();
  }

  /* ---------- 12. SAFE BOOTSTRAP ---------- */
  function safeInit(name, fn) {
    try {
      fn();
    } catch (e) {
      console.error(`[HOMA3-UK] ${name} init error:`, e);
    }
  }

  function applyHashRoute() {
    const raw = (window.location.hash || '').replace(/^#/, '');
    if (!raw) return;
    const parts = raw.split('/');
    const secId = decodeURIComponent(parts[0] || '');
    const anchorId = parts[1] ? decodeURIComponent(parts[1]) : '';
    const sec = document.getElementById(secId);
    if (sec && sec.classList.contains('section-view')) {
      window.goHukSec(secId, anchorId || undefined);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    safeInit('mountSections', mountSections);
    safeInit('initChrome', initChrome);
    safeInit('initSteppers', initSteppers);
    safeInit('initHints', initHints);
    safeInit('initMiniQuizzes', initMiniQuizzes);
    safeInit('initDeTooltips', initDeTooltips);
    safeInit('initLabHukCurves', initLabHukCurves);
    safeInit('initLabHukTopology', initLabHukTopology);
    safeInit('initLabHukParamGauss', initLabHukParamGauss);
    safeInit('initLabHukFourierGibbs', initLabHukFourierGibbs);
    safeInit('initLabHukStochastik', initLabHukStochastik);
    safeInit('initHukQuiz', initHukQuiz);
    safeInit('applyHashRoute', applyHashRoute);
    window.addEventListener('hashchange', applyHashRoute);
  });
})();
