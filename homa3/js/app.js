(function () {
  'use strict';

  /* ---------- 1. SAFE STORAGE & MATH HELPERS ---------- */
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
  function fact(n) {
    if (n < 0) return 0;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }
  function fallFact(n, k) {
    if (k < 0 || k > n) return 0;
    let r = 1;
    for (let i = 0; i < k; i++) r *= (n - i);
    return r;
  }
  function binom(n, k) {
    if (k < 0 || k > n) return 0;
    const kk = Math.min(k, n - k);
    let r = 1;
    for (let i = 1; i <= kk; i++) {
      r = (r * (n - kk + i)) / i;
    }
    return Math.round(r);
  }
  function logFact(n) {
    let s = 0;
    for (let i = 2; i <= n; i++) s += Math.log(i);
    return s;
  }
  function poissonPmf(k, lam) {
    if (k < 0) return 0;
    if (lam <= 0) return k === 0 ? 1 : 0;
    return Math.exp(k * Math.log(lam) - lam - logFact(k));
  }
  function binomPmf(k, n, p) {
    if (k < 0 || k > n) return 0;
    if (p <= 0) return k === 0 ? 1 : 0;
    if (p >= 1) return k === n ? 1 : 0;
    const lp = logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log(1 - p);
    return Math.exp(lp);
  }
  function erfApprox(x) {
    const sign = x >= 0 ? 1 : -1;
    const ax = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * ax);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
    return sign * y;
  }
  function normCdf(z) {
    return 0.5 * (1 + erfApprox(z / Math.SQRT2));
  }
  function normPdf(x, mu, sig) {
    const z = (x - mu) / sig;
    return Math.exp(-0.5 * z * z) / (sig * Math.sqrt(2 * Math.PI));
  }
  function gcd(a, b) {
    let x = Math.abs(Math.round(a));
    let y = Math.abs(Math.round(b));
    while (y) {
      const t = x % y;
      x = y;
      y = t;
    }
    return x || 1;
  }
  function fmtFrac(num, den) {
    if (den === 0) return '∞';
    const sgn = (num * den < 0) ? '−' : '';
    const an = Math.abs(Math.round(num));
    const ad = Math.abs(Math.round(den));
    if (an === 0) return '0';
    const g = gcd(an, ad);
    const rn = an / g;
    const rd = ad / g;
    return rd === 1 ? `${sgn}${rn}` : `${sgn}${rn}/${rd}`;
  }

  /* ---------- 2. SECTION MOUNTING & CHROME ---------- */
  const STORAGE_DONE = 'rwth_hm3_done_v1';
  const STORAGE_THEME = 'rwth_hub_theme_v1';
  const STORAGE_SIDEBAR = 'rwth_sidebar_collapsed_v1';
  const _savedDone = safeJsonParse(safeGet(STORAGE_DONE, '[]'), []);
  let doneSet = new Set(Array.isArray(_savedDone) ? _savedDone : []);
  function normTr(s) {
    if (window.RWTHHub && typeof window.RWTHHub.normTr === 'function') return window.RWTHHub.normTr(s);
    return String(s || '').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }

  function mountSections() {
    if (!window.SECTIONS) return;
    Object.keys(window.SECTIONS).forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      let html = window.SECTIONS[id];
      if (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function') {
        html = window.RWTHMath.convertHtml(html);
      }
      el.innerHTML = html;
    });
  }

  function updateProgressUI() {
    const navItems = document.querySelectorAll('.nav-item[data-sec]');
    const total = navItems.length || 19;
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
    if (pt) pt.textContent = `${count} / ${total} Modül`;
    if (pb) pb.style.width = `${Math.round((count / Math.max(total, 1)) * 100)}%`;
  }

  let hidePopoverFn = null;

  window.goSec = function (id, anchorId) {
    const sec = document.getElementById(id);
    if (!sec) return;
    document.querySelectorAll('.section-view').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item[data-sec]').forEach((n) => n.classList.remove('active'));
    sec.classList.add('active');
    const nav = document.querySelector(`.nav-item[data-sec="${id}"]`);
    if (nav) nav.classList.add('active');
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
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
        }
      }, 40);
    } else {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }
  };

  function initChrome() {
    document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
      btn.addEventListener('click', () => window.goSec(btn.dataset.sec));
    });

    document.body.addEventListener('click', (e) => {
      const t = e.target.closest('.done-toggle[data-done]');
      if (!t) return;
      const id = t.dataset.done;
      if (doneSet.has(id)) doneSet.delete(id);
      else doneSet.add(id);
      safeSet(STORAGE_DONE, JSON.stringify([...doneSet]));
      updateProgressUI();
    });

    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.getElementById('sidebar');
    const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
    const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');

    const syncSidebarUI = () => {
      const collapsed = document.documentElement.classList.contains('sidebar-collapsed');
      if (sidebarToggleBtn) {
        sidebarToggleBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
        sidebarToggleBtn.setAttribute('title', collapsed ? 'Sol Paneli Göster' : 'Sol Paneli Gizle');
      }
    };
    const setSidebarCollapsed = (next) => {
      document.documentElement.classList.toggle('sidebar-collapsed', next);
      safeSet(STORAGE_SIDEBAR, next ? '1' : '0');
      syncSidebarUI();
    };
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
    const syncThemeBtn = () => {
      if (!themeBtn) return;
      const dark = document.documentElement.classList.contains('dark');
      themeBtn.innerHTML = dark ? `${ICON_SUN}<span>Gündüz</span>` : `${ICON_MOON}<span>Gece</span>`;
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
    };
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

    const search = document.getElementById('navSearch');
    if (search) {
      search.addEventListener('input', () => {
        const q = normTr(search.value.trim());
        document.querySelectorAll('.nav-group').forEach((grp) => {
          let visibleInGroup = 0;
          grp.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
            const secEl = document.getElementById(btn.dataset.sec);
            const hay = normTr(btn.textContent + ' ' + (secEl ? secEl.textContent : ''));
            const show = !q || hay.includes(q);
            btn.style.display = show ? '' : 'none';
            if (show) visibleInGroup++;
          });
          grp.style.display = visibleInGroup > 0 ? '' : 'none';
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

  /* ---------- 3. UNIFIED LAYERED STEPPERS (AUTO-INJECT + EXISTING CONTROLS) ---------- */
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
        if (ctrEl) ctrEl.textContent = `Açılan Adım: ${shown} / ${items.length}`;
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
          allBtn.textContent = allOpen ? 'İlk Adıma Dön ↺' : 'Hepsini Aç';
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

  /* ---------- 4. PROGRESSIVE HINTS (.practice-card) ---------- */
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

  /* ---------- 5. INLINE MINI-QUIZZES (.mini-quiz) ---------- */
  function initMiniQuizzes() {
    document.body.addEventListener('click', (e) => {
      const opt = e.target.closest('.mq-opt[data-idx]');
      if (!opt) return;
      const mq = opt.closest('.mini-quiz');
      if (!mq || mq.dataset.locked === '1') return;

      const ansIdx = Number(mq.dataset.ans);
      const pickedIdx = Number(opt.dataset.idx);
      const isRight = pickedIdx === ansIdx;
      mq.dataset.locked = '1';

      mq.querySelectorAll('.mq-opt[data-idx]').forEach((el) => {
        const idx = Number(el.dataset.idx);
        el.classList.remove('correct', 'wrong');
        if (idx === ansIdx) el.classList.add('correct');
        else if (idx === pickedIdx) el.classList.add('wrong');
      });

      const fb = mq.querySelector('.mq-fb');
      if (fb) {
        const msg = isRight
          ? (fb.dataset.fbCorrect || 'Doğru seçim!')
          : (fb.dataset.fbWrong || 'Tekrar kontrol et: doğru seçenek yeşil ile işaretlendi.');
        const hasIcon = /^[✓✗✓✗]/.test(msg.trim());
        fb.innerHTML = hasIcon ? msg : `${isRight ? '✓ ' : '✗ '}${msg}`;
        fb.classList.remove('correct', 'wrong');
        fb.classList.add(isRight ? 'correct' : 'wrong', 'show');
        fb.style.display = 'block';
      }
    });
  }

  /* ---------- 6. GERMAN TERM POPOVER TOOLTIPS (.de-term) ---------- */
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

  /* ---------- 7. DETECTOR: 29 HÖMA 3 QUESTION PATTERNS (#detector-mount) ---------- */
  function initDetector() {
    const mount = document.getElementById('detector-mount');
    if (!mount) return;

    const CATS = {
      all: 'Tümü (29)',
      k1: 'Kap 1: Vektoranalysis',
      k2: 'Kap 2: Kurvenintegrale',
      k3: 'Kap 3: Param & Mehrfach',
      k4: 'Kap 4: 2D Integralsätze',
      k7: 'Kap 7: Folgen & Reihen',
      k8: 'Kap 8: Fourierreihen',
      k9: 'Kap 9: Stochastik',
    };

    const ITEMS = [
      // Kap 1 (4)
      {
        cat: 'k1',
        badge: 'Kap 1.1 • Def 1.1 & Satz 1.2',
        title: '1. Jacobimatrix Df, Gradient ∇f ve Çok Değişkenli Zincir Kuralı',
        cue: 'f: ℝⁿ → ℝᵐ için Df(x) veya bileşke h(γ(t)) türevi isteniyor.',
        recipe: 'Satır i = ∂fᵢ/∂xⱼ ile m×n Jacobimatrix Df yaz. Skaler f için ∇f = (Df)ᵀ sütun vektörüdür. Bileşkede D(f∘g)(x) = Df(g(x))·Dg(x); eğri boyunca d/dt h(γ(t)) = ∇h(γ(t))·γ̇(t).',
        trap: 'Df satır vektörü (1×n), ∇f ise sütun vektörüdür (n×1)! Matris çarpımında Df(g(x))·Dg(x) sırası asla ters çevrilmez.',
        check: 'Boyut kontrolü: (m×k)·(k×n) = (m×n) tutuyor mu? Radial r = |x| için ∇r = x/r = ê_r çıkıyor mu kontrol et.',
        sec: 'sec-hm3-k1-grad',
      },
      {
        cat: 'k1',
        badge: 'Kap 1.2 • Def 1.9 & Satz 1.10',
        title: '2. Radialsymmetrisches Feld → Skalarpotential φ(r) Bulma',
        cue: 'F(x) = f(r)·ê_r (r = |x|, x ∈ ℝⁿ∖{0}) biçiminde yalnızca yarıçapa bağlı vektör alanı verilmiş.',
        recipe: 'Satz 1.10 (radyal simetrik alan potansiyeli: F(x) = f(r)êᵣ ⇒ φ(x) = ∫f(r) dr + C) doğrudan uygulanır: tek değişkenli φ(x) = ϕ(r) = ∫ f(r) dr + c seç. Fizik işareti (E = −∇u, Coulomb) soruluyorsa eksi işaretini unutma!',
        trap: 'Her Zentralfeld (F(x) = g(x)·x) radialsymmetrisch DEĞİLDİR! g(x) yalnızca r = |x| fonksiyonu değilse Satz 1.10 (radyal simetrik alan potansiyeli: F(x) = f(r)êᵣ ⇒ φ(x) = ∫f(r) dr + C) uygulanamaz.',
        check: 'Bulduğun ϕ(r) için zincir kuralıyla ∇ϕ(r) = ϕ′(r)·ê_r alıp verilen F(x) ile birebir kıyasla.',
        sec: 'sec-hm3-k1-grad',
      },
      {
        cat: 'k1',
        badge: 'Kap 1.3 • Def 1.11–1.12 & Bsp 1.13–1.14',
        title: '3. Divergenz (div F), Laplace (Δφ) ve Radyal Divergenz Formülü',
        cue: 'div(f(r)ê_r), Δφ = div(∇φ) veya Coulomb potansiyelinin harmonikliği (Δu = 0) soruluyor.',
        recipe: 'div F = ∑ ∂Fᵢ/∂xᵢ. Radyal alanda kısa yol (Bsp 1.13): div(f(r)ê_r) = f′(r) + ((n−1)/r)·f(r). Çarpım kuralı: div(φF) = ∇φ·F + φ·div F.',
        trap: 'Bsp 1.13 formülündeki boyut çarpanı (n−1)/r\'dir! 3D Coulomb (n=3, f(r)=r⁻²) için −2r⁻³ + (2/r)r⁻² = 0 harmonik çıkar; 2D\'de (n=2) 1/r² değil 1/r harmoniktir!',
        check: 'Özel durum testi: f(r) = r koy (yani F(x) = x). Formül 1 + (n−1)·1 = n veriyor mu? Evet, div(x) = n!',
        sec: 'sec-hm3-k1-divrot',
      },
      {
        cat: 'k1',
        badge: 'Kap 1.4–1.5 • Def 1.15–1.24',
        title: '4. Rotation (3D/2D), Ürün Özdeşlikleri ve Vektorpotential / Eichfreiheit',
        cue: 'rot E, F⊥ = (−F₂, F₁), rot(∇φ)=0, div(rot E)=0 veya B = rot A vektör potansiyeli isteniyor.',
        recipe: '3D\'de rot E = ∇×E (Levi-Civita εᵢⱼₖ); 2D\'de skaler rot F = ∂F₂/∂x₁ − ∂F₁/∂x₂ ve div F = rot F⊥. Vektorpotential B = rot A için önce div B = 0 şartını denetle; ayar serbestliği A′ = A − ∇φ.',
        trap: '2D dönme işaretleri karıştırılır: F⊥ = (−F₂, F₁) iken div(F⊥) = −rot F\'dir (eksi!). Ayrıca rot(rot E) = ∇(div E) − ΔE formülünde işaretleri çevirme.',
        check: 'Bulduğun A için doğrudan rot A hesaplayıp B\'ye eşitliğini ve her zaman div(rot A) = 0 olduğunu doğrula.',
        sec: 'sec-hm3-k1-divrot',
      },

      // Kap 2 (4)
      {
        cat: 'k2',
        badge: 'Kap 2.1–2.2 • Def 2.2 & Lemma 2.7',
        title: '5. Doğrudan Parametrizasyonla Kurvenintegral ve Standart Kestirim',
        cue: 'Konservatif olmayan bir F alanı ve açık/kapalı bir γ(t) eğrisi boyunca ∫_γ F·dx veya üst sınır |∫_γ F·dx| soruluyor.',
        recipe: 'Eğriyi γ: [a,b] → ℝⁿ olarak yaz, türev γ̇(t) al, F(γ(t))·γ̇(t) skaler çarpımını [a,b]\'de integre et. Kestirim için |∫_Γ F·dx| ≤ sup<sub>x∈Γ</sub>|F(x)| · L(Γ), burada L(Γ) = ∫_a^b |γ̇(t)| dt.',
        trap: 'Eğrinin yönü ters çevrilirse (γ⁻¹) integral işaret değiştirir (−∫_γ F·dx)! Uzunluk L(Γ) ve ∫ f ds ise yön değişiminden etkilenmez.',
        check: 'Eğrinin başlangıç/bitiş noktalarını γ(a), γ(b) yerine koyarak kontrol et; ∫_γ F·dx sonucunun |∫| ≤ M·L(Γ) sınırını aşmadığını sına.',
        sec: 'sec-hm3-k2-kurve',
      },
      {
        cat: 'k2',
        badge: 'Kap 2.3 • Satz 2.11 (1. Hauptsatz)',
        title: '6. 1. Hauptsatz: Konservatif Alanda Yol Bağımsızlığı ve h(x₁) − h(x₀)',
        cue: 'Karmaşık bir eğri γ boyunca ∫_γ F·dx soruluyor ama F = ∇h olabilecek düzgün yapıda.',
        recipe: 'Eğriyi parametrelendirmeye başlamadan önce rot F = 0 ve bölge topolojisini kontrol et! F = ∇h bulursan yolun şekli tamamen önemsizdir: ∫_γ F·dx = h(γ(b)) − h(γ(a)); kapalıysa sonuç 0!',
        trap: 'h(bitiş) − h(başlangıç) sırasını ters alma! Ayrıca h(x) tanım kümesinin eğrinin tamamını kapsadığından emin ol.',
        check: 'Verilen karmaşık eğri yerine başlangıçtan bitişe düz doğru parçası boyunca basit kontrol integrali veya ∇h = F türev testi yap.',
        sec: 'sec-hm3-k2-kurve',
      },
      {
        cat: 'k2',
        badge: 'Kap 2.4 • Lemma 2.13, 2.18 & Bsp 2.19',
        title: '7. Eksen Boyunca İntegrasyon veya Poincaré Formülü ile Potansiyel Bulma',
        cue: 'rot F = 0 olan 2D/3D bir vektör alanının φ skalarpotansiyeli (veya A vektörpotansiyeli) isteniyor.',
        recipe: 'Yöntem A (Lemma 2.18 — en pratik): ∂φ/∂x = F₁\'den x\'e göre integre et + c₁(y,z); y\'ye türev alıp F₂ ile eşitle → c₁′(y,z); z\'ye türev alıp F₃ ile eşitle → sabit C. Yöntem B (Sterngebiet): φ(x) = ∫₀¹ F(tx)·x dt.',
        trap: 'İntegrasyon sabiti tek sayı değil, kalan değişkenlerin fonksiyonu c₁(y,z)\'dir! Eğer ∂c₁/∂y içinde x terimi kalıyorsa rot F ≠ 0\'dır (potansiyel yoktur!).',
        check: 'Bulduğun φ(x,y,z) fonksiyonunun TÜM kısmi türevlerini (φ_x, φ_y, φ_z) alıp F = (F₁, F₂, F₃) ile tek tek karşılaştır!',
        sec: 'sec-hm3-k2-poincare',
      },
      {
        cat: 'k2',
        badge: 'Kap 2.3–2.5 • Bsp 2.12, Def 2.14 & Satz 2.25',
        title: '8. Topoloji Tuzağı: ℝ²∖{0} vs ℝ³∖{0}, Sterngebiet ve Homotopie',
        cue: 'rot F = 0 olmasına rağmen bölgenin delikli (ℝ²∖{0}, halka) veya kesikli (geschlitzte Ebene) olduğu bir konservatiflik sorusu.',
        recipe: 'Satz 2.15 (Sterngebiet) ve Satz 2.25 (einfach zusammenhängend): ℝ²∖{0} basit bağlantılı DEĞİLDİR — Bsp 2.12 alanı F = (−y,x)/(x²+y²) için rot F = 0 ama ∮<sub>K_R</sub> F·dx = 2π ≠ 0! Oysa ℝ³∖{0} ve geschlitzte Ebene ℝ²∖(−∞,0]×{0} basit bağlantılıdır.',
        trap: 'rot F = 0 yalnızca GEREKLİ şarttır; tek başına konservatifliği garanti etmez! Bölgenin basit bağlantılı veya yıldız bölge olup olmadığını mutlaka yaz.',
        check: 'Deliğin etrafından birim çember γ(t) = (cos t, sin t) boyunca ∮ F·dx hesapla: 0 değilse konservatif olamaz; Homotopie (Satz 2.22 — homotopi değişmezliği: Rot F = 0 iken homotopik eğrilerde ∫_{γ₀} F·dx = ∫_{γ₁} F·dx) gereği her R>0 için aynı değer çıkar.',
        sec: 'sec-hm3-k2-poincare',
      },

      // Kap 3 (4)
      {
        cat: 'k3',
        badge: 'Kap 3.1 • Satz 3.1 & Satz 3.3',
        title: '9. Parametreli İntegralde Türev ve Değişken Sınırlı Leibniz Kuralı',
        cue: 'F(y) = ∫<sub>α(y)</sub><sup>β(y)</sup> f(x, y) dx fonksiyonunun F′(y) türevi veya sürekliliği isteniyor.',
        recipe: 'Sınırlar sabitse (Satz 3.1 — sonlu aralıkta parametre integrali: F(x) = ∫_a^b f(x,t) dt sürekli ve ∂F/∂xₖ = ∫_a^b ∂f/∂xₖ dt): F′(y) = ∫_a^b ∂f/∂y (x,y) dx. Sınırlar y\'ye bağlıysa (Leibniz, Satz 3.3 — Leibniz kuralı: d/dy ∫_{α(y)}^{β(y)} f(x,y) dx = ∫ ∂_y f dx + f(β(y),y)β′(y) − f(α(y),y)α′(y)): F′(y) = ∫<sub>α(y)</sub><sup>β(y)</sup> ∂f/∂y dx + f(β(y),y)·β′(y) − f(α(y),y)·α′(y).',
        trap: 'Alt sınır terimindeki EKSİ işaretini (−f(α(y),y)·α′(y)) ve β′(y), α′(y) iç türev çarpanlarını unutmak en sık yapılan hatadır!',
        check: 'Basit bir f(x,y) = 1 veya f(x,y) = x test fonksiyonu koy: F(y) = β(y)−α(y) ⇒ F′(y) = β′(y)−α′(y) formülle uyuşuyor mu?',
        sec: 'sec-hm3-k3-param',
      },
      {
        cat: 'k3',
        badge: 'Kap 3.2 • Bsp 3.4, Satz 3.5 & Bsp 3.6–3.8',
        title: '10. Uneigentliches Parameterintegral ve Majorantenkriterium (Γ, Laplace, FT)',
        cue: '∫₀^∞ veya ∫<sub>−∞</sub>^∞ biçiminde sonsuz sınırlı parametreli integralin sürekliliği/türevi (Γ(x), ℒf(x), f̂(ξ)) isteniyor.',
        recipe: 'Satz 3.5: Her x₀ için bir V komşuluğunda |f(x,t)| ≤ g(t) (türev için |∂f/∂x| ≤ h(t)) olacak biçimde x\'ten BAĞIMSIZ ve ∫ g(t) dt < ∞ integrallenebilir majorant bul (Laplace Bsp 3.8\'de V=(x₀/2, ∞) üzerinde g(t) = c·e^(−x₀t/4)).',
        trap: 'Majorant g(t) parametre x\'e BAĞLI OLAMAZ! Majorant olmadan integral altına limit/türev sokulmaz (Bsp 3.4: ∫₀^∞ sin(tx)/t dt sıfırda süreksizdir!).',
        check: 'Seçtiğin g(t) gerçekten x\'ten bağımsız mı ve hem t → 0⁺ hem t → ∞ uçlarında integrallenebilir mi (t^p, e^(−ct) testleri)?',
        sec: 'sec-hm3-k3-param',
      },
      {
        cat: 'k3',
        badge: 'Kap 3.3 • Satz 3.9 & Bsp 3.10',
        title: '11. Fubini Teoremi ile İntegrasyon Sırası Değiştirme',
        cue: 'Verilen sırayla ilkel fonksiyonu bulunamayan (ör. cos(xy), e^(−y²), sin(x)/x) çift katlı integral soruluyor.',
        recipe: 'Bölgeyi D düzleminde çiz! İç sınırları dış değişken cinsinden yeniden çöz (Typ II dy dx ↔ Typ I dx dy). Sürekli fonksiyon + kompakt/normal bölge ⇒ Fubini sırayı değiştirmeye izin verir (Bsp 3.10: x·cos(xy) önce dy ile hemen sin(xy) olur!).',
        trap: 'Değişken sınırlı bölgede sadece ∫_a^b ∫<sub>c(x)</sub><sup>d(x)</sup> işaretlerinin yerini değiştirmek YASAKTIR — yeni sınırları mutlaka çizimden yeniden çıkar!',
        check: 'Eski ve yeni sınırlarla f ≡ 1 koyup bölgenin |D| alanını her iki sırayla hesapla: alanlar aynı çıkmıyorsa sınırlar yanlıştır!',
        sec: 'sec-hm3-k3-mehrfach',
      },
      {
        cat: 'k3',
        badge: 'Kap 3.4–3.5 • Def 3.17–3.22 & Bsp 3.16',
        title: '12. 2D/3D Normalbereich Kurma, Cavalieri ve Bsp 3.22 (22/45)',
        cue: 'Eğrilerle/yüzeylerle sınırlı D⊂ℝ² veya K⊂ℝ³ bölgesi üzerinde ∬ f dA, ∭ f dV veya hacim vol(K) isteniyor.',
        recipe: 'Önce kesişim noktalarını bul ve bölgeyi çiz. Kesitler tek aralık değilse bölgeyi regulärer Bereich olarak parçalara ayır. 3D\'de z kesit alanı A(z) biliniyorsa Cavalieri: vol(K) = ∫ A(z) dz; aksi halde 3D Normalbereich kur (Bsp 3.22: 0≤z≤1, 0≤x≤√(1−z²), 0≤y≤√(1−z²)).',
        trap: 'Çember/parabol gibi eğrilerde √(...) köklerinin ± işaretlerine dikkat et (Skript Bsp 3.21 alt sınır −√, üst sınır +√ olmalı!).',
        check: 'İntegrand f ≥ 0 ise sonuç mutlaka ≥ 0 olmalı ve (min f)·|D| ≤ ∫_D f ≤ (max f)·|D| kaba kutu sınırına uymalıdır.',
        sec: 'sec-hm3-k3-mehrfach',
      },

      // Kap 4 (3)
      {
        cat: 'k4',
        badge: 'Kap 4.1 • Satz 4.3 & Bem 4.4',
        title: '13. 2D Stokes / Greensche Formel (Kapalı Çizgi İntegrali ↔ Alan İntegrali)',
        cue: 'Pozitif yönlü kapalı ∂D sınırı boyunca zor bir ∮<sub>∂D</sub> (P dx + Q dy) veya ∫_D rot F dA isteniyor.',
        recipe: 'Satz 4.3 (düzlemde Stokes teoremi: ∬_D rot F dx dy = ∮_{∂D} F·dx) / Bem 4.4: ∮<sub>∂D</sub> (P dx + Q dy) = ∬_D (∂Q/∂x − ∂P/∂y) dx dy. Çizgi integrali karışıksa (ör. polinomlar, parabol+doğru sınırı) alan integraline çevir; rot F sabitse sonuç (rot F)·|D| olarak anında çıkar!',
        trap: '∂Q/∂x − ∂P/∂y sırası ve eğri yönü (CCW = +, CW = −) ters alınırsa sonuç tam ters işaretli çıkar! Ayrıca F, D\'nin İÇİNDE her noktada C¹ olmalı (delik/tekillik varsa uygulanmaz!).',
        check: 'Basit deneme: P = −y, Q = x koy ⇒ ∂Q/∂x − ∂P/∂y = 1 − (−1) = 2 > 0 ⇒ CCW çemberde ∮ = +2πR² > 0 (işaret tutuyor!).',
        sec: 'sec-hm3-k4-stokes',
      },
      {
        cat: 'k4',
        badge: 'Kap 4.1 • Def 4.5, Bem 4.6 & Satz 4.7',
        title: '14. 2D Gauß Integralsatz (Dışa Akı ↔ Divergenz)',
        cue: 'Sınırdan dışa doğru akı ∮<sub>∂D</sub> F·ν ds (äußere Einheitsnormale ν) soruluyor.',
        recipe: 'Satz 4.7: ∮<sub>∂D</sub> F·ν ds = ∬_D div F dx dy = ∬_D (∂F₁/∂x + ∂F₂/∂y) dx dy. Eğer F·ν doğrudan verilmişse τ = ν⊥ ve ν = −τ⊥ dönüşümüyle Stokes\'a da eşdeğerdir.',
        trap: 'Akı integralinde rot F değil div F kullanılır! ν mutlaka DIŞA dönük birim normal vektördür; içe dönük normal verildiyse önüne eksi gelir.',
        check: 'F = (x, y) radyal dışa akış için div F = 2 > 0 ⇒ dışa akı = +2|D| > 0 (fiziksel olarak kaynak dışa akı üretir!).',
        sec: 'sec-hm3-k4-stokes',
      },
      {
        cat: 'k4',
        badge: 'Kap 4.1–4.2 • Bsp 4.2, Bsp 4.8 & Satz 4.10',
        title: '15. Planimeter Alan Formülü ve Ringgebiet / Delikli Bölge Yönelimi',
        cue: 'Parametrik kapalı bir eğrinin (Elips, Astroit, Kardioid) |D| alanı veya halkalı bölgede (Ringgebiet) sınır yönü isteniyor.',
        recipe: 'Planimeter (Bsp 4.8): |D| = ½ ∮<sub>∂D</sub> (x dy − y dx) = ½ ∫_a^b det(γ(t) | γ̇(t)) dt (Elips: |E| = πab). Ringgebiet (Bsp 4.2): yürürken iç bölge D daima SOLDA kalacak → dış çember CCW (+), iç delik çemberi CW (−)!',
        trap: 'Planimeter formülündeki ½ çarpanını unutma (yoksa 2|D| çıkar)! Ringgebiet\'te iç sınırı CCW alırsan delik alanını çıkarmak yerine toplarsın.',
        check: 'Elipste a = b = R koy: |E| = πR² birim daire alanını veriyor mu? Halka için R₁ = 0 koy: tek daireye indirgeniyor mu?',
        sec: 'sec-hm3-k4-stokes',
      },

      // Kap 7 (4)
      {
        cat: 'k7',
        badge: 'Kap 7.1 • Def 7.1, Bsp 7.2 & Satz 7.4',
        title: '16. Punktweise vs Gleichmäßige Konvergenz (Supremumsnorm Testi)',
        cue: 'Bir f_n(x) fonksiyon dizisinin I aralığında noktasal ve düzgün yakınsaklığı sorgulanıyor.',
        recipe: '1) Her x için f(x) = lim<sub>n→∞</sub> f_n(x) noktasal limitini bul. 2) Sürekli f_n dizisinin limiti f süreksizse (ör. xⁿ on [0,1]) Satz 7.4 (limit fonksiyonunun sürekliliği: sürekli fₙ → f düzgün yakınsarsa f de süreklidir) gereği DÜZGÜN DEĞİLDİR! 3) Aksi halde a_n = sup<sub>x∈I</sub> |f_n(x) − f(x)| hesabını türev (ekstremum) ile yap: a_n → 0 ⇔ düzgün yakınsak.',
        trap: 'Bir x₀ noktasında f_n(x₀) → f(x₀) olması düzgünlük vermez; kritik nokta x_n (ör. 1/√n) n ile hareket ediyor olabilir!',
        check: 'Şüpheli hareketli nokta testi: f_n\'nin tepe noktası x_n = 1/n veya 1/√n koyup f_n(x_n) → 0 mı yoksa ≠ 0 mı bak!',
        sec: 'sec-hm3-k7-konv',
      },
      {
        cat: 'k7',
        badge: 'Kap 7.2 • Satz 7.6 & Satz 7.8',
        title: '17. Limit–İntegral ve Limit–Türev Yer Değiştirme Şartları',
        cue: 'lim ∫_a^b f_n(x) dx = ∫_a^b f(x) dx veya (lim f_n)′ = lim f_n′ eşitliğinin geçerliliği soruluyor.',
        recipe: 'İntegral (Satz 7.6 — limit–integral takası: [a,b]\'de fₙ → f düzgün yakınsaksa lim ∫_a^b fₙ dx = ∫_a^b f dx): f_n → f [a,b]\'de DÜZGÜN yakınsaksa limit ile integral yer değiştirir. Türev (Satz 7.8 — limit–türev takası: fₙ → f noktasal ve fₙ′ → g düzgün yakınsarsa f∈C¹ ve f′ = g): f_n → f düzgün yetmez! TÜREV dizisi f_n′ → g düzgün yakınsamalı ve en az bir x₀\'da f_n(x₀) yakınsamalıdır!',
        trap: 'f_n(x) = sin(nx)/n → 0 düzgün yakınsar ama f_n′(x) = cos(nx) yakınsamaz bile! Düzgün yakınsaklık türev yer değişimini GARANTİ ETMEZ.',
        check: 'Önce f_n′(x) dizisini açıkça yaz ve ‖f_n′ − g‖_sup → 0 olup olmadığını kontrol et; integralde ise aralık [a,b] sonlu mu bak.',
        sec: 'sec-hm3-k7-konv',
      },
      {
        cat: 'k7',
        badge: 'Kap 7.3 • Satz 7.9 (Weierstraß M-Test)',
        title: '18. Fonksiyon Serilerinde Weierstraß Majorantenkriterium (M-Test)',
        cue: '∑ₖ₌₁^∞ f_k(x) serisinin I aralığında düzgün yakınsaklığını kanıtlamak isteniyor.',
        recipe: 'Satz 7.9: Her x ∈ I için |f_k(x)| ≤ M_k olacak şekilde x\'ten BAĞIMSIZ sayısal M_k üst sınırları bul ve ∑ M_k < ∞ olduğunu göster (p-serisi ∑1/k^p (p>1) veya geometrik seri ∑q^k (|q|<1)).',
        trap: 'Sadece lim<sub>k→∞</sub> M_k = 0 yetmez (ör. ∑ 1/k ıraksar)! Mutlaka ∑ M_k yakınsak olmalıdır. M-Testi yalnızca yeterli şarttır.',
        check: '|sin(kx)| ≤ 1, |cos(kx)| ≤ 1, e^(−kx) ≤ e^(−k·a) (x≥a>0) gibi en sıkı x-bağımsız sınırı koyup ∑ M_k\'nın yakınsaklığını denetle.',
        sec: 'sec-hm3-k7-reihen',
      },
      {
        cat: 'k7',
        badge: 'Kap 7.3–7.4 • Satz 7.10–7.11 (Cauchy–Hadamard & Banach)',
        title: '19. Potenzreihe Yakınsama Yarıçapı R ve C⁰/Cᵏ Banach Uzayı',
        cue: '∑ a_k (z − z₀)^k kuvvet serisinin R yarıçapı, terim terim türevi veya ‖·‖_sup tamlığı soruluyor.',
        recipe: 'Cauchy–Hadamard: R = 1 / lim sup |a_k|^(1/k) (veya limit varsa R = lim |a_k / aₖ₊₁|). Her |z − z₀| ≤ r < R kompakt diskinde seri düzgün yakınsaktır ve içeride C^∞ (terim terim türev/integral serbest).',
        trap: 'Sınır çemberinde |z − z₀| = R kuvvet serisi yakınsak da ıraksak da olabilir — uç noktalar x₀ ± R AYRI incelenmelidir! Ayrıca L²-normu sürekli olmayan fonksiyonlarda tam değildir ve sıfır-integral tuzağı (Halbnorm) vardır.',
        check: 'Eğer seri ∑ a_k (x−x₀)<sup>2k</sup> gibi çift kuvvetliyse w = (x−x₀)² koyarak R_w bulup sonra R_x = √R_w almayı unutma!',
        sec: 'sec-hm3-k7-reihen',
      },

      // Kap 8 (3)
      {
        cat: 'k8',
        badge: 'Kap 8.1 • Def 8.2, Lemma 8.4 & Lemma 8.6',
        title: '20. Fourier Katsayıları (c_k ↔ a_k, b_k) ve Simetri/Türev Kuralları',
        cue: '2π-periyodik f fonksiyonunun c_k veya a_k, b_k Fourier katsayıları, ötelemesi veya türevinin katsayıları isteniyor.',
        recipe: 'c_k = (1/2π)∫_0<sup>2π</sup> f(x)e^(−ikx) dx. Reel form: T_N f = a₀/2 + ∑(a_k cos kx + b_k sin kx); dönüşüm c_k = ½(a_k − ib_k), c₀ = a₀/2. Lemma 8.6: Çift → b_k=0; Tek → a_k=0; f(x+τ) → e^(iτk)c_k; f′ → ik·c_k.',
        trap: 'Sabit terim a₀ değil a₀/2\'dir! Ayrıca c_k = ½(a_k − ib_k) denkleminde b_k = −2·Im(c_k) eksi işaretini ve f′ için −ik değil +ik çarpanını karıştırma!',
        check: 'x = 0 veya x = π noktasında bulduğun serinin ilk 2–3 terimini toplayıp f(0)/f(π) değeriyle tutarlılığını hemen kontrol et.',
        sec: 'sec-hm3-k8-poly',
      },
      {
        cat: 'k8',
        badge: 'Kap 8.5 • Lemma 8.19, Satz 8.21, 8.25 & 8.26',
        title: '21. Dirichlet-Kern, Noktasal/Düzgün Fourier Yakınsaklık ve Sıçrama Ortalaması',
        cue: 'Fourier serisinin bir x₀ noktasında hangi değere yakınsadığı veya düzgün yakınsaklık şartı soruluyor.',
        recipe: 'Parçalı C¹ (Satz 8.21 — noktasal yakınsaklık teoremi: parçalı C¹ periyodik f için T_N f(x) → ½(f(x⁺)+f(x⁻))): her x\'te seri ½(f(x⁺) + f(x⁻)) ortalamasına yakınsar! Düzgün yakınsaklık (Satz 8.25 — düzgün yakınsaklık teoremi: 2π-periyodik sürekli (f(0)=f(2π)) + parçalı C¹ ⇒ T_N f → f düzgün): f 2π-periyodik olarak HER YERDE SÜREKLİ (özellikle sınırda f(0) = f(2π)!) + parçalı C¹ olmalıdır. ∑|k|^m|c_k| < ∞ ⇒ f ∈ C^m (Satz 8.26 — katsayı sönümünden pürüzsüzlük: ∑|k|ᵐ|cₖ| < ∞ ⇒ f∈Cᵐ(ℝ) ve m kez terim terim türevlenebilir).',
        trap: 'f(x) sadece [0, 2π] içinde sürekli olsa bile f(0) ≠ f(2π) ise 2π-periyodik uzantıda SIÇRAMA vardır ⇒ düzgün yakınsaklık bozulur ve x=0\'da limit ½(f(0⁺)+f(2π⁻)) olur!',
        check: 'Uç nokta kontrolü: f(0⁺) ile f(2π⁻) eşit mi? Eşitse sürekli periyodik (düzgün yakınsak ✓), farklıysa sıçrama ortalaması al!',
        sec: 'sec-hm3-k8-konv',
      },
      {
        cat: 'k8',
        badge: 'Kap 8.2–8.3 • Lemma 8.11, Satz 8.13 & Bem 8.14',
        title: '22. Parseval Özdeşliği ve Bessel ile ∑ 1/k², ∑ 1/k⁴ Seri Toplamları',
        cue: 'Fourier açılımı bulunduktan sonra sayısal bir sonsuz seri toplamı (ör. ∑ 1/k², ∑ 1/k⁴) isteniyor.',
        recipe: 'Satz 8.13 (Parseval): ∑<sub>k=−∞</sub>^∞ |c_k|² = (1/2π)∫_0<sup>2π</sup> |f(x)|² dx. Reel form (Bem 8.14): a₀²/2 + ∑ₖ₌₁^∞ (a_k² + b_k²) = (1/π)∫_0<sup>2π</sup> |f(x)|² dx. Alternatif: sürekli bir x₀ noktasını doğrudan seriye koy!',
        trap: 'Reel Parseval\'de sağ tarafta 1/π (1/2π DEĞİL!) ve sol tarafta a₀²/2 (a₀²/4 DEĞİL!) bulunur! Bu 2 faktörü en klasik puan kaybıdır.',
        check: 'Sayısal büyüklük testi: ∑ₖ₌₁^∞ 1/k² > 1 + 1/4 + 1/9 ≈ 1.36 ve π²/6 ≈ 1.645; bulduğun kapalı ifade ilk 3 terimin toplamından büyük ve mantıklı mı?',
        sec: 'sec-hm3-k8-konv',
      },

      // Kap 9 (4)
      {
        cat: 'k9',
        badge: 'Kap 9.1 • 4 Urnenmodelle & Laplace',
        title: '23. Dört Urnenmodell Seçimi ve Laplace Olasılık Hesabı',
        cue: 'n nesneden k seçim yapılıyor; "mit/ohne Zurücklegen" ve "mit/ohne Reihenfolge" ayrımı soruluyor.',
        recipe: '2 soruluk karar ağacı: (1) Tekrar serbest mi (mit Z.)? (2) Sıra önemli mi (mit R.)? ⇒ [mit Z, mit R]: n^k | [ohne Z, mit R]: n!/(n−k)! | [ohne Z, ohne R]: C(n,k) | [mit Z, ohne R]: C(n+k−1, k). Laplace: ℙ(A) = |A|/|Ω|.',
        trap: 'Lotto / kart çekimi (ohne Z, ohne R) ile çoklu küme / kısmi türev sayısı Bsp 9.7 (mit Z, ohne R) karıştırılır! Ayrıca ℙ(A) için pay ve payda AYNI sıra kuralıyla sayılmalıdır.',
        check: 'Küçük sayı testi: n = 2, k = 2 koy ve tüm durumları elle listele → n^k=4, (n)_k=2, C(2,2)=1, C(3,2)=3 formülle eşleşiyor mu?',
        sec: 'sec-hm3-k9-grund',
      },
      {
        cat: 'k9',
        badge: 'Kap 9.2 • Def 9.9–9.13 & Satz 9.14',
        title: '24. Koşullu Olasılık, Bağımsızlık, Totale Wahrscheinlichkeit ve Bayes',
        cue: 'ℙ(A|B), "gegeben dass..." (verildiğinde), tanı testi / hileli zar (Bsp 9.15) veya 3+ olayın bağımsızlığı soruluyor.',
        recipe: 'ℙ(A|B) = ℙ(A∩B)/ℙ(B). A₁,…,A_n ayrık tam bölünme ise ℙ(B) = ∑ ℙ(B|Aᵢ)ℙ(Aᵢ) (Totale W.). Ters koşullu olasılık için Bayes: ℙ(A_k|B) = ℙ(B|A_k)ℙ(A_k) / ∑ ℙ(B|Aᵢ)ℙ(Aᵢ).',
        trap: 'İkişerli bağımsızlık (paarweise unabhängig) 3 olayın ortak bağımsızlığını (ℙ(A∩B∩C)=ℙ(A)ℙ(B)ℙ(C)) GARANTİ ETMEZ! Bayes\'te ℙ(A|B) ile ℙ(B|A) asla aynı değildir.',
        check: 'Olasılık aksiyomları: 0 ≤ ℙ(A_k|B) ≤ 1 ve ∑_k ℙ(A_k|B) = 1 toplamı tam 1 ediyor mu kontrol et!',
        sec: 'sec-hm3-k9-grund',
      },
      {
        cat: 'k9',
        badge: 'Kap 9.3 • Def 9.16–9.27',
        title: '25. Verteilungsfunktion F_X, Yoğunluk f_X ve Binomial → Poisson Limiti',
        cue: 'Bir ZV\'nin dağılım fonksiyonu F_X, yoğunluk sabiti c, ℙ(a &lt; X ≤ b) veya nadir olay Poisson yaklaşımı soruluyor.',
        recipe: 'Normalizasyon: diskrette ∑ p_k = 1, sürekli ZV\'de ∫<sub>−∞</sub>^∞ f_X(x) dx = 1 (c sabitini buradan bul!). F_X(x) = ∫<sub>−∞</sub>^x f_X(t) dt, F_X′ = f_X, ℙ(a&lt;X≤b) = F_X(b)−F_X(a). Büyük n, küçük p (np=λ) ⇒ b<sub>n,p</sub>(k) ≈ P_λ(k) = (λ^k/k!)e^(−λ).',
        trap: 'Absolut-stetig ZV\'de tek nokta olasılığı DAİMA ℙ(X = x) = 0\'dır (o yüzden &lt; ile ≤ fark etmez), ancak diskret ZV\'de uç noktalar hayati fark yaratır!',
        check: 'F_X(−∞) = 0, F_X(+∞) = 1 ve F_X monoton artan (f_X(x) ≥ 0) şartlarını mutlaka test et!',
        sec: 'sec-hm3-k9-grund',
      },
      {
        cat: 'k9',
        badge: 'Kap 9.4–9.5 • Satz 9.37, Def 9.40 & Bsp 9.48',
        title: '26. Momentler, Tschebyschew, Randdichte ve Unkorreliert vs Unabhängig',
        cue: '𝔼(X), Var(X), Tschebyschew üst sınırı, 2D yoğunluktan f_X/f_Y marjinal çıkarma veya bağımsızlık testi isteniyor.',
        recipe: 'Var(X) = 𝔼(X²) − 𝔼(X)², Var(aX+b) = a²Var(X), Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y). Tschebyschew: ℙ(|X−μ|≥λ) ≤ σ²/λ². 2D yoğunluk: f_X(x) = ∫ f<sub>X,Y</sub>(x,y) dy; bağımsızlık ⇔ f<sub>X,Y</sub>(x,y) = f_X(x)·f_Y(y)!',
        trap: 'Cov(X,Y) = 0 (unkorreliert) tek başına BAĞIMSIZLIK VERMEZ (Bsp 9.42)! Ayrıca Tschebyschew λ ≤ σ iken σ²/λ² ≥ 1 önemsiz (trivial) sınır verir.',
        check: 'Var(X) ≥ 0 (negatif çıkarsa hesap yanlıştır!) ve bulduğun marjinal f_X için ∫ f_X(x) dx = 1 sağlamasını yap.',
        sec: 'sec-hm3-k9-momente',
      },
      {
        cat: 'k3',
        badge: 'Kap 3.3–3.5 • Blatt 6 A21, B14, B15 & Blatt 7',
        title: '27. Fubini Sınırları (Karşı-Örnek), 2B Schwerpunkt & Kutupsalsız Halka',
        cue: 'Sınırsız şeritte ∫_x ∫_y ≠ ∫_y ∫_x çelişkisi, düzlem ağırlık merkezi (x_S, y_S) veya kutupsal koordinatsız halka/parçalı Normalbereich isteniyor.',
        recipe: 'Sınırsız bölgede Fubini çelişkisini (A21: 0 ≠ 1) ∬|f| = ∞ mutlak integrallenebilirlik ihlaliyle kanıtla. Schwerpunkt (B14): M = |D|, y-ekseni simetrisinden x_S = 0, y_S = (1/M)∬ y dA. Halka (B15): x = ±1, ±2 kırılımlarından 4 kartezyen Normalbereich’a böl ve simetriyle işi 4’e indir!',
        trap: 'A21’de u = xy ikamesinde dy = du/x çarpanından kalan 1/x yüzünden ∫₀¹ (8e^(−2)/x) dx = ∞ çıkar. B14’te y_S formülünde 1/|D| bölmesini unutmak ve B15’te iç daireyi y = ±√(1−x²) yerine yanlış sınırdan kesmek klasik hatadır.',
        check: 'Dışbükey bölgede (x_S, y_S) daima bölgenin içinde kalmalı (ör. 0 < y_S = 6/5 < 2). B15 için kutupsal kontrol: ∫₀^(2π) cos²φ dφ · ∫₁² r³ dr = π · 15/4 = 15π/4.',
        sec: 'sec-hm3-k3-mehrfach',
      },
      {
        cat: 'k8',
        badge: 'Kap 8 • Blatt 7 B18 & Blatt 8 A30–A32, B19–B21',
        title: '28. Periyodik Faltung (f∗g), 2L-Periyot Ölçekleme, Parçalı C¹ Türev & Gibbs',
        cue: 'c_k(f∗g) = c_k(f)·c_k(g), [−L, L) aralığında 2L-periyotlu fonksiyon (ör. e^t), f = f_çift + f_tek ayrıştırması veya sıçramada Gibbs aşımı soruluyor.',
        recipe: 'Faltung (A30): c_k(f∗g) = c_k(f)c_k(g) ile χ∗χ = |x|/(2π) üzerinden c_k(|x|) hemen çıkar. 2L-periyot (A31): g(x) = f((L/π)x) ölçekle, sonra x = (π/L)t koy. Sürekli 2π-periyodik + parçalı C¹ ise c_k(f′) = ik·c_k(f) (B20). Gibbs (B21): T_{2M−1}(π/(2M)) → (1/π)∫₀^π (sin t)/t dt > 1/2 (yaklaşık 0,5895).',
        trap: 'c_k(f′) = ik·c_k(f) için f’nin uç noktalarda sürekli (f(−π)=f(π)) olması şarttır! Gibbs alt sınır kanıtında 1−t²/6 ifadesini [0, π] yerine kökü olan [0, √6] aralığında integre et (2√6/3 > π/2).',
        check: 'Yarım dalga (A32) için f(x) = ½(sin x + |sin x|) yazıp A28 sonucuyla doğrula; yarım testere dişinde (B19) f = |x|/2 + x/2 ayrıştırmasıyla a_k ve b_k katsayılarını ayrı ayrı kontrol et.',
        sec: 'sec-hm3-k8-konv',
      },
      {
        cat: 'k9',
        badge: 'Kap 9.1–9.2 • Blatt 9 A33–A36, B22–B24 & ★ Monty Hall',
        title: '29. Union Bound / Borel–Cantelli, Minimal |Ω|, Sistem Güvenilirliği, Pólya & Ziegenproblem',
        cue: 'ℙ(⋂A_i) ≥ 1 − ∑ε_i, 1. Borel–Cantelli, keskin ℙ(A∩B) aralığı & minimal |Ω|, 2 vs 4 motor, Pólya Urne veya parametreli Monty Hall (q∈[0,1]) soruluyor.',
        recipe: 'Borel–Cantelli (A33): ∑ℙ(A_i) < ∞ ⇒ ℙ(lim sup A_i) = 0. Keskin aralık (B22): max(0, P(A)+P(B)−1) ≤ P(A∩B) ≤ min(P(A),P(B)); pozitif Venn atom sayısı = |Ω|_min. Motorlar (B23): p₄ − p₂ = ϑ²(ϑ−1)(3ϑ−1) ⇒ 0 < ϑ < 1/3 iken 4 motor üstün. Pólya (A35): 1. çekilişe koşullayıp ℙ(R_n) = r/(r+b). Ziegenproblem (★): ℙ(A₃|M₂) = 1/(1+q) ∈ [1/2, 1].',
        trap: '4 motor her zaman daha güvenli DEĞİLDİR (ϑ > 1/3 için 2 motor üstün!). Pólya Urne’de ℙ(R_n) sabit kalır ama çekilişler BAĞIMLIDIR (ℙ(R₁|R₂) = (r+c)/(r+b+c)).',
        check: 'B23 eşik testi: ϑ = 1/3 ⇒ p₄ = p₂ = 8/9. Ziegenproblem uç testi: q = 0 ⇒ 1, q = 1/2 ⇒ 2/3, q = 1 ⇒ 1/2 (değiştirmek asla kalmaktan kötü değil!).',
        sec: 'sec-hm3-k9-grund',
      },
    ];

    mount.innerHTML = `
      <div class="detector-filter">
        <input type="search" id="detSearch" class="sidebar-search" style="margin:0;max-width:340px" placeholder="Anahtar kelime ara (ör. Leibniz, Parseval, Sterngebiet, Bayes)..." />
        <div style="display:flex;gap:6px;flex-wrap:wrap" id="detCatBtns">
          ${Object.keys(CATS).map((k) => `<button type="button" class="scenario-btn ${k === 'all' ? 'active' : ''}" data-dcat="${k}">${CATS[k]}</button>`).join('')}
        </div>
        <span class="badge" id="detCount">${ITEMS.length} kalıp</span>
      </div>
      <div class="detector-grid" id="detGrid"></div>
    `;

    const search = document.getElementById('detSearch');
    const grid = document.getElementById('detGrid');
    const countEl = document.getElementById('detCount');
    let activeCat = 'all';

    function render() {
      const q = normTr((search.value || '').trim());
      const filtered = ITEMS.filter((it) => {
        if (activeCat !== 'all' && it.cat !== activeCat) return false;
        if (!q) return true;
        return normTr(it.title + ' ' + it.cue + ' ' + it.recipe + ' ' + it.trap + ' ' + it.check + ' ' + it.badge).includes(q);
      });
      countEl.textContent = `${filtered.length} / ${ITEMS.length} kalıp`;
      if (!filtered.length) {
        grid.innerHTML = '<div class="callout warn" style="grid-column:1/-1">Eşleşen soru kalıbı bulunamadı. Aramayı temizlemeyi dene.</div>';
        return;
      }
      grid.innerHTML = filtered.map((it) => `
        <div class="detector-card">
          <div>
            <div class="detector-badge">${it.badge}</div>
            <h4 style="margin:8px 0 6px;font-size:15.5px">${it.title}</h4>
            <p style="font-size:13px;margin-bottom:6px"><strong>İşaret:</strong> ${it.cue}</p>
            <p style="font-size:13px;margin-bottom:6px"><strong>Refleks Reçetesi:</strong> ${it.recipe}</p>
            <div class="trap-box" style="margin:8px 0;padding:8px 11px;font-size:12.6px"><strong>Tuzak:</strong> ${it.trap}</div>
            <div class="plaus-tip" style="margin:6px 0 0;padding:8px 11px;font-size:12.5px"><strong>El İle Sağlama:</strong> ${it.check}</div>
          </div>
          <div style="margin-top:8px">
            <button type="button" class="btn primary" data-jump="${it.sec}">Konuya Git →</button>
          </div>
        </div>
      `).join('');

      grid.querySelectorAll('button[data-jump]').forEach((b) => {
        b.addEventListener('click', () => window.goSec(b.dataset.jump));
      });
    }

    search.addEventListener('input', render);
    mount.querySelectorAll('.scenario-btn[data-dcat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.dcat;
        mount.querySelectorAll('.scenario-btn[data-dcat]').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    render();
  }

  /* ---------- 8. GLOSSARY (148 DE–TR TERMS) & 3D FLASHCARDS ---------- */
  function initGlossaryAndFlashcards() {
    const fcMount = document.getElementById('flashcard-mount');
    const glMount = document.getElementById('glossary-mount');
    if (!fcMount && !glMount) return;

    const CATS = {
      k1: 'Kap 1: Vektoranalysis',
      k2: 'Kap 2: Kurvenintegrale',
      k3: 'Kap 3: Param & Mehrfach',
      k4: 'Kap 4: 2D Integralsätze',
      k7: 'Kap 7: Folgen & Reihen',
      k8: 'Kap 8: Fourierreihen',
      k9: 'Kap 9: Stochastik',
    };

    const TERMS = [
      // Kap 1: Vektoranalysis (22)
      { cat: 'k1', de: 'Jacobimatrix Df(x)', tr: 'Jakobi Matrisi', note: 'f: U ⊂ ℝⁿ → ℝᵐ için (Df)ᵢⱼ = ∂fᵢ/∂xⱼ girdili m×n türev matrisi (Def 1.1).' },
      { cat: 'k1', de: 'Gradient ∇f = grad f', tr: 'Gradyan Vektörü', note: 'Skaler f için ∇f = (Df)ᵀ = (∂f/∂x₁, …, ∂f/∂xₙ)ᵀ; en dik artış yönünü gösterir (Def 1.1).' },
      { cat: 'k1', de: 'Nabla-Operator ∇', tr: 'Nabla Operatörü', note: 'Formal türev vektörü ∇ = (∂/∂x₁, …, ∂/∂xₙ)ᵀ; grad, div ve rot için kompakt yazım.' },
      { cat: 'k1', de: 'Totale Differenzierbarkeit', tr: 'Toplam (Tam) Türevlenebilirlik', note: 'f(x+h) = f(x) + Df(x)h + o(|h|); kısmi türevlerin varlığından güçlüdür (S. 1–2).' },
      { cat: 'k1', de: 'Stetig differenzierbar (C¹)', tr: 'Sürekli Türevlenebilir', note: 'Tüm kısmi türevlerin var ve sürekli olması; C¹ ⇒ toplam türevlenebilirlik garanti edilir.' },
      { cat: 'k1', de: 'Kettenregel (mehrdimensional)', tr: 'Çok Değişkenli Zincir Kuralı', note: 'D(f∘g)(x) = Df(g(x))·Dg(x); eğri üzerinde d/dt h(γ(t)) = ∇h(γ(t))·γ̇(t) (Satz 1.2, Bsp 1.3).' },
      { cat: 'k1', de: 'Vektorfeld F: U → ℝⁿ', tr: 'Vektör Alanı', note: 'Uzaydaki her x ∈ U noktasına bir F(x) vektörü atayan eşleme (Def 1.5).' },
      { cat: 'k1', de: 'Gradientenfeld', tr: 'Gradyan Alanı', note: 'Bir φ skaler potansiyeli için F = ∇φ (fizikte E = −∇φ) yazılabilen vektör alanı (Def 1.6).' },
      { cat: 'k1', de: 'Skalarpotential φ', tr: 'Skaler Potansiyel', note: '∇φ = F koşulunu sağlayan skaler fonksiyon; bağlantılı bölgede sabite kadar tektir (Def 1.6).' },
      { cat: 'k1', de: 'Coulomb-Potential u(x) = Q/(4πr)', tr: 'Coulomb Potansiyeli', note: 'ℝ³∖{0}\'da E = −∇u = (Q/(4πr²))·ê_r ve harmonik: −Δu = div E = 0 (Bsp 1.8, Bsp 1.14).' },
      { cat: 'k1', de: 'Zentralfeld F(x) = g(x)·x', tr: 'Merkezi Vektör Alanı', note: 'Yönü hep orijin doğrultusunda olan alan; katsayı g(x) açıya da bağlı olabilir (Def 1.9).' },
      { cat: 'k1', de: 'Radialsymmetrisches Feld f(r)·ê_r', tr: 'Radyal Simetrik Alan', note: 'Şiddeti yalnızca r = |x|\'e bağlı alan; ℝⁿ∖{0}\'da daima Gradientenfeld\'dir (Satz 1.10).' },
      { cat: 'k1', de: 'Divergenz (div E = ∇·E)', tr: 'Diverjans (Kaynak Yoğunluğu)', note: 'div E = ∑ ∂Eᵢ/∂xᵢ skaler büyüklüğü; birim hacimdeki net dışa akış ölçüsü (Def 1.11).' },
      { cat: 'k1', de: 'Laplace-Operator Δφ = div(∇φ)', tr: 'Laplace Operatörü', note: 'Δφ = ∑ ∂²φ/∂xᵢ²; vektör alanlarında bileşen bazında uygulanır (Def 1.12).' },
      { cat: 'k1', de: 'Harmonische Funktion (Δu = 0)', tr: 'Harmonik Fonksiyon', note: 'Laplace denklemini Δu = 0 sağlayan C² fonksiyon; 3D Coulomb potansiyeli 1/r harmoniktir.' },
      { cat: 'k1', de: 'Rotation 3D (rot E = ∇×E)', tr: '3B Rotasyon (Girdap Yoğunluğu)', note: '(rot E)ᵢ = ∑ εᵢⱼₖ ∂Eₖ/∂xⱼ; yerel dönme eksenini ve şiddetini verir (Def 1.15).' },
      { cat: 'k1', de: 'Levi-Civita-Symbol εᵢⱼₖ', tr: 'Levi-Civita Permütasyon Tensörü', note: 'Çift permütasyonda +1, tek permütasyonda −1, tekrarlı indiste 0 (Bem 1.16).' },
      { cat: 'k1', de: '2D-Rotation &amp; gedrehtes Feld F⊥', tr: '2B Skaler Rotasyon &amp; 90° Dönmüş Alan', note: 'rot F = ∂F₂/∂x₁ − ∂F₁/∂x₂; F⊥ = (−F₂, F₁) ile div F = rot F⊥ ve div F⊥ = −rot F (Lemma 1.18).' },
      { cat: 'k1', de: 'Integrabilitätsbedingungen', tr: 'İntegrallenebilirlik Koşulları', note: 'DF = (DF)ᵀ ⇔ ∂Fₖ/∂xⱼ = ∂Fⱼ/∂xₖ; Gradientenfeld olmak için gerekli şart (Bem 1.19).' },
      { cat: 'k1', de: 'Graßmann-Identität a×(b×c)', tr: 'Grassmann (BAC−CAB) Özdeşliği', note: 'a×(b×c) = (a·c)b − (a·b)c; rot(E×B) ve rot(rot E) ispatlarının temel aracı (Lemma 1.21).' },
      { cat: 'k1', de: 'Vektorpotential A (B = rot A)', tr: 'Vektör Potansiyeli', note: 'div B = 0 olan 3D alanlarda B = rot A sağlayan A vektör alanı (Def 1.24).' },
      { cat: 'k1', de: 'Eichfreiheit &amp; Coulomb-Eichung', tr: 'Ayar Serbestliği &amp; Coulomb Ayarı', note: 'A′ = A − ∇φ aynı B = rot A′ verir; div A′ = 0 seçimine Coulomb-Eichung denir (Def 1.24).' },

      // Kap 2: Kurvenintegrale (21)
      { cat: 'k2', de: 'Stückweise C¹-Kurve γ', tr: 'Parçalı C¹ Eğri', note: 'Sürekli ve sonlu sayıda alt aralıkta C¹ türevlenebilir parametrik eğri (Def 2.1).' },
      { cat: 'k2', de: 'Reguläre Kurve (γ̇(t) ≠ 0)', tr: 'Düzenli (Regüler) Eğri', note: 'Türev vektörü sıfırlanmayan, her noktada tanımlı teğet doğrultusu olan eğri (Def 2.1).' },
      { cat: 'k2', de: 'Geschlossene Kurve (γ(a)=γ(b))', tr: 'Kapalı Eğri', note: 'Başlangıç ve bitiş noktası çakışan eğri; üzerindeki integral ∮ ile gösterilir (Def 2.1).' },
      { cat: 'k2', de: 'Doppelpunktfreie (einfache) Kurve', tr: 'Basit (Kendini Kesmeyen) Eğri', note: 'Uç noktalar dışında kendini kesmeyen (injektif) eğri (Def 2.1).' },
      { cat: 'k2', de: 'Kurvenintegral ∫_γ F·dx', tr: 'Çizgi (Eğri) İntegrali', note: '∫_a^b F(γ(t))·γ̇(t) dt; fiziksel olarak bir kuvvet alanının eğri boyunca yaptığı iş (Def 2.2).' },
      { cat: 'k2', de: 'Umparametrisierung τ', tr: 'Yeniden Parametrelendirme', note: 'τ′ > 0 yönü ve integrali korur; τ′ < 0 yönü ve integral işaretini ters çevirir (Lemma 2.3).' },
      { cat: 'k2', de: 'Orientierungsumkehr γ⁻¹', tr: 'Yönelim Terslemesi', note: 'Eğriyi tersten gezme: ∫<sub>γ⁻¹</sub> F·dx = −∫_γ F·dx (Bem 2.4).' },
      { cat: 'k2', de: 'Spur (Träger) einer Kurve Γ', tr: 'Eğrinin İzi (Geometrik Görüntü)', note: 'Γ = γ([a,b]) nokta kümesi; yönelim belirtilince ∫_Γ F·dx parametrizasyondan bağımsızdır.' },
      { cat: 'k2', de: 'Linienelement ds = |γ̇(t)| dt', tr: 'Yay Uzunluğu Elemanı ds', note: 'Eğri uzunluğu L(Γ) = ∫_a^b |γ̇(t)| dt; ∫_Γ F·dx = ∫_Γ (F·τ) ds (Def 2.6).' },
      { cat: 'k2', de: 'Einheitstangentialvektor τ', tr: 'Birim Teğet Vektör τ', note: 'τ(t) = γ̇(t) / |γ̇(t)|; yönlendirilmiş eğri boyunca birim hız vektörü (Def 2.6).' },
      { cat: 'k2', de: 'Standardabschätzung', tr: 'Standart Çizgi İntegrali Kestirimi', note: '|∫_Γ F·dx| ≤ sup<sub>x∈Γ</sub> |F(x)| · L(Γ); üst sınır tahmininde temel araç (Lemma 2.7).' },
      { cat: 'k2', de: 'Gebiet (offen &amp; wegzusammenhängend)', tr: 'Bölge (Açık ve Yol-Bağlantılı)', note: 'Her iki noktası içinde kalan bir parçalı C¹ eğriyle birleştirilebilen açık küme (Def 2.8).' },
      { cat: 'k2', de: 'Wegunabhängigkeit / Konservativ', tr: 'Yoldan Bağımsızlık / Korunumlu Alan', note: 'Aynı uçlara sahip tüm eğrilerde ∫_γ F·dx eşit ⇔ her kapalı eğride ∮ F·dx = 0 (Def 2.9, Lemma 2.10).' },
      { cat: 'k2', de: '1. Hauptsatz für Kurvenintegrale', tr: 'Çizgi İntegralleri 1. Temel Teoremi', note: '∫_γ ∇h·dx = h(x₁)−h(x₀) ve F konservatif ⇔ F = ∇h Gradientenfeld\'dir (Satz 2.11).' },
      { cat: 'k2', de: 'Wirbelfeld Bsp 2.12 (−y, x)/(x²+y²)', tr: 'Delikli Düzlem Girdap Alanı', note: 'ℝ²∖{0}\'da rot F = 0 ama ∮<sub>K_R</sub> F·dx = 2π ≠ 0 → integrabel olmasına karşın konservatif DEĞİL!' },
      { cat: 'k2', de: 'Sterngebiet (sternförmig)', tr: 'Yıldız Bölge', note: 'Bir x₀ merkezinden tüm x ∈ Ω noktalarına giden doğru parçasını tamamen içeren küme (Def 2.14).' },
      { cat: 'k2', de: 'Poincaré-Lemma (Satz 2.15)', tr: 'Poincaré Lemması', note: 'Sterngebiet üzerinde rot F = 0 ⇒ F = ∇φ (φ(x) = ∫₀¹ F(tx)·x dt) ve div B = 0 ⇒ B = rot A.' },
      { cat: 'k2', de: 'Integration längs Koordinatenachsen', tr: 'Koordinat Eksenleri Boyunca İntegrasyon', note: 'φ(x,y,z) potansiyelini adım adım x, y, z integralleriyle bulma yöntemi (Lemma 2.18, Bsp 2.19).' },
      { cat: 'k2', de: 'Homotopie / Homotopieinvarianz', tr: 'Homotopi (Sürekli Deformasyon)', note: 'İki eğri bölge dışına çıkmadan sürekli deforme edilebiliyorsa integrabel alanda ∫<sub>γ₀</sub> = ∫<sub>γ₁</sub> (Satz 2.22).' },
      { cat: 'k2', de: 'Einfach zusammenhängend', tr: 'Basit Bağlantılı Bölge', note: 'Her kapalı eğrinin bir noktaya büzülebildiği bölge: ℝ³∖{0} EVET, ℝ²∖{0} HAYIR! (Def 2.23, Lemma 2.24).' },
      { cat: 'k2', de: 'Geschlitzte Ebene &amp; Argumentfunktion', tr: 'Yarık (Kesikli) Düzlem &amp; Açı Potansiyeli', note: 'ℝ²∖(−∞,0]×{0} yıldız bölgedir; Bsp 2.12 burada φ(x,y) = arg(x+iy) potansiyeline sahiptir (Satz 2.25).' },

      // Kap 3: Param & Mehrfach (21)
      { cat: 'k3', de: 'Parameterintegral F(x) = ∫_a^b f(x,t) dt', tr: 'Parametreli İntegral', note: 'İntegrandın ek bir x parametresine bağlı olduğu integral; C¹ ise ∂F/∂x_k = ∫ ∂f/∂x_k dt (Satz 3.1).' },
      { cat: 'k3', de: 'Leibnizregel (variable Grenzen)', tr: 'Leibniz İntegral Türev Kuralı', note: 'd/dy ∫<sub>α(y)</sub><sup>β(y)</sup> f(x,y)dx = ∫ ∂f/∂y dx + f(β,y)β′ − f(α,y)α′ (Satz 3.3).' },
      { cat: 'k3', de: 'Uneigentliches Parameterintegral', tr: 'Genelleştirilmiş Parametreli İntegral', note: 'Sınırlarından en az biri ±∞ veya tekil olan parametreli integral; Bsp 3.4\'te süreklilik bozulabilir!' },
      { cat: 'k3', de: 'Majorantenkriterium (Satz 3.5)', tr: 'Majorant (Üst Sınır) Kriteri', note: '|f(x,t)| ≤ g(t) (x\'ten bağımsız, ∫ g < ∞) ⇒ F sürekli; |∂f/∂x| ≤ h(t) ⇒ türev integral altına girer.' },
      { cat: 'k3', de: 'Fourier-Transformation f̂(ξ)', tr: 'Fourier Dönüşümü (Parametreli İntegral)', note: 'f̂(ξ) = ∫<sub>−∞</sub>^∞ f(t)e^(−iξt) dt; |f| integrallenebilirse f̂ süreklidir (Bsp 3.6).' },
      { cat: 'k3', de: 'Gamma-Funktion Γ(x)', tr: 'Gamma Fonksiyonu', note: 'Γ(x) = ∫₀^∞ t^(x−1)e^(−t) dt (x > 0); Γ(n+1) = n! ve Γ ∈ C^∞((0,∞)) (Bsp 3.7).' },
      { cat: 'k3', de: 'Laplace-Transformation ℒf(x)', tr: 'Laplace Dönüşümü', note: 'ℒf(x) = ∫₀^∞ e^(−xt)f(t) dt; yerel komşuluk V=(x₀/2,∞) majorantıyla C^∞ (Bsp 3.8).' },
      { cat: 'k3', de: 'n-dimensionaler Quader Q', tr: 'n-Boyutlu Dikdörtgenler Prizması (Kutu)', note: 'Q = [a₁,b₁]×…×[aₙ,bₙ]; hacmi |Q| = ∏(bᵢ − aᵢ) (Kap 3.3).' },
      { cat: 'k3', de: 'Satz von Fubini (Satz 3.9)', tr: 'Fubini Teoremi', note: 'Sürekli f için Q üzerinde çok katlı integral herhangi bir sırada tekrarlı tek katlı integrallerle hesaplanır.' },
      { cat: 'k3', de: 'Mehrfachintegral (dⁿx / dV)', tr: 'Çok Katlı İntegral', note: '∫_Q f(x) dⁿx; 2D\'de alan integrali dA, 3D\'de hacim integrali dV (Def 3.11).' },
      { cat: 'k3', de: 'Monotonie &amp; Standardabschätzung (3.12)', tr: 'Monotonluk &amp; Kutu Kestirimi', note: 'f ≤ g ⇒ ∫ f ≤ ∫ g ve |∫_Q f| ≤ |Q|·sup_Q |f| (Lemma 3.12).' },
      { cat: 'k3', de: 'Kompakter Träger (supp f)', tr: 'Kompakt Destekli Fonksiyon', note: 'f\'nin sıfırdan farklı olduğu noktaların kapanışı sınırlı/kapalıdır (Def 3.13).' },
      { cat: 'k3', de: 'Singuläres Parameterintegral / Poisson', tr: 'Tekil Parametreli İntegral / Poisson Denklemi', note: 'u(x) = (1/4π)∫ f(y)/|x−y| dy çözümü −Δu = f denklemini sağlar (Satz 3.15).' },
      { cat: 'k3', de: 'Nullfortsetzung f̄', tr: 'Sıfırla Genişletme', note: 'D dışındaki kutu noktalarında f̄(x) = 0 tanımlayarak ∫_D f = ∫_Q f̄ tanımı (Kap 3.4).' },
      { cat: 'k3', de: 'Prinzip von Cavalieri', tr: 'Cavalieri Prensibi (Kesit Hacmi)', note: 'vol(K) = ∫₀^H A(z) dz; koni hacmi Bsp 3.16: (π/3)R²H.' },
      { cat: 'k3', de: 'Normalbereich Typ I (dx dy)', tr: 'Tip I Normal Bölge (Yatay Dilim)', note: 'c ≤ y ≤ d, φ₁(y) ≤ x ≤ φ₂(y): önce x (iç), sonra y (dış) integre edilir (Def 3.17).' },
      { cat: 'k3', de: 'Normalbereich Typ II (dy dx)', tr: 'Tip II Normal Bölge (Dikey Dilim)', note: 'a ≤ x ≤ b, ψ₁(x) ≤ y ≤ ψ₂(x): önce y (iç), sonra x (dış) integre edilir (Def 3.17).' },
      { cat: 'k3', de: 'Regulärer Normalbereich', tr: 'Düzenli Normal Bölge', note: 'Sınır eğrileri sürekli türevlenebilir ve hem Typ I hem Typ II olarak yazılabilen bölge (Def 3.17).' },
      { cat: 'k3', de: 'Regulärer Bereich', tr: 'Düzenli (Birleşik) Bölge', note: 'İçleri ayrık sonlu sayıda regulärer Normalbereich\'ın birleşimi (Def 3.19, Bem 3.20).' },
      { cat: 'k3', de: 'Flächeninhalt |D| = ∫_D 1 dx', tr: 'Alan / Hacim İntegrali', note: 'f ≡ 1 integrali 2D\'de |D| alanını, 3D\'de vol(K) hacmini verir (Satz 3.18).' },
      { cat: 'k3', de: '3D-Normalbereich (Bsp 3.22)', tr: '3B Normal Bölge (İki Silindir Kesişimi)', note: 'Z₁∩Z₂∩O üzerinde ∭ (x²+y²+z²) dV; 0≤z≤1, 0≤x,y≤√(1−z²) ile tam değer 22/45!' },

      // Kap 4: 2D Integralsätze (15)
      { cat: 'k4', de: 'Positiv orientierter Rand ∂D', tr: 'Pozitif Yönlendirilmiş Sınır', note: 'Sınır boyunca yürürken iç bölge D daima SOLDA kalacak şekilde seçilen yönelim (Def 4.1).' },
      { cat: 'k4', de: 'Ringgebiet-Orientierung', tr: 'Halka Bölge Sınır Yönelimi', note: 'Dış sınır saat yönü tersi (CCW, +), iç delik sınırı saat yönü (CW, −) (Bsp 4.2).' },
      { cat: 'k4', de: 'Stokesscher Integralsatz in ℝ²', tr: 'Düzlemde Stokes Teoremi', note: '∬_D rot F dx = ∮<sub>∂D</sub> F·dx; alan girdabı = sınır sirkülasyonu (Satz 4.3).' },
      { cat: 'k4', de: 'Greensche Formel', tr: 'Green Formülü', note: '∬_D (∂Q/∂x − ∂P/∂y) dx dy = ∮<sub>∂D</sub> (P dx + Q dy); 2D Stokes\'un bileşen yazımı (Bem 4.4).' },
      { cat: 'k4', de: 'Äußerer Einheitsnormalenvektor ν', tr: 'Dış Birim Normal Vektör ν', note: '∂D sınırına dik ve D bölgesinin dışına bakan birim vektör (Def 4.5).' },
      { cat: 'k4', de: 'Beziehung τ = ν⊥', tr: 'Teğet–Normal Dönüşüm İlişkisi', note: 'ν = (ν₁, ν₂) ⇒ τ = (−ν₂, ν₁) = ν⊥ ve (ν⊥)⊥ = −ν; Stokes ile Gauß\'u bağlar (Bem 4.6).' },
      { cat: 'k4', de: 'Gaußscher Integralsatz in ℝ²', tr: 'Düzlemde Gauss (Diverjans) Teoremi', note: '∬_D div F dx = ∮<sub>∂D</sub> (F·ν) ds; iç kaynak toplamı = dışa net akı (Satz 4.7).' },
      { cat: 'k4', de: 'Flussintegral ∮<sub>∂D</sub> F·ν ds', tr: 'Akı (Flux) İntegrali', note: 'Vektör alanının kapalı sınırdan dışarı çıkan normal bileşeninin toplamı (Satz 4.7).' },
      { cat: 'k4', de: 'Quellendichte (koordinatenfreie div)', tr: 'Koordinatsız Diverjans (Kaynak Yoğunluğu)', note: 'div F(x₀) = lim<sub>r→0</sub> (1/|B_r|) ∮<sub>∂B_r</sub> F·ν ds; akının alan başına limiti.' },
      { cat: 'k4', de: 'Wirbeldichte (koordinatenfreie rot)', tr: 'Koordinatsız Rotasyon (Girdap Yoğunluğu)', note: 'rot F(x₀) = lim<sub>r→0</sub> (1/|B_r|) ∮<sub>∂B_r</sub> F·dx; sirkülasyonun alan başına limiti.' },
      { cat: 'k4', de: 'Planimeter-Formel', tr: 'Planimetre Alan Formülü', note: '|D| = ½ ∮<sub>∂D</sub> (x dy − y dx) = ½ ∫_a^b det(γ(t) | γ̇(t)) dt (Bsp 4.8).' },
      { cat: 'k4', de: 'Ellipsenfläche |E| = πab', tr: 'Elips Alanı (Planimetre Uygulaması)', note: 'γ(t) = (a cos t, b sin t) ⇒ det(γ|γ̇) = ab(cos²t+sin²t) = ab ⇒ |E| = ½·2πab = πab (Bsp 4.8).' },
      { cat: 'k4', de: 'Innere Schnittkanten (Auslöschung)', tr: 'İç Kesim Kenarlarının Birbirini Götürmesi', note: 'Bitişik iki Normalbereich yapıştırıldığında ortak kenar zıt yönlerde iki kez geçilip sıfırlanır (S. 32).' },
      { cat: 'k4', de: 'Einfach zusammenhängend in ℝ² (Def 4.9)', tr: 'Düzlemde Basit Bağlantılılık', note: 'İçindeki her kapalı eğrinin çevrelediği bölgenin tamamı yine Ω içinde kalır (delik yoktur!).' },
      { cat: 'k4', de: '2. Hauptsatz in der Ebene (Satz 4.10)', tr: 'Düzlemde 2. Temel Teorem', note: 'Basit bağlantılı Ω ⊂ ℝ²\'de F ∈ C¹ konservatif ⇔ rot F = 0 (Stokes ile doğrudan kanıt!).' },

      // Kap 7: Folgen & Reihen (22)
      { cat: 'k7', de: 'Funktionenfolge (f_n)', tr: 'Fonksiyon Dizisi', note: 'Her n ∈ ℕ için I → ℂ (veya ℝ) tanımlı fonksiyonlar dizisi (Kap 7.1).' },
      { cat: 'k7', de: 'Punktweise Konvergenz', tr: 'Noktasal Yakınsaklık', note: 'Her sabit x ∈ I için lim<sub>n→∞</sub> f_n(x) = f(x); N(ε, x) noktaya bağlıdır (Def 7.1).' },
      { cat: 'k7', de: 'Gleichmäßige Konvergenz', tr: 'Düzgün (Tekdüze) Yakınsaklık', note: 'sup<sub>x∈I</sub> |f_n(x) − f(x)| → 0; N(ε) tüm x\'ler için ORTAKTIR (Def 7.1).' },
      { cat: 'k7', de: 'ε-Schlauch (ε-Streifen)', tr: 'ε-Tüpü (ε-Şeridi)', note: 'f(x) − ε ile f(x) + ε arasındaki bant; düzgün yakınsaklıkta n ≥ N için tüm grafik tüpün içine girer!' },
      { cat: 'k7', de: 'Gegenbeispiel f_n(x) = xⁿ auf [0,1]', tr: 'Klasik Karşı Örnek xⁿ', note: 'Noktasal limiti x<1 için 0, x=1 için 1 (süreksiz!) ⇒ sup|f_n−f| = 1, düzgün DEĞİL (Bsp 7.2).' },
      { cat: 'k7', de: 'Cauchy-Kriterium (gleichmäßig)', tr: 'Düzgün Cauchy Kriteri', note: 'f_n düzgün yakınsak ⇔ ∀ε>0 ∃N: m,n≥N ⇒ sup|f_m − f_n| < ε; limiti bilmeden test! (Lemma 7.3).' },
      { cat: 'k7', de: 'Stetigkeit der Grenzfunktion', tr: 'Limit Fonksiyonun Sürekliliği', note: 'Sürekli f_n dizisi f\'ye düzgün yakınsarsa f de süreklidir (ε/3 ispatı, Satz 7.4).' },
      { cat: 'k7', de: 'ε/3-Argument', tr: 'Üçgen Eşitsizliği ε/3 İspatı', note: '|f(x)−f(x₀)| ≤ |f(x)−f_N(x)| + |f_N(x)−f_N(x₀)| + |f_N(x₀)−f(x₀)| < ε/3 + ε/3 + ε/3 = ε.' },
      { cat: 'k7', de: 'Vertauschbarkeit Limes &amp; Integral', tr: 'Limit ve İntegralin Yer Değiştirmesi', note: '[a,b]\'de f_n → f düzgün ⇒ lim ∫_a^b f_n = ∫_a^b f (Satz 7.6; noktasal yetmez!).' },
      { cat: 'k7', de: 'Vertauschbarkeit Limes &amp; Ableitung', tr: 'Limit ve Türevin Yer Değiştirmesi', note: 'f_n′ → g düzgün VE bir x₀\'da f_n(x₀) yakınsak ⇒ f′ = g (Satz 7.8; f_n düzgün yetmez!).' },
      { cat: 'k7', de: 'Funktionenreihe ∑ f_k(x)', tr: 'Fonksiyon Serisi', note: 'S_N(x) = ∑ₖ₌₀^N f_k(x) kısmi toplamlar dizisinin yakınsaklığıyla tanımlanır (Kap 7.3).' },
      { cat: 'k7', de: 'Weierstraßscher M-Test', tr: 'Weierstrass Majorant (M) Testi', note: '|f_k(x)| ≤ M_k (x-bağımsız) ve ∑ M_k < ∞ ⇒ ∑ f_k(x) mutlak ve düzgün yakınsaktır (Satz 7.9).' },
      { cat: 'k7', de: 'Potenzreihe ∑ a_k(z − z₀)^k', tr: 'Kuvvet Serisi', note: 'z₀ merkezli kuvvet serisi; |z−z₀| ≤ r < R disklerinde düzgün yakınsak ve C^∞ (Satz 7.10).' },
      { cat: 'k7', de: 'Konvergenzradius R', tr: 'Yakınsama Yarıçapı R', note: '|z−z₀| < R içinde yakınsak, |z−z₀| > R dışında ıraksak; sınır |z−z₀| = R ayrı incelenir!' },
      { cat: 'k7', de: 'Cauchy-Hadamard-Formel', tr: 'Cauchy–Hadamard Formülü', note: 'R = 1 / lim sup<sub>k→∞</sub> |a_k|^(1/k) (1/0 = ∞, 1/∞ = 0 konvansiyonuyla).' },
      { cat: 'k7', de: 'Supremumsnorm ‖f‖_sup', tr: 'Supremum (Düzgünlük) Normu', note: '‖f‖_sup = sup<sub>x∈I</sub> |f(x)|; f_n → f düzgün ⇔ ‖f_n − f‖_sup → 0 (Kap 7.4).' },
      { cat: 'k7', de: 'Normierter Vektorraum (V, ‖·‖)', tr: 'Normlu Vektör Uzayı', note: 'Pozitif kesinlik, mutlak homojenlik ‖λf‖=|λ|‖f‖ ve üçgen eşitsizliği sağlayan uzay.' },
      { cat: 'k7', de: 'Banachraum C⁰([a,b]; ℂ)', tr: 'Banach (Tam Normlu) Uzay C⁰', note: 'Her Cauchy dizisinin yine uzay içinde yakınsadığı tam normlu uzay (Satz 7.11).' },
      { cat: 'k7', de: 'C^k-Norm ‖f‖<sub>C^k</sub>', tr: 'C^k Normu', note: '‖f‖<sub>C^k</sub> = ∑ⱼ₌₀^k ‖f^(j)‖_sup; C^k([a,b]) uzayını tam (Banach) yapar (Satz 7.11).' },
      { cat: 'k7', de: 'Konvergenz im quadratischen Mittel (L²)', tr: 'Karesel Ortalama (L²) Yakınsaklık', note: '‖f_n − f‖₂ = (∫ |f_n − f|² dx)^(1/2) → 0; düzgün yakınsaklıktan zayıftır (Kap 7.5).' },
      { cat: 'k7', de: 'Hermitesches Skalarprodukt ⟨f, g⟩', tr: 'Hermitik İç Çarpım', note: '⟨f, g⟩ = (1/2π)∫ f(x)·ḡ(x) dx; ikinci argümanda eşlenik-doğrusal, Cauchy-Schwarz sağlar.' },
      { cat: 'k7', de: 'Halbnorm &amp; Hilbertraum L²', tr: 'Yarı Norm &amp; Hilbert Uzayı L²', note: 'Sürekli olmayanlarda ∫|f|²=0 olsa bile tek tek noktalarda f(x)≠0 olabilir (Bem 7.14)!' },

      // Kap 8: Fourierreihen (20)
      { cat: 'k8', de: '2π-periodische Funktion', tr: '2π-Periyodik Fonksiyon', note: 'Her x ∈ ℝ için f(x + 2π) = f(x); genel T-periyot x̃ = (2π/T)x ölçeklemesiyle 2π\'ye iner (Kap 8.1).' },
      { cat: 'k8', de: 'Orthonormalsystem (ONS) ê_k(x) = e^(ikx)', tr: 'Ortonormal Sistem', note: '⟨ê_k, ê_m⟩ = (1/2π)∫_0<sup>2π</sup> e^(i(k−m)x) dx = δₖₘ (Lemma 8.1).' },
      { cat: 'k8', de: 'Trigonometrisches Polynom T_N f(x)', tr: 'N-inci Derece Fourier Polinomu', note: 'T_N f(x) = ∑<sub>k=−N</sub>^N c_k e^(ikx) = a₀/2 + ∑ₖ₌₁^N (a_k cos kx + b_k sin kx) (Def 8.2).' },
      { cat: 'k8', de: 'Komplexe Fourierkoeffizienten c_k', tr: 'Kompleks Fourier Katsayıları', note: 'c_k = ⟨f, ê_k⟩ = (1/2π)∫_δ<sup>δ+2π</sup> f(x)e^(−ikx) dx (Def 8.2, Bem 8.3).' },
      { cat: 'k8', de: 'Reelle Fourierkoeffizienten a_k, b_k', tr: 'Reel Fourier Katsayıları', note: 'a_k = (1/π)∫ f(x)cos(kx)dx, b_k = (1/π)∫ f(x)sin(kx)dx; c_k = ½(a_k − ib_k), c₀ = a₀/2 (Lemma 8.4).' },
      { cat: 'k8', de: 'Konjugierte Symmetrie c_k = c̄₋ₖ', tr: 'Eşlenik Simetri (Reel f)', note: 'f reel değerli ise c_k = c̄₋ₖ ve a_k, b_k ∈ ℝ olur (Lemma 8.6 (i)).' },
      { cat: 'k8', de: 'Gerade / Ungerade Symmetrie', tr: 'Çift / Tek Fonksiyon Simetrisi', note: 'f çift ⇒ b_k = 0 (saf kosinüs); f tek ⇒ a_k = 0 (saf sinüs) (Lemma 8.6 (ii)–(iii)).' },
      { cat: 'k8', de: 'Verschiebungssatz (Fourier)', tr: 'Fourier Öteleme Kuralı', note: 'g(x) = f(x + τ) için c_k(g) = e^(iτk)·c_k(f); genlik |c_k| değişmez (Lemma 8.6 (iv)).' },
      { cat: 'k8', de: 'Ableitungssatz (Fourier)', tr: 'Fourier Türev Kuralı', note: 'Sürekli periyodik, parçalı C¹ f için c_k(f′) = i·k·c_k(f) (Lemma 8.6 (v)).' },
      { cat: 'k8', de: 'Formale Fourierreihe Tf', tr: 'Biçimsel Fourier Serisi', note: 'Henüz yakınsaklığı kanıtlanmamış ∑<sub>k=−∞</sub>^∞ c_k e^(ikx) gösterimi (Def 8.7).' },
      { cat: 'k8', de: 'Sägezahnfunktion (π−x)/2', tr: 'Testere Dişi Fonksiyonu', note: '(0,2π)\'de (π−x)/2, f(0)=0 ⇒ Tf(x) = ∑ₖ₌₁^∞ sin(kx)/k; [δ, 2π−δ]\'de düzgün yakınsak (Kap 8.2).' },
      { cat: 'k8', de: 'Integral des Sägezahns (π−x)²/4', tr: 'Parabolik Fourier Açılımı (Lemma 8.9)', note: '(π−x)²/4 = π²/12 + ∑ₖ₌₁^∞ cos(kx)/k²; M-Test ile [0,2π]\'de düzgün yakınsak!' },
      { cat: 'k8', de: 'L²-Bestapproximation', tr: 'L² En İyi Yaklaşım Özelliği', note: 'T_N f, tüm N. derece trigonometrik polinomlar arasında ‖f − P‖₂ hatasını minimize eder (Lemma 8.11).' },
      { cat: 'k8', de: 'Besselsche Ungleichung', tr: 'Bessel Eşitsizliği', note: '∑<sub>k=−∞</sub>^∞ |c_k|² ≤ ‖f‖₂²; doğrudan sonuç: lim<sub>|k|→∞</sub> c_k = 0 (Riemann–Lebesgue, Lemma 8.11).' },
      { cat: 'k8', de: 'Parseval-Identität (Satz 8.13)', tr: 'Parseval Özdeşliği', note: '∑<sub>k=−∞</sub>^∞ |c_k|² = (1/2π)∫_0<sup>2π</sup>|f|²dx; reelde a₀²/2 + ∑(a_k²+b_k²) = (1/π)∫|f|²dx (Bem 8.14).' },
      { cat: 'k8', de: 'Periodische Faltung (D_N * f)', tr: 'Periyodik Konvolüsyon', note: 'T_N f(x) = (1/2π)∫_0<sup>2π</sup> D_N(y)·f(x−y) dy; kısmi toplamı çekirdek integraline çevirir (Kap 8.5).' },
      { cat: 'k8', de: 'Dirichlet-Kern D_N(x)', tr: 'Dirichlet Çekirdeği', note: 'D_N(x) = ∑<sub>|k|≤N</sub> e^(ikx) = sin((N+½)x)/sin(x/2); D_N(0) = 2N+1, çift, (1/2π)∫ D_N = 1 (Lemma 8.19).' },
      { cat: 'k8', de: 'Divergenz von ∫ |D_N(x)| dx', tr: 'Dirichlet L¹ Normunun Iraksaması', note: '(1/2π)∫ |D_N(x)|dx → ∞ (logaritmik); bu yüzden sadece süreklilik noktasal yakınsaklığa yetmez (Bem 8.20, 8.24).' },
      { cat: 'k8', de: 'Punktweise Konvergenz &amp; Sprungmittel', tr: 'Noktasal Yakınsaklık &amp; Sıçrama Ortalaması', note: 'Parçalı C¹ f için lim T_N f(x) = ½(f(x⁺) + f(x⁻)) (Satz 8.21, Bem 8.22).' },
      { cat: 'k8', de: 'Gleichmäßige Fourier-Konvergenz (8.25–26)', tr: 'Düzgün Fourier Yakınsaklığı &amp; C^m Kriteri', note: 'Sürekli (f(0)=f(2π)!) + parçalı C¹ ⇒ düzgün yakınsak (Satz 8.25); ∑|k|^m|c_k|<∞ ⇒ C^m (Satz 8.26).' },

      // Kap 9: Stochastik (27)
      { cat: 'k9', de: 'Stichprobenraum Ω', tr: 'Örneklem Uzayı', note: 'Rastgele deneyin tüm olası sonuçlarının kümesi Ω (Kap 9.1).' },
      { cat: 'k9', de: 'Ereignis A ⊂ Ω', tr: 'Olay', note: 'Örneklem uzayının ölçülebilir (ℰ içindeki) bir alt kümesi.' },
      { cat: 'k9', de: 'σ-Algebra ℰ', tr: 'Sigma-Cebir', note: 'Ω ∈ ℰ, tümleyene (A^c) ve sayılabilir birleşimlere (⋃ A_k) kapalı olay sistemi (Def 9.1).' },
      { cat: 'k9', de: 'Wahrscheinlichkeitsmaß ℙ', tr: 'Olasılık Ölçüsü (Kolmogorov Aksiyomları)', note: 'ℙ(A) ≥ 0, ℙ(Ω) = 1 ve ayrık dizilerde σ-Additivität: ℙ(⋃ A_k) = ∑ ℙ(A_k) (Def 9.3).' },
      { cat: 'k9', de: 'Stetigkeit von ℙ (Satz 9.4)', tr: 'Olasılık Ölçüsünün Sürekliliği', note: 'Artan A_n ↑ A için ℙ(A_n) → ℙ(A); azalan B_n ↓ B için ℙ(B_n) → ℙ(B).' },
      { cat: 'k9', de: 'Laplace-Raum', tr: 'Laplace (Eşit Olasılıklı) Uzay', note: 'Sonlu Ω\'da her sonucun olasılığı 1/|Ω| ⇒ ℙ(A) = |A|/|Ω| (Kap 9.1).' },
      { cat: 'k9', de: 'Die 4 Urnenmodelle', tr: 'Dört Küp (Torba) Çekim Modeli', note: 'n^k (mZ,mR), n!/(n−k)! (oZ,mR), C(n,k) (oZ,oR), C(n+k−1,k) (mZ,oR — biyeksiyon ω̃ᵢ=ωᵢ+i−1).' },
      { cat: 'k9', de: 'Bernoulli-Experiment', tr: 'Bernoulli Deneyi', note: 'p başarı olasılıklı n bağımsız deneme: ℙⁿ(A_k) = C(n,k)·p^k·(1−p)^(n−k).' },
      { cat: 'k9', de: 'Wahrscheinlichkeitsdichte ρ / f_X', tr: 'Olasılık Yoğunluk Fonksiyonu', note: 'f_X ≥ 0 ve ∫<sub>−∞</sub>^∞ f_X(x) dx = 1; olasılık eğri altındaki alandır (Def 9.24).' },
      { cat: 'k9', de: 'Borel-Algebra ℬ', tr: 'Borel σ-Cebiri', note: 'ℝⁿ\'deki tüm açık kümelerin ürettiği en küçük σ-cebir; sürekli olasılıkların doğal alanı.' },
      { cat: 'k9', de: 'Bedingte Wahrscheinlichkeit ℙ(A|B)', tr: 'Koşullu Olasılık', note: 'ℙ(B) > 0 iken ℙ(A|B) = ℙ(A ∩ B) / ℙ(B); B gerçekleştiğinde A\'nın olasılığı (Def 9.9).' },
      { cat: 'k9', de: 'Stochastische Unabhängigkeit', tr: 'Stokastik Bağımsızlık', note: 'ℙ(A∩B) = ℙ(A)·ℙ(B); n olayda TÜM alt aile çarpımları tutmalıdır (Def 9.10, Def 9.13).' },
      { cat: 'k9', de: 'Gesetz der totalen Wahrscheinlichkeit', tr: 'Toplam Olasılık Yasası', note: 'Ω = ⋃ A_k (ayrık) ise ℙ(B) = ∑ ℙ(B|A_k)·ℙ(A_k) (Satz 9.14).' },
      { cat: 'k9', de: 'Formel von Bayes', tr: 'Bayes Teoremi', note: 'ℙ(A_k|B) = ℙ(B|A_k)ℙ(A_k) / ∑_j ℙ(B|A_j)ℙ(A_j); neden–sonuç olasılığını tersine çevirir (S. 87).' },
      { cat: 'k9', de: 'Zufallsvariable X: Ω → ℝ', tr: 'Rastgele Değişken', note: 'Her {X ≤ x} kümesi ℰ içinde (ölçülebilir) olan fonksiyon (Def 9.16).' },
      { cat: 'k9', de: 'Verteilungsfunktion F_X(x)', tr: 'Dağılım Fonksiyonu (CDF)', note: 'F_X(x) = ℙ(X ≤ x); monoton artan, sağdan sürekli, lim<sub>−∞</sub>=0, lim<sub>+∞</sub>=1 (Lemma 9.19).' },
      { cat: 'k9', de: 'Binomialverteilung b<sub>n,p</sub>', tr: 'Binom Dağılımı', note: 'p_k = C(n,k)p^k(1−p)^(n−k); 𝔼(X) = np, Var(X) = np(1−p) (Bsp 9.21).' },
      { cat: 'k9', de: 'Poisson-Verteilung P_λ', tr: 'Poisson Dağılımı (Nadir Olay Limiti)', note: 'p_k = (λ^k/k!)e^(−λ); n→∞, np=λ iken Binomun limiti; 𝔼 = Var = λ (Bsp 9.22, 9.28, 9.33).' },
      { cat: 'k9', de: 'Hypergeometrische Verteilung', tr: 'Hipergeometrik Dağılım (Geri Koymasız)', note: 'p_k = C(M,k)·C(N−M, n−k) / C(N, n); Lotto 6 aus 49 modeli (Bsp 9.6, Bsp 9.23).' },
      { cat: 'k9', de: 'Normalverteilung N(μ, σ²)', tr: 'Normal (Gauss) Dağılımı', note: 'f(x) = (1/(√(2π)σ))·e^(−(x−μ)²/(2σ²)); 𝔼 = μ, Var = σ² (Bsp 9.27, 9.29, 9.34).' },
      { cat: 'k9', de: 'Erwartungswert 𝔼(X)', tr: 'Beklenen Değer (Ortalama)', note: 'Diskret ∑ x_k ℙ(X=x_k), sürekli ∫ x f_X(x) dx; doğrusal operatör 𝔼(aX+bY)=a𝔼(X)+b𝔼(Y) (Lemma 9.30).' },
      { cat: 'k9', de: 'Varianz Var(X) &amp; Verschiebungssatz', tr: 'Varyans &amp; Öteleme (Kısa) Formülü', note: 'Var(X) = 𝔼((X−μ)²) = 𝔼(X²) − 𝔼(X)²; Var(cX+d) = c²Var(X) (Def 9.32, Lemma 9.35).' },
      { cat: 'k9', de: 'Tschebyschew-Ungleichung', tr: 'Çebişev Eşitsizliği', note: 'ℙ(|X − μ| ≥ λ) ≤ Var(X) / λ²; her dağılım için geçerli, λ ≤ σ iken önemsiz (≥1) (Satz 9.37).' },
      { cat: 'k9', de: 'Kovarianz Cov(X, Y)', tr: 'Kovaryans', note: 'Cov(X,Y) = 𝔼(XY) − 𝔼(X)𝔼(Y); Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y) (Bem 9.36).' },
      { cat: 'k9', de: 'Unkorreliert vs. Unabhängig', tr: 'Korelasyonsuzluk vs. Bağımsızlık', note: 'Bağımsız ⇒ Cov=0 (unkorreliert), ama TERSİ YANLIŞTIR! (Bsp 9.42: Ω={1,2,3} karşı örneği!).' },
      { cat: 'k9', de: 'Randdichte f_X(x) = ∫ f<sub>X,Y</sub>(x,y) dy', tr: 'Marjinal (Kenar) Yoğunluk', note: 'Ortak 2D yoğunluktan diğer değişkeni −∞..∞ integre ederek elde edilen tekil yoğunluk (Satz 9.45).' },
      { cat: 'k9', de: 'Korrelierte 2D-Normalverteilung (Bsp 9.48)', tr: 'Korelasyonlu 2B Normal Dağılım', note: '0 ≤ ρ < 1 için f_X, f_Y hep N(0,1) kalır; bağımsızlık YALNIZ ρ = 0 iken sağlanır!' },
    ];

    if (fcMount) {
      let deck = TERMS.slice();
      let idx = 0;
      let flipped = false;
      const known = new Set();
      const review = new Set();

      fcMount.innerHTML = `
        <div class="controls-row" style="justify-content:space-between">
          <div style="display:flex;gap:6px;flex-wrap:wrap" id="fcCatBtns">
            <button type="button" class="scenario-btn active" data-fccat="all">Tümü (${TERMS.length})</button>
            ${Object.keys(CATS).map((k) => `<button type="button" class="scenario-btn" data-fccat="${k}">${CATS[k]}</button>`).join('')}
          </div>
          <div style="font-size:13px;font-weight:700;color:var(--rwth-blue)" id="fcStats"></div>
        </div>
        <div class="flashcard-wrap">
          <div class="flashcard" id="fcCard" tabindex="0" title="Çevirmek için tıkla">
            <div class="flashcard-inner">
              <div class="flashcard-front">
                <div class="fc-badge" id="fcBadge"></div>
                <div class="fc-front" id="fcFront"></div>
                <div class="fc-hint">Çevirmek için karta tıkla (veya Space / Enter tuşuna bas)</div>
              </div>
              <div class="flashcard-back" id="fcBack"></div>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px">
          <button type="button" class="btn" id="fcPrev">◀ Önceki</button>
          <button type="button" class="btn primary" id="fcFlip">Çevir</button>
          <button type="button" class="btn" id="fcNext">Sonraki ▶</button>
          <button type="button" class="btn" id="fcShuffle">Karıştır</button>
          <button type="button" class="btn" id="fcKnow" style="border-color:var(--accent-green);color:var(--accent-green)">Bildim ✓</button>
          <button type="button" class="btn" id="fcRetry" style="border-color:var(--accent-amber);color:var(--accent-amber)">Tekrar Et ↻</button>
        </div>
      `;

      const cardEl = document.getElementById('fcCard');
      const badgeEl = document.getElementById('fcBadge');
      const frontEl = document.getElementById('fcFront');
      const backEl = document.getElementById('fcBack');
      const statsEl = document.getElementById('fcStats');

      function renderFC() {
        if (!deck.length) return;
        const it = deck[idx];
        cardEl.classList.toggle('flipped', flipped);
        badgeEl.textContent = CATS[it.cat] || it.cat;
        frontEl.innerHTML = it.de;
        backEl.innerHTML = `
          <div class="fc-badge">${CATS[it.cat] || it.cat}</div>
          <div style="font-size:17px;font-weight:800;color:var(--rwth-blue);margin-top:4px">DE · ${it.de}</div>
          <div style="font-size:17px;font-weight:800;color:var(--accent-green)">TR · ${it.tr}</div>
          <div style="font-size:13.8px;color:var(--text);line-height:1.5">${it.note}</div>
        `;
        statsEl.textContent = `Kart ${idx + 1}/${deck.length} • ✓ Bildim: ${known.size} • ↻ Tekrar: ${review.size}`;
      }

      function rebuildDeck(cat) {
        deck = TERMS.filter((t) => cat === 'all' || t.cat === cat);
        idx = 0;
        flipped = false;
        renderFC();
      }

      cardEl.addEventListener('click', () => { flipped = !flipped; renderFC(); });
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          flipped = !flipped;
          renderFC();
        }
      });
      document.getElementById('fcFlip').addEventListener('click', () => { flipped = !flipped; renderFC(); });
      document.getElementById('fcPrev').addEventListener('click', () => {
        idx = (idx - 1 + deck.length) % deck.length; flipped = false; renderFC();
      });
      document.getElementById('fcNext').addEventListener('click', () => {
        idx = (idx + 1) % deck.length; flipped = false; renderFC();
      });
      document.getElementById('fcShuffle').addEventListener('click', () => {
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        idx = 0; flipped = false; renderFC();
      });
      document.getElementById('fcKnow').addEventListener('click', () => {
        const it = deck[idx];
        known.add(it.de);
        review.delete(it.de);
        idx = (idx + 1) % deck.length;
        flipped = false;
        renderFC();
      });
      document.getElementById('fcRetry').addEventListener('click', () => {
        const it = deck[idx];
        review.add(it.de);
        known.delete(it.de);
        idx = (idx + 1) % deck.length;
        flipped = false;
        renderFC();
      });
      fcMount.querySelectorAll('.scenario-btn[data-fccat]').forEach((b) => {
        b.addEventListener('click', () => {
          fcMount.querySelectorAll('.scenario-btn[data-fccat]').forEach((x) => x.classList.toggle('active', x === b));
          rebuildDeck(b.dataset.fccat);
        });
      });

      renderFC();
    }

    if (glMount) {
      glMount.innerHTML = `
        <div class="controls-row">
          <input type="search" id="glossSearch" class="sidebar-search" style="margin:0;max-width:340px" placeholder="Almanca veya Türkçe terim ara..." />
          <div style="display:flex;gap:6px;flex-wrap:wrap" id="glossCatBtns">
            <button type="button" class="scenario-btn active" data-gcat="all">Tümü (${TERMS.length})</button>
            ${Object.keys(CATS).map((k) => `<button type="button" class="scenario-btn" data-gcat="${k}">${CATS[k]}</button>`).join('')}
          </div>
          <span id="glossCount" class="badge"></span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th style="width:28%">Almanca Terim / Sembol</th>
                <th style="width:23%">Türkçe Karşılığı</th>
                <th style="width:17%">Bölüm</th>
                <th style="width:32%">Sınavda Anlamı &amp; Formül İpucu</th>
              </tr>
            </thead>
            <tbody id="glossTbody"></tbody>
          </table>
        </div>
      `;

      const search = document.getElementById('glossSearch');
      const tbody = document.getElementById('glossTbody');
      const cntEl = document.getElementById('glossCount');
      let gCat = 'all';

      function renderTable() {
        const q = normTr((search.value || '').trim());
        const rows = TERMS.filter((t) => {
          if (gCat !== 'all' && t.cat !== gCat) return false;
          if (!q) return true;
          return normTr(t.de + ' ' + t.tr + ' ' + t.note).includes(q);
        });
        cntEl.textContent = `${rows.length} terim`;
        tbody.innerHTML = rows.length
          ? rows.map((t) => `
            <tr>
              <td><strong>${t.de}</strong></td>
              <td><strong style="color:var(--rwth-blue)">${t.tr}</strong></td>
              <td><span class="badge">${CATS[t.cat]}</span></td>
              <td style="font-size:13.2px">${t.note}</td>
            </tr>
          `).join('')
          : '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:16px">Eşleşen terim bulunamadı.</td></tr>';
      }

      search.addEventListener('input', renderTable);
      glMount.querySelectorAll('.scenario-btn[data-gcat]').forEach((b) => {
        b.addEventListener('click', () => {
          gCat = b.dataset.gcat;
          glMount.querySelectorAll('.scenario-btn[data-gcat]').forEach((x) => x.classList.toggle('active', x === b));
          renderTable();
        });
      });

      renderTable();
    }
  }

  /* ---------- 9. LAB 1: 2D VECTOR FIELD, DIV & ROT (#lab-hm3-vecfield) ---------- */
  function initLabVecField() {
    const mount = document.getElementById('lab-hm3-vecfield');
    if (!mount) return;

    let preset = 'source';
    let x0 = 1.0;
    let y0 = 0.6;

    const FIELDS = {
      source: {
        name: 'Kaynak: F(x,y) = (x, y)',
        evalF: (x, y) => [x, y],
        div: () => 2,
        rot: () => 0,
        cons: true,
        consText: '✓ Konservativ (φ = ½(x² + y²), ℝ² basit bağlantılı)',
        note: 'Her noktada dışa doğru akış: div F = 2 > 0 (sabit kaynak), rot F = 0 (girdap yok).',
      },
      vortex: {
        name: 'Döngü: F(x,y) = (−y, x)',
        evalF: (x, y) => [-y, x],
        div: () => 0,
        rot: () => 2,
        cons: false,
        consText: '✗ Konservativ DEĞİL (rot F = 2 ≠ 0)',
        note: 'Sıkıştırılamaz saf dönme: div F = 0, rot F = 2 > 0 (her yerde saat yönü tersine girdap).',
      },
      coulomb: {
        name: 'Radyal Coulomb: F = r⁻² ê_r',
        evalF: (x, y) => {
          const r2 = x * x + y * y;
          if (r2 < 0.04) return [0, 0];
          const r3 = Math.pow(r2, 1.5);
          return [x / r3, y / r3];
        },
        div: (x, y) => {
          const r2 = x * x + y * y;
          if (r2 < 0.04) return NaN;
          return -1 / Math.pow(r2, 1.5);
        },
        rot: () => 0,
        cons: true,
        consText: '✓ Konservativ (Satz 1.10: φ(x) = −1/r on ℝⁿ∖{0})',
        note: '3B uzayda (n=3, Bsp 1.14) div₃D(r⁻²ê_r) = 0 harmoniktir; 2B kesitte (n=2) div₂D = −1/r³ olur, rot = 0 kalır!',
      },
      bsp212: {
        name: 'Bsp 2.12: F = (−y, x)/(x²+y²)',
        evalF: (x, y) => {
          const r2 = x * x + y * y;
          if (r2 < 0.04) return [0, 0];
          return [-y / r2, x / r2];
        },
        div: () => 0,
        rot: () => 0,
        cons: false,
        consText: 'TUZAK! rot F = 0 ama ℝ²∖{0}\'da Konservativ DEĞİL (∮ = 2π)!',
        note: 'Orijin hariç her yerde div F = 0 ve rot F = 0 olmasına karşın (0,0) deliği yüzünden global potansiyel yoktur!',
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 1: 2D Vektör Alanı, Diverjans &amp; Rotasyon Gezgini (Kap 1–2)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">4 temel HÖMA 3 alanı • Prob noktası (x₀, y₀) üzerinde anlık div, rot ve konservatiflik testi</div>
          </div>
          <span class="slide-badge">LAB 1</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-vf="source">Kaynak (x, y)</button>
          <button type="button" class="lab-preset-btn" data-vf="vortex">Döngü (−y, x)</button>
          <button type="button" class="lab-preset-btn" data-vf="coulomb">Radyal Coulomb r⁻² ê_r</button>
          <button type="button" class="lab-preset-btn" data-vf="bsp212">Bsp 2.12 (−y, x)/(x²+y²)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>x₀ = <code id="vfXVal">1.0</code></span>
            <input type="range" id="vfX" min="-2" max="2" step="0.2" value="1" />
          </label>
          <label class="lab-slider-row">
            <span>y₀ = <code id="vfYVal">0.6</code></span>
            <input type="range" id="vfY" min="-2" max="2" step="0.2" value="0.6" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="vfSvg"></div>
        <div class="lab-readout" id="vfReadout"></div>
      </div>
    `;

    const xSl = document.getElementById('vfX');
    const ySl = document.getElementById('vfY');
    const xLbl = document.getElementById('vfXVal');
    const yLbl = document.getElementById('vfYVal');
    const svgEl = document.getElementById('vfSvg');
    const roEl = document.getElementById('vfReadout');

    function render() {
      const f = FIELDS[preset];
      xLbl.textContent = fmtNum(x0, 1);
      yLbl.textContent = fmtNum(y0, 1);

      const W = 560, H = 340;
      const cx = W / 2, cy = H / 2;
      const scale = 68;
      const mx = (x) => cx + x * scale;
      const my = (y) => cy - y * scale;

      let grid = '';
      for (let g = -3; g <= 3; g++) {
        const gx = mx(g);
        if (gx >= 24 && gx <= W - 24) {
          grid += `<line x1="${gx}" y1="16" x2="${gx}" y2="${H - 16}" stroke="var(--border)" stroke-width="1"/>`;
          if (g !== 0) grid += `<text x="${gx}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${g}</text>`;
        }
        const gy = my(g);
        if (gy >= 16 && gy <= H - 16) {
          grid += `<line x1="24" y1="${gy}" x2="${W - 24}" y2="${gy}" stroke="var(--border)" stroke-width="1"/>`;
          if (g !== 0) grid += `<text x="${cx - 8}" y="${gy + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${g}</text>`;
        }
      }

      let arrows = '';
      const step = 0.5;
      for (let gx = -3.0; gx <= 3.01; gx += step) {
        for (let gy = -2.0; gy <= 2.01; gy += step) {
          const r2 = gx * gx + gy * gy;
          if ((preset === 'coulomb' || preset === 'bsp212') && r2 < 0.2) continue;
          const [vx, vy] = f.evalF(gx, gy);
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-4) continue;
          const len = clamp(10 + 9 * Math.log1p(mag), 10, 25);
          const dx = (vx / mag) * len;
          const dy = -(vy / mag) * len;
          const x1 = mx(gx), y1 = my(gy);
          const x2 = x1 + dx, y2 = y1 + dy;
          const col = mag > 1.8 ? 'var(--accent-amber)' : 'var(--rwth-blue)';
          arrows += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="1.6" stroke-opacity="0.82" marker-end="url(#vfArr)"/>`;
        }
      }

      const [fx0, fy0] = f.evalF(x0, y0);
      const mag0 = Math.hypot(fx0, fy0);
      const pLen = mag0 > 1e-4 ? clamp(22 + 16 * Math.log1p(mag0), 20, 58) : 0;
      const px1 = mx(x0), py1 = my(y0);
      const px2 = mag0 > 1e-4 ? px1 + (fx0 / mag0) * pLen : px1;
      const py2 = mag0 > 1e-4 ? py1 - (fy0 / mag0) * pLen : py1;
      const singular = (preset === 'coulomb' || preset === 'bsp212');
      const r0 = Math.hypot(x0, y0);

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <defs>
            <marker id="vfArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)"/>
            </marker>
            <marker id="vfProbeArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-green)"/>
            </marker>
          </defs>
          ${grid}
          <line x1="24" y1="${cy}" x2="${W - 24}" y2="${cy}" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="var(--text)" stroke-width="1.4"/>
          <text x="${W - 26}" y="${cy - 6}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">x</text>
          <text x="${cx + 8}" y="26" font-size="11" font-weight="700" fill="var(--text)">y</text>
          ${arrows}
          ${singular ? `<circle cx="${cx}" cy="${cy}" r="7" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2"/><text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="10" font-weight="800" fill="var(--accent-red)">×</text>` : ''}
          ${pLen > 0 ? `<line x1="${px1.toFixed(1)}" y1="${py1.toFixed(1)}" x2="${px2.toFixed(1)}" y2="${py2.toFixed(1)}" stroke="var(--accent-green)" stroke-width="3.2" marker-end="url(#vfProbeArr)"/>` : ''}
          <circle cx="${px1.toFixed(1)}" cy="${py1.toFixed(1)}" r="5.5" fill="var(--accent-green)" stroke="var(--surface)" stroke-width="2"/>
          <text x="${(px1 + 8).toFixed(1)}" y="${(py1 - 8).toFixed(1)}" font-size="11" font-weight="800" fill="var(--accent-green)">(${fmtNum(x0, 1)}, ${fmtNum(y0, 1)})</text>
        </svg>
      `;

      const atOrigin = singular && r0 < 0.2;
      const divVal = atOrigin ? 'Tanımsız (tekillik!)' : fmtNum(f.div(x0, y0), 3);
      const rotVal = atOrigin ? 'Tanımsız (tekillik!)' : fmtNum(f.rot(x0, y0), 3);
      const vecTxt = atOrigin ? 'Tanımsız (r = 0)' : `(${fmtNum(fx0, 3)}, ${fmtNum(fy0, 3)}), |F| = ${fmtNum(mag0, 3)}`;
      const divExtra = preset === 'coulomb' ? ' [3D: div₃D = 0 ✓]' : '';

      roEl.innerHTML = `
        <div><strong>Alan:</strong> ${escHtml(f.name)} &nbsp;|&nbsp; <strong>F(x₀,y₀):</strong> ${vecTxt}</div>
        <div style="margin-top:4px"><strong>div F(x₀,y₀):</strong> ${divVal}${divExtra} &nbsp;|&nbsp; <strong>rot F(x₀,y₀):</strong> ${rotVal} &nbsp;|&nbsp; <strong>Durum:</strong> ${f.consText}</div>
        <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">${f.note}</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-vf]').forEach((b) => {
      b.addEventListener('click', () => {
        preset = b.dataset.vf;
        mount.querySelectorAll('.lab-preset-btn[data-vf]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    xSl.addEventListener('input', () => { x0 = parseFloat(xSl.value); render(); });
    ySl.addEventListener('input', () => { y0 = parseFloat(ySl.value); render(); });
    render();
  }

  /* ---------- 10. LAB 2: LINE INTEGRAL & PATH INDEPENDENCE (#lab-hm3-lineint) ---------- */
  function initLabLineInt() {
    const mount = document.getElementById('lab-hm3-lineint');
    if (!mount) return;

    let field = 'cons';
    let mode = 'open';
    let R = 1.2;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 2: Kurvenintegral, Yol Bağımsızlığı &amp; Bsp 2.12 Delik Etkisi</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Konservatif ∇(x²y + y²) vs delikli düzlem Bsp 2.12 (−y, x)/(x²+y²) karşılaştırması</div>
          </div>
          <span class="slide-badge">LAB 2</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-lif="cons">Konservatif: ∇(x²y + y²)</button>
          <button type="button" class="lab-preset-btn" data-lif="bsp212">Bsp 2.12: (−y, x)/(x²+y²)</button>
          <span style="width:1px;height:24px;background:var(--border)"></span>
          <button type="button" class="lab-preset-btn active" data-lim="open">Açık Yollar: A(1,0) → B(0,1)</button>
          <button type="button" class="lab-preset-btn" data-lim="closed">Kapalı Çember K_R (Yarıçap R)</button>
        </div>
        <div class="lab-controls" id="liRadiusRow" style="display:none">
          <label class="lab-slider-row">
            <span>Çember Yarıçapı R = <code id="liRVal">1.20</code></span>
            <input type="range" id="liR" min="0.4" max="1.8" step="0.1" value="1.2" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="liSvg"></div>
        <div class="lab-readout" id="liReadout"></div>
      </div>
    `;

    const rRow = document.getElementById('liRadiusRow');
    const rSl = document.getElementById('liR');
    const rLbl = document.getElementById('liRVal');
    const svgEl = document.getElementById('liSvg');
    const roEl = document.getElementById('liReadout');

    function evalF(x, y) {
      if (field === 'cons') return [2 * x * y, x * x + 2 * y];
      const r2 = x * x + y * y;
      return r2 < 1e-6 ? [0, 0] : [-y / r2, x / r2];
    }

    function integratePath(posFn, velFn, t0, t1, N) {
      const steps = N || 400;
      const dt = (t1 - t0) / steps;
      let sum = 0;
      for (let i = 0; i < steps; i++) {
        const tm = t0 + (i + 0.5) * dt;
        const [x, y] = posFn(tm);
        const [vx, vy] = velFn(tm);
        const [fx, fy] = evalF(x, y);
        sum += (fx * vx + fy * vy) * dt;
      }
      return sum;
    }

    function render() {
      rRow.style.display = mode === 'closed' ? 'flex' : 'none';
      rLbl.textContent = fmtNum(R, 2);

      const W = 560, H = 330;
      const cx = W / 2, cy = H / 2;
      const sc = 78;
      const mx = (x) => cx + x * sc;
      const my = (y) => cy - y * sc;

      let bgArrows = '';
      for (let gx = -2.5; gx <= 2.51; gx += 0.625) {
        for (let gy = -1.75; gy <= 1.76; gy += 0.58) {
          if (field === 'bsp212' && gx * gx + gy * gy < 0.16) continue;
          const [fx, fy] = evalF(gx, gy);
          const m = Math.hypot(fx, fy);
          if (m < 1e-4) continue;
          const len = clamp(9 + 6 * Math.log1p(m), 8, 19);
          const x1 = mx(gx), y1 = my(gy);
          const x2 = x1 + (fx / m) * len, y2 = y1 - (fy / m) * len;
          bgArrows += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--text-muted)" stroke-opacity="0.32" stroke-width="1.2" marker-end="url(#liBgArr)"/>`;
        }
      }

      let curves = '';
      let roHtml = '';

      if (mode === 'open') {
        // Path 1: Direct segment A(1,0) -> B(0,1)
        const p1 = (t) => [1 - t, t];
        const v1 = () => [-1, 1];
        const i1 = integratePath(p1, v1, 0, 1, 400);

        // Path 2: Quarter arc CCW in Q1: (cos t, sin t), t in [0, pi/2]
        const p2 = (t) => [Math.cos(t), Math.sin(t)];
        const v2 = (t) => [-Math.sin(t), Math.cos(t)];
        const i2 = integratePath(p2, v2, 0, Math.PI / 2, 400);

        // Path 3: 3/4 circle CW around origin: (cos t, sin t), t from 0 to -3pi/2
        const p3 = (t) => [Math.cos(t), Math.sin(t)];
        const v3 = (t) => [-Math.sin(t), Math.cos(t)];
        const i3 = integratePath(p3, v3, 0, -1.5 * Math.PI, 600);

        const mkCurve = (pFn, t0, t1, n) => {
          const xs = [], ys = [];
          for (let i = 0; i <= n; i++) {
            const [x, y] = pFn(t0 + (i / n) * (t1 - t0));
            xs.push(x); ys.push(y);
          }
          return makePolylinePoints(xs, ys, mx, my);
        };

        curves = `
          <polyline points="${mkCurve(p1, 0, 1, 40)}" fill="none" stroke="var(--rwth-blue)" stroke-width="3.2"/>
          <polyline points="${mkCurve(p2, 0, Math.PI / 2, 60)}" fill="none" stroke="var(--accent-cyan)" stroke-width="3.2" stroke-dasharray="7,4"/>
          <polyline points="${mkCurve(p3, 0, -1.5 * Math.PI, 120)}" fill="none" stroke="var(--accent-amber)" stroke-width="3.0" stroke-dasharray="4,3"/>
          <circle cx="${mx(1)}" cy="${my(0)}" r="6" fill="var(--accent-green)"/>
          <text x="${mx(1) + 9}" y="${my(0) + 4}" font-size="11.5" font-weight="800" fill="var(--accent-green)">A(1,0)</text>
          <circle cx="${mx(0)}" cy="${my(1)}" r="6" fill="var(--accent-red)"/>
          <text x="${mx(0) + 9}" y="${my(1) - 6}" font-size="11.5" font-weight="800" fill="var(--accent-red)">B(0,1)</text>
          <text x="${mx(0.42)}" y="${my(0.42) + 14}" font-size="11" font-weight="800" fill="var(--rwth-blue)">γ₁ (Doğru)</text>
          <text x="${mx(0.75) + 4}" y="${my(0.75) - 6}" font-size="11" font-weight="800" fill="var(--accent-cyan)">γ₂ (Q1 Yay)</text>
          <text x="${mx(-0.98) - 8}" y="${my(-0.98) + 12}" text-anchor="end" font-size="11" font-weight="800" fill="var(--accent-amber)">γ₃ (Orijin Etrafı CW)</text>
        `;

        if (field === 'cons') {
          roHtml = `
            <div><strong>1. Hauptsatz (h(x,y) = x²y + y²):</strong> h(B) − h(A) = h(0,1) − h(1,0) = 1 − 0 = <strong>+1.000</strong></div>
            <div style="margin-top:4px">∫<sub>γ₁</sub> = <strong>${fmtNum(i1, 3)}</strong> &nbsp;|&nbsp; ∫<sub>γ₂</sub> = <strong>${fmtNum(i2, 3)}</strong> &nbsp;|&nbsp; ∫<sub>γ₃</sub> = <strong>${fmtNum(i3, 3)}</strong> &nbsp;⇒&nbsp; <strong style="color:var(--accent-green)">3 yol da TAM EŞİT (Wegunabhängig ✓)!</strong></div>
          `;
        } else {
          roHtml = `
            <div><strong>Bsp 2.12 (ℝ²∖{0}, rot F = 0):</strong> γ₁ ve γ₂ homotopik (deliği sarmıyor), γ₃ deliğin diğer tarafından dolaşıyor!</div>
            <div style="margin-top:4px">∫<sub>γ₁</sub> = <strong>${fmtNum(i1, 3)}</strong> (+π/2) &nbsp;|&nbsp; ∫<sub>γ₂</sub> = <strong>${fmtNum(i2, 3)}</strong> (+π/2) &nbsp;|&nbsp; ∫<sub>γ₃</sub> = <strong>${fmtNum(i3, 3)}</strong> (−3π/2) &nbsp;⇒&nbsp; <strong style="color:var(--accent-red)">Fark = 2π ≈ 6.283 (Yola Bağımlı!)</strong></div>
          `;
        }
      } else {
        const pc = (t) => [R * Math.cos(t), R * Math.sin(t)];
        const vc = (t) => [-R * Math.sin(t), R * Math.cos(t)];
        const ic = integratePath(pc, vc, 0, 2 * Math.PI, 500);
        const rr = R * sc;
        const ax = mx(R), ay = my(0);
        curves = `
          <circle cx="${cx}" cy="${cy}" r="${rr.toFixed(1)}" fill="none" stroke="var(--rwth-blue)" stroke-width="3.4"/>
          <line x1="${ax}" y1="${ay + 8}" x2="${ax}" y2="${ay - 12}" stroke="var(--rwth-blue)" stroke-width="3" marker-end="url(#liPathArr)"/>
          <line x1="${cx}" y1="${cy}" x2="${mx(R * 0.707)}" y2="${my(R * 0.707)}" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="4,3"/>
          <text x="${mx(R * 0.36) + 8}" y="${my(R * 0.36) - 4}" font-size="11.5" font-weight="800" fill="var(--accent-cyan)">R = ${fmtNum(R, 2)}</text>
          <text x="${mx(R) + 8}" y="${my(0) - 10}" font-size="11.5" font-weight="800" fill="var(--rwth-blue)">K_R (CCW)</text>
        `;
        if (field === 'cons') {
          roHtml = `
            <div><strong>Kapalı Çember K_R (R = ${fmtNum(R, 2)}):</strong> ∮<sub>K_R</sub> ∇h·dx = <strong>${fmtNum(ic, 4)}</strong> &nbsp;⇒&nbsp; <strong style="color:var(--accent-green)">Her R &gt; 0 için TAM 0 (Konservatif ✓)</strong></div>
          `;
        } else {
          roHtml = `
            <div><strong>Kapalı Çember K_R (R = ${fmtNum(R, 2)}):</strong> ∮<sub>K_R</sub> F·dx = <strong>${fmtNum(ic, 4)}</strong> (Tam değer: <strong>2π ≈ 6.2832</strong>)</div>
            <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">Sürgüyü değiştirsen de sonuç R\'den bağımsız olarak hep 2π kalır (Satz 2.22 — homotopi değişmezliği: Rot F = 0 iken homotopik eğrilerde ∫_{γ₀} F·dx = ∫_{γ₁} F·dx — Homotopieinvarianz)!</div>
          `;
        }
      }

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <defs>
            <marker id="liBgArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--text-muted)"/>
            </marker>
            <marker id="liPathArr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6.5" markerHeight="6.5" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)"/>
            </marker>
          </defs>
          <line x1="24" y1="${cy}" x2="${W - 24}" y2="${cy}" stroke="var(--border)" stroke-width="1.3"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="var(--border)" stroke-width="1.3"/>
          ${bgArrows}
          ${field === 'bsp212' ? `<circle cx="${cx}" cy="${cy}" r="8" fill="var(--accent-red-bg)" stroke="var(--accent-red)" stroke-width="2"/><text x="${cx}" y="${cy + 3.5}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">×</text>` : ''}
          ${curves}
        </svg>
      `;
      roEl.innerHTML = roHtml;
    }

    mount.querySelectorAll('.lab-preset-btn[data-lif]').forEach((b) => {
      b.addEventListener('click', () => {
        field = b.dataset.lif;
        mount.querySelectorAll('.lab-preset-btn[data-lif]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    mount.querySelectorAll('.lab-preset-btn[data-lim]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.lim;
        mount.querySelectorAll('.lab-preset-btn[data-lim]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    rSl.addEventListener('input', () => { R = parseFloat(rSl.value); render(); });
    render();
  }

  /* ---------- 11. LAB 3: 2D NORMALBEREICH & FUBINI SLICER (#lab-hm3-normalbereich) ---------- */
  function initLabNormalbereich() {
    const mount = document.getElementById('lab-hm3-normalbereich');
    if (!mount) return;

    let reg = 'para';
    let typ = 'typ2'; // typ2 = dy dx (vertical strip), typ1 = dx dy (horizontal strip)
    let pos = 0.55;

    const REGIONS = {
      tri: {
        name: 'Üçgen: 0 ≤ y ≤ x ≤ 1',
        yLo: () => 0, yHi: (x) => x,
        xLo: (y) => y, xHi: () => 1,
        typ2Expr: '∫₀¹ ( ∫₀ˣ (x+y) dy ) dx',
        typ1Expr: '∫₀¹ ( ∫_y¹ (x+y) dx ) dy',
        areaTxt: '1/2 = 0.5000',
        intTxt: '1/2 = 0.5000',
        topLabel: 'y = x',
        botLabel: 'y = 0',
      },
      para: {
        name: 'Parabol–Doğru: x² ≤ y ≤ x',
        yLo: (x) => x * x, yHi: (x) => x,
        xLo: (y) => y, xHi: (y) => Math.sqrt(y),
        typ2Expr: '∫₀¹ ( ∫<sub>x²</sub>ˣ (x+y) dy ) dx',
        typ1Expr: '∫₀¹ ( ∫_y<sup>√y</sup> (x+y) dx ) dy',
        areaTxt: '1/6 ≈ 0.1667',
        intTxt: '3/20 = 0.1500',
        topLabel: 'y = x',
        botLabel: 'y = x² (x = √y)',
      },
      quad: {
        name: 'Çeyrek Daire: x² + y² ≤ 1 (x,y ≥ 0)',
        yLo: () => 0, yHi: (x) => Math.sqrt(Math.max(0, 1 - x * x)),
        xLo: () => 0, xHi: (y) => Math.sqrt(Math.max(0, 1 - y * y)),
        typ2Expr: '∫₀¹ ( ∫₀<sup>√(1−x²)</sup> (x+y) dy ) dx',
        typ1Expr: '∫₀¹ ( ∫₀<sup>√(1−y²)</sup> (x+y) dx ) dy',
        areaTxt: 'π/4 ≈ 0.7854',
        intTxt: '2/3 ≈ 0.6667',
        topLabel: 'x² + y² = 1',
        botLabel: 'y = 0',
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 3: 2D Normalbereich (Typ II dy dx ↔ Typ I dx dy) Dilimleyici (Kap 3.5)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Dilim sürgüsünü oynat; giriş–çıkış eğrilerinin Fubini sınırlarını nasıl kurduğunu anlık gör</div>
          </div>
          <span class="slide-badge">LAB 3</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn" data-nr="tri">Üçgen (0 ≤ y ≤ x ≤ 1)</button>
          <button type="button" class="lab-preset-btn active" data-nr="para">Parabol–Doğru (x² ≤ y ≤ x)</button>
          <button type="button" class="lab-preset-btn" data-nr="quad">Çeyrek Daire (x²+y² ≤ 1)</button>
          <span style="width:1px;height:24px;background:var(--border)"></span>
          <button type="button" class="lab-preset-btn active" data-nt="typ2">Typ II (dy dx • Dikey)</button>
          <button type="button" class="lab-preset-btn" data-nt="typ1">Typ I (dx dy • Yatay)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span id="nbSliceLbl">Dikey dilim x = <code>0.55</code></span>
            <input type="range" id="nbPos" min="0.05" max="0.95" step="0.02" value="0.55" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="nbSvg"></div>
        <div class="lab-readout" id="nbReadout"></div>
      </div>
    `;

    const posSl = document.getElementById('nbPos');
    const sliceLbl = document.getElementById('nbSliceLbl');
    const svgEl = document.getElementById('nbSvg');
    const roEl = document.getElementById('nbReadout');

    function render() {
      const r = REGIONS[reg];
      sliceLbl.innerHTML = typ === 'typ2'
        ? `Dikey dilim x = <code>${fmtNum(pos, 2)}</code>`
        : `Yatay dilim y = <code>${fmtNum(pos, 2)}</code>`;

      const W = 500, H = 310;
      const pL = 62, pB = 42, pT = 26, pR = 60;
      const side = Math.min(W - pL - pR, H - pT - pB);
      const ox = (W - side) / 2;
      const oy = H - pB;
      const mx = (x) => ox + x * side;
      const my = (y) => oy - y * side;

      // Build filled polygon of region D
      const pts = [];
      const N = 80;
      for (let i = 0; i <= N; i++) {
        const x = i / N;
        pts.push(`${mx(x).toFixed(1)},${my(r.yHi(x)).toFixed(1)}`);
      }
      for (let i = N; i >= 0; i--) {
        const x = i / N;
        pts.push(`${mx(x).toFixed(1)},${my(r.yLo(x)).toFixed(1)}`);
      }

      let sliceSvg = '';
      let boundTxt = '';
      let stripLen = 0;
      if (typ === 'typ2') {
        const lo = r.yLo(pos), hi = r.yHi(pos);
        stripLen = hi - lo;
        const sx = mx(pos);
        sliceSvg = `
          <rect x="${(sx - 5).toFixed(1)}" y="${my(hi).toFixed(1)}" width="10" height="${Math.max(1, my(lo) - my(hi)).toFixed(1)}" fill="var(--accent-amber)" fill-opacity="0.38" stroke="var(--accent-amber)" stroke-width="2"/>
          <circle cx="${sx.toFixed(1)}" cy="${my(lo).toFixed(1)}" r="4.5" fill="var(--accent-green)"/>
          <circle cx="${sx.toFixed(1)}" cy="${my(hi).toFixed(1)}" r="4.5" fill="var(--accent-red)"/>
          <text x="${(sx + 9).toFixed(1)}" y="${my(lo).toFixed(1)}" font-size="10.5" font-weight="800" fill="var(--accent-green)">y_alt = ${fmtNum(lo, 3)}</text>
          <text x="${(sx + 9).toFixed(1)}" y="${(my(hi) - 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="var(--accent-red)">y_üst = ${fmtNum(hi, 3)}</text>
        `;
        boundTxt = `x = ${fmtNum(pos, 2)} için: <strong>${fmtNum(lo, 3)} ≤ y ≤ ${fmtNum(hi, 3)}</strong> (dilim boyu = ${fmtNum(stripLen, 3)})`;
      } else {
        const lo = r.xLo(pos), hi = r.xHi(pos);
        stripLen = hi - lo;
        const sy = my(pos);
        sliceSvg = `
          <rect x="${mx(lo).toFixed(1)}" y="${(sy - 5).toFixed(1)}" width="${Math.max(1, mx(hi) - mx(lo)).toFixed(1)}" height="10" fill="var(--accent-cyan)" fill-opacity="0.38" stroke="var(--accent-cyan)" stroke-width="2"/>
          <circle cx="${mx(lo).toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="var(--accent-green)"/>
          <circle cx="${mx(hi).toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="var(--accent-red)"/>
          <text x="${mx(lo).toFixed(1)}" y="${(sy - 9).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--accent-green)">x_sol = ${fmtNum(lo, 3)}</text>
          <text x="${(mx(hi) + 8).toFixed(1)}" y="${(sy + 4).toFixed(1)}" font-size="10.5" font-weight="800" fill="var(--accent-red)">x_sağ = ${fmtNum(hi, 3)}</text>
        `;
        boundTxt = `y = ${fmtNum(pos, 2)} için: <strong>${fmtNum(lo, 3)} ≤ x ≤ ${fmtNum(hi, 3)}</strong> (dilim boyu = ${fmtNum(stripLen, 3)})`;
      }

      let ticks = '';
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => {
        ticks += `<line x1="${mx(v)}" y1="${oy - side}" x2="${mx(v)}" y2="${oy}" stroke="var(--border)" stroke-width="1"/>`;
        ticks += `<text x="${mx(v)}" y="${oy + 16}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${v}</text>`;
        ticks += `<line x1="${ox}" y1="${my(v)}" x2="${ox + side}" y2="${my(v)}" stroke="var(--border)" stroke-width="1"/>`;
        ticks += `<text x="${ox - 8}" y="${my(v) + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${v}</text>`;
      });

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${ticks}
          <polygon points="${pts.join(' ')}" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="2.5"/>
          <line x1="${ox}" y1="${oy}" x2="${ox + side + 14}" y2="${oy}" stroke="var(--text)" stroke-width="1.6"/>
          <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - side - 12}" stroke="var(--text)" stroke-width="1.6"/>
          <text x="${ox + side + 18}" y="${oy + 4}" font-size="11.5" font-weight="700" fill="var(--text)">x</text>
          <text x="${ox - 6}" y="${oy - side - 14}" font-size="11.5" font-weight="700" fill="var(--text)">y</text>
          ${sliceSvg}
          <text x="${ox + 8}" y="${oy - side + 16}" font-size="11" font-weight="700" fill="var(--rwth-blue)">Üst sınır: ${r.topLabel} • Alt: ${r.botLabel}</text>
        </svg>
      `;

      roEl.innerHTML = `
        <div><strong>Tekrarlı İntegral (${typ === 'typ2' ? 'Typ II: dy dx' : 'Typ I: dx dy'}):</strong> ${typ === 'typ2' ? r.typ2Expr : r.typ1Expr}</div>
        <div style="margin-top:4px"><strong>Aktif Dilim:</strong> ${boundTxt}</div>
        <div style="margin-top:4px"><strong>Alan |D|:</strong> ${r.areaTxt} &nbsp;|&nbsp; <strong>∬<sub>D</sub> (x + y) dA:</strong> ${r.intTxt} (Fubini: her iki sırada tam eşit ✓)</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-nr]').forEach((b) => {
      b.addEventListener('click', () => {
        reg = b.dataset.nr;
        mount.querySelectorAll('.lab-preset-btn[data-nr]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    mount.querySelectorAll('.lab-preset-btn[data-nt]').forEach((b) => {
      b.addEventListener('click', () => {
        typ = b.dataset.nt;
        mount.querySelectorAll('.lab-preset-btn[data-nt]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    posSl.addEventListener('input', () => { pos = parseFloat(posSl.value); render(); });
    render();
  }

  /* ---------- 12. LAB 4: 2D STOKES, GAUß, PLANIMETER & RING ORIENTATION (#lab-hm3-stokes2d) ---------- */
  function initLabStokes2D() {
    const mount = document.getElementById('lab-hm3-stokes2d');
    if (!mount) return;

    let shape = 'ellipse';
    let a = 1.6, b = 1.0, rIn = 0.65, rOut = 1.55;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 4: Düzlemde Stokes (Green), Gauß &amp; Planimeter Yönelim Laboratuvarı (Kap 4)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Pozitif sınır ∂D (iç bölge solda!), dış birim normal ν, teğet τ = ν⊥ ve Planimeter |E| = πab</div>
          </div>
          <span class="slide-badge">LAB 4</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn" data-st="disk">Kreisscheibe (Disk)</button>
          <button type="button" class="lab-preset-btn active" data-st="ellipse">Ellipse (Planimeter πab)</button>
          <button type="button" class="lab-preset-btn" data-st="ring">Ringgebiet (Dış CCW + İç CW!)</button>
        </div>
        <div class="lab-controls" id="stSliders"></div>
        <div class="lab-svg-wrap" id="stSvg"></div>
        <div class="lab-readout" id="stReadout"></div>
      </div>
    `;

    const slEl = document.getElementById('stSliders');
    const svgEl = document.getElementById('stSvg');
    const roEl = document.getElementById('stReadout');

    function buildSliders() {
      if (shape === 'disk') {
        slEl.innerHTML = `
          <label class="lab-slider-row">
            <span>Yarıçap R = <code id="stAVal">${fmtNum(a, 2)}</code></span>
            <input type="range" id="stA" min="0.5" max="1.9" step="0.05" value="${a}" />
          </label>
        `;
        document.getElementById('stA').addEventListener('input', (e) => { a = parseFloat(e.target.value); render(); });
      } else if (shape === 'ellipse') {
        slEl.innerHTML = `
          <label class="lab-slider-row">
            <span>Yarı eksen a = <code id="stAVal">${fmtNum(a, 2)}</code></span>
            <input type="range" id="stA" min="0.6" max="2.1" step="0.05" value="${a}" />
          </label>
          <label class="lab-slider-row">
            <span>Yarı eksen b = <code id="stBVal">${fmtNum(b, 2)}</code></span>
            <input type="range" id="stB" min="0.4" max="1.7" step="0.05" value="${b}" />
          </label>
        `;
        document.getElementById('stA').addEventListener('input', (e) => { a = parseFloat(e.target.value); render(); });
        document.getElementById('stB').addEventListener('input', (e) => { b = parseFloat(e.target.value); render(); });
      } else {
        slEl.innerHTML = `
          <label class="lab-slider-row">
            <span>İç delik r₁ = <code id="stR1Val">${fmtNum(rIn, 2)}</code></span>
            <input type="range" id="stR1" min="0.35" max="1.15" step="0.05" value="${rIn}" />
          </label>
          <label class="lab-slider-row">
            <span>Dış sınır r₂ = <code id="stR2Val">${fmtNum(rOut, 2)}</code></span>
            <input type="range" id="stR2" min="1.25" max="1.95" step="0.05" value="${rOut}" />
          </label>
        `;
        document.getElementById('stR1').addEventListener('input', (e) => { rIn = parseFloat(e.target.value); render(); });
        document.getElementById('stR2').addEventListener('input', (e) => { rOut = parseFloat(e.target.value); render(); });
      }
    }

    function render() {
      const aLbl = document.getElementById('stAVal');
      const bLbl = document.getElementById('stBVal');
      const r1Lbl = document.getElementById('stR1Val');
      const r2Lbl = document.getElementById('stR2Val');
      if (aLbl) aLbl.textContent = fmtNum(a, 2);
      if (bLbl) bLbl.textContent = fmtNum(b, 2);
      if (r1Lbl) r1Lbl.textContent = fmtNum(rIn, 2);
      if (r2Lbl) r2Lbl.textContent = fmtNum(rOut, 2);

      const W = 540, H = 310;
      const cx = W / 2, cy = H / 2, sc = 72;
      const mx = (x) => cx + x * sc;
      const my = (y) => cy - y * sc;

      let geom = '';
      let area = 0;
      let orientNote = '';

      function tangentNormalVec(px, py, tx, ty, nx, ny, colT, lblT, lblN) {
        const L = 34;
        const x1 = mx(px), y1 = my(py);
        const tx2 = x1 + tx * L, ty2 = y1 - ty * L;
        const nx2 = x1 + nx * L, ny2 = y1 - ny * L;
        return `
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${tx2.toFixed(1)}" y2="${ty2.toFixed(1)}" stroke="${colT}" stroke-width="2.6" marker-end="url(#stArrT)"/>
          <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${nx2.toFixed(1)}" y2="${ny2.toFixed(1)}" stroke="var(--accent-amber)" stroke-width="2.6" marker-end="url(#stArrN)"/>
          <circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="var(--text)"/>
          <text x="${(tx2 + 6).toFixed(1)}" y="${(ty2 - 4).toFixed(1)}" font-size="11" font-weight="800" fill="${colT}">${lblT}</text>
          <text x="${(nx2 + 6).toFixed(1)}" y="${(ny2 + 4).toFixed(1)}" font-size="11" font-weight="800" fill="var(--accent-amber)">${lblN}</text>
        `;
      }

      if (shape === 'disk' || shape === 'ellipse') {
        const rx = a, ry = shape === 'disk' ? a : b;
        area = Math.PI * rx * ry;
        const angs = [0.65, 2.35, 3.85, 5.45];
        let dirArrows = '';
        angs.forEach((th) => {
          const px = rx * Math.cos(th), py = ry * Math.sin(th);
          const dx = -rx * Math.sin(th), dy = ry * Math.cos(th);
          const m = Math.hypot(dx, dy);
          const ux = dx / m, uy = dy / m;
          const x1 = mx(px), y1 = my(py);
          dirArrows += `<line x1="${(x1 - ux * 8).toFixed(1)}" y1="${(y1 + uy * 8).toFixed(1)}" x2="${(x1 + ux * 12).toFixed(1)}" y2="${(y1 - uy * 12).toFixed(1)}" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#stArrBlue)"/>`;
        });
        const t0 = 0.72;
        const px = rx * Math.cos(t0), py = ry * Math.sin(t0);
        const dx = -rx * Math.sin(t0), dy = ry * Math.cos(t0);
        const dm = Math.hypot(dx, dy);
        const tx = dx / dm, ty = dy / dm;
        const nx = ty, ny = -tx; // outward normal for CCW
        geom = `
          <ellipse cx="${cx}" cy="${cy}" rx="${(rx * sc).toFixed(1)}" ry="${(ry * sc).toFixed(1)}" fill="var(--rwth-blue)" fill-opacity="0.16" stroke="var(--rwth-blue)" stroke-width="3"/>
          ${dirArrows}
          ${tangentNormalVec(px, py, tx, ty, nx, ny, 'var(--accent-cyan)', 'τ = ν⊥ (CCW)', 'ν (Dış)')}
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="13" font-weight="800" fill="var(--rwth-blue)">D (İç Bölge Solda ✓)</text>
        `;
        orientNote = shape === 'disk'
          ? `Kreisscheibe (R = ${fmtNum(rx, 2)}): ∂D saat yönü tersine (CCW, +). |D| = πR² = <strong>${fmtNum(area, 4)}</strong>.`
          : `Ellipse (a = ${fmtNum(rx, 2)}, b = ${fmtNum(ry, 2)}): Planimeter ½∮(x dy − y dx) = πab = <strong>${fmtNum(area, 4)}</strong>!`;
      } else {
        area = Math.PI * (rOut * rOut - rIn * rIn);
        let arrows = '';
        [0.5, 2.1, 3.7, 5.2].forEach((th) => {
          // Outer CCW
          const ox1 = mx(rOut * Math.cos(th)), oy1 = my(rOut * Math.sin(th));
          const ux = -Math.sin(th), uy = Math.cos(th);
          arrows += `<line x1="${(ox1 - ux * 7).toFixed(1)}" y1="${(oy1 + uy * 7).toFixed(1)}" x2="${(ox1 + ux * 11).toFixed(1)}" y2="${(oy1 - uy * 11).toFixed(1)}" stroke="var(--rwth-blue)" stroke-width="2.8" marker-end="url(#stArrBlue)"/>`;
          // Inner CW (reversed!)
          const ix1 = mx(rIn * Math.cos(th)), iy1 = my(rIn * Math.sin(th));
          const vx = Math.sin(th), vy = -Math.cos(th);
          arrows += `<line x1="${(ix1 - vx * 7).toFixed(1)}" y1="${(iy1 + vy * 7).toFixed(1)}" x2="${(ix1 + vx * 11).toFixed(1)}" y2="${(iy1 - vy * 11).toFixed(1)}" stroke="var(--accent-red)" stroke-width="2.8" marker-end="url(#stArrRed)"/>`;
        });
        const tOut = 0.7;
        const tnOut = tangentNormalVec(rOut * Math.cos(tOut), rOut * Math.sin(tOut), -Math.sin(tOut), Math.cos(tOut), Math.cos(tOut), Math.sin(tOut), 'var(--accent-cyan)', 'τ_dış (CCW)', 'ν_dış');
        const tIn = -0.7;
        const tnIn = tangentNormalVec(rIn * Math.cos(tIn), rIn * Math.sin(tIn), Math.sin(tIn), -Math.cos(tIn), -Math.cos(tIn), -Math.sin(tIn), 'var(--accent-red)', 'τ_iç (CW!)', 'ν_iç (deliğe)');

        geom = `
          <circle cx="${cx}" cy="${cy}" r="${(rOut * sc).toFixed(1)}" fill="var(--rwth-blue)" fill-opacity="0.18" stroke="var(--rwth-blue)" stroke-width="3"/>
          <circle cx="${cx}" cy="${cy}" r="${(rIn * sc).toFixed(1)}" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="3"/>
          ${arrows}
          ${tnOut}
          ${tnIn}
          <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--accent-red)">Delik (∉ D)</text>
          <text x="${cx}" y="${cy - ((rIn + rOut) * sc) / 2 + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--rwth-blue)">Ringgebiet D</text>
        `;
        orientNote = `Ringgebiet (r₁ = ${fmtNum(rIn, 2)}, r₂ = ${fmtNum(rOut, 2)}): Dış çember CCW (+), iç çember CW (−) ⇒ yürürken D daima SOLDA! |D| = π(r₂² − r₁²) = <strong>${fmtNum(area, 4)}</strong>.`;
      }

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <defs>
            <marker id="stArrBlue" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="var(--rwth-blue)"/></marker>
            <marker id="stArrRed" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-red)"/></marker>
            <marker id="stArrT" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-cyan)"/></marker>
            <marker id="stArrN" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L7,4 L0,7 Z" fill="var(--accent-amber)"/></marker>
          </defs>
          <line x1="26" y1="${cy}" x2="${W - 26}" y2="${cy}" stroke="var(--border)" stroke-width="1.2"/>
          <line x1="${cx}" y1="16" x2="${cx}" y2="${H - 16}" stroke="var(--border)" stroke-width="1.2"/>
          ${geom}
        </svg>
      `;

      roEl.innerHTML = `
        <div>${orientNote}</div>
        <div style="margin-top:4px"><strong>2D Stokes / Planimeter (F = ½(−y, x), rot F = 1):</strong> ∮<sub>∂D</sub> F·dx = ∬<sub>D</sub> 1 dA = <strong>${fmtNum(area, 4)}</strong></div>
        <div style="margin-top:4px"><strong>2D Gauß (G = (x, y), div G = 2):</strong> ∮<sub>∂D</sub> G·ν ds = ∬<sub>D</sub> 2 dA = <strong>${fmtNum(2 * area, 4)}</strong></div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-st]').forEach((b) => {
      b.addEventListener('click', () => {
        shape = b.dataset.st;
        mount.querySelectorAll('.lab-preset-btn[data-st]').forEach((x) => x.classList.toggle('active', x === b));
        buildSliders();
        render();
      });
    });
    buildSliders();
    render();
  }

  /* ---------- 13. LAB 5: FUNCTION SEQUENCES & ε-TUBE (#lab-hm3-funcseq) ---------- */
  function initLabFuncSeq() {
    const mount = document.getElementById('lab-hm3-funcseq');
    if (!mount) return;

    let kind = 'xn';
    let n = 6;
    let eps = 0.20;

    const SEQS = {
      xn: {
        label: 'f_n(x) = xⁿ on [0, 1] (Bsp 7.2)',
        fn: (x, k) => Math.pow(x, k),
        lim: (x) => (x >= 0.9999 ? 1 : 0),
        supVal: () => 1.0,
        supX: (k) => Math.pow(0.98, 1 / Math.max(k, 1)),
        intFn: (k) => 1 / (k + 1),
        intLim: 0,
        uniform: false,
        yMax: 1.25,
        note: 'Noktasal limit x=1\'de süreksiz! n ne kadar büyük olursa olsun sup<sub>x∈[0,1]</sub> |xⁿ − f(x)| = 1 kalır → DÜZGÜN DEĞİL (Satz 7.4 — limit fonksiyonunun sürekliliği: sürekli fₙ → f düzgün yakınsarsa f de süreklidir)!',
      },
      xdiv: {
        label: 'f_n(x) = x / (1 + n·x²) on [0, 1]',
        fn: (x, k) => x / (1 + k * x * x),
        lim: () => 0,
        supVal: (k) => 1 / (2 * Math.sqrt(k)),
        supX: (k) => Math.min(1, 1 / Math.sqrt(k)),
        intFn: (k) => Math.log(1 + k) / (2 * k),
        intLim: 0,
        uniform: true,
        yMax: 0.65,
        note: 'Maksimum x_n = 1/√n noktasında değer 1/(2√n) → 0! Yeterince büyük n için tüm grafik ε-tüpünün içine girer → DÜZGÜN YAKINSAK ✓',
      },
      sinn: {
        label: 'f_n(x) = sin(n·x) / n on [0, 1]',
        fn: (x, k) => Math.sin(k * x) / k,
        lim: () => 0,
        supVal: (k) => (k === 1 ? Math.sin(1) : 1 / k),
        supX: (k) => (k === 1 ? 1 : Math.PI / (2 * k)),
        intFn: (k) => (1 - Math.cos(k)) / (k * k),
        intLim: 0,
        uniform: true,
        yMax: 1.0,
        note: '‖f_n − 0‖_sup ≤ 1/n → 0 (DÜZGÜN ✓), ancak türev f_n′(x) = cos(nx) yakınsamaz bile! (Satz 7.8 — limit–türev takası: fₙ → f noktasal ve fₙ′ → g düzgün yakınsarsa f∈C¹ ve f′ = g — uyarısı!)',
      },
      bump: {
        label: 'f_n(x) = n·x·e^(−n·x²) on [0, 1]',
        fn: (x, k) => k * x * Math.exp(-k * x * x),
        lim: () => 0,
        supVal: (k) => Math.sqrt(k / (2 * Math.E)),
        supX: (k) => Math.min(1, 1 / Math.sqrt(2 * k)),
        intFn: (k) => 0.5 * (1 - Math.exp(-k)),
        intLim: 0,
        uniform: false,
        yMax: 3.0,
        note: 'Noktasal limit 0 ama tepe √(n/(2e)) → ∞! Üstelik ∫₀¹ f_n = ½(1−e⁻ⁿ) → 0.500 ≠ 0 = ∫₀¹ f (Limit–İntegral bozulur!)',
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 5: Fonksiyon Dizileri, ε-Tüpü &amp; Düzgün Yakınsaklık Testi (Kap 7.1–7.2)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Gölgeli ε-tüpü f(x) ± ε • Kırmızı/yeşil dikey çubuk: sup |f_n − f| • Canlı ∫₀¹ f_n vs ∫₀¹ f</div>
          </div>
          <span class="slide-badge">LAB 5</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-fs="xn">xⁿ on [0,1]</button>
          <button type="button" class="lab-preset-btn" data-fs="xdiv">x/(1+nx²)</button>
          <button type="button" class="lab-preset-btn" data-fs="sinn">sin(nx)/n</button>
          <button type="button" class="lab-preset-btn" data-fs="bump">n·x·e^(−nx²)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>İndis n = <code id="fsNVal">6</code></span>
            <input type="range" id="fsN" min="1" max="40" step="1" value="6" />
          </label>
          <label class="lab-slider-row">
            <span>Tüp yarıçapı ε = <code id="fsEVal">0.20</code></span>
            <input type="range" id="fsE" min="0.05" max="0.50" step="0.05" value="0.20" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="fsSvg"></div>
        <div class="lab-readout" id="fsReadout"></div>
      </div>
    `;

    const nSl = document.getElementById('fsN');
    const eSl = document.getElementById('fsE');
    const nLbl = document.getElementById('fsNVal');
    const eLbl = document.getElementById('fsEVal');
    const svgEl = document.getElementById('fsSvg');
    const roEl = document.getElementById('fsReadout');

    function render() {
      const s = SEQS[kind];
      nLbl.textContent = String(n);
      eLbl.textContent = fmtNum(eps, 2);

      const W = 600, H = 280;
      const pL = 50, pR = 24, pT = 22, pB = 34;
      const yMin = kind === 'sinn' ? -0.6 : -0.25;
      const yMax = Math.max(s.yMax, s.supVal(n) + 0.25, eps + 0.2);
      const mx = (x) => pL + x * (W - pL - pR);
      const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);

      const xs = [], ys = [];
      const N = 240;
      for (let i = 0; i <= N; i++) {
        const xv = i / N;
        xs.push(xv);
        ys.push(s.fn(xv, n));
      }

      const supV = s.supVal(n);
      const inside = supV < eps;
      const sx = s.supX(n);
      const syVal = kind === 'xn' ? s.fn(sx, n) : s.fn(sx, n);
      const tubeTop = my(eps);
      const tubeBot = my(-eps);

      let grid = '';
      [0, 0.25, 0.5, 0.75, 1].forEach((xv) => {
        grid += `<line x1="${mx(xv)}" y1="${pT}" x2="${mx(xv)}" y2="${H - pB}" stroke="var(--border)" stroke-width="1"/>`;
        grid += `<text x="${mx(xv)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${xv}</text>`;
      });
      const yStep = yMax > 2 ? 0.5 : 0.25;
      for (let yv = 0; yv <= yMax + 0.01; yv += yStep) {
        const py = my(yv);
        if (py >= pT && py <= H - pB) {
          grid += `<line x1="${pL}" y1="${py}" x2="${W - pR}" y2="${py}" stroke="var(--border)" stroke-width="1"/>`;
          grid += `<text x="${pL - 8}" y="${py + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${fmtNum(yv, 2)}</text>`;
        }
      }

      svgEl.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${grid}
          <rect x="${pL}" y="${Math.max(pT, tubeTop)}" width="${W - pL - pR}" height="${Math.max(2, Math.min(H - pB, tubeBot) - Math.max(pT, tubeTop))}" fill="${inside ? 'var(--accent-green)' : 'var(--accent-amber)'}" fill-opacity="0.16"/>
          <line x1="${pL}" y1="${Math.max(pT, tubeTop)}" x2="${W - pR}" y2="${Math.max(pT, tubeTop)}" stroke="${inside ? 'var(--accent-green)' : 'var(--accent-amber)'}" stroke-width="1.4" stroke-dasharray="5,3"/>
          <line x1="${pL}" y1="${Math.min(H - pB, tubeBot)}" x2="${W - pR}" y2="${Math.min(H - pB, tubeBot)}" stroke="${inside ? 'var(--accent-green)' : 'var(--accent-amber)'}" stroke-width="1.4" stroke-dasharray="5,3"/>
          <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.5"/>
          <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.5"/>
          ${kind === 'xn' ? `<circle cx="${mx(1)}" cy="${my(0)}" r="4.5" fill="var(--surface)" stroke="var(--accent-red)" stroke-width="2"/><circle cx="${mx(1)}" cy="${my(1)}" r="4.5" fill="var(--accent-red)"/>` : ''}
          <polyline points="${makePolylinePoints(xs, ys, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="3"/>
          <line x1="${mx(sx).toFixed(1)}" y1="${my(0).toFixed(1)}" x2="${mx(sx).toFixed(1)}" y2="${my(syVal).toFixed(1)}" stroke="${inside ? 'var(--accent-green)' : 'var(--accent-red)'}" stroke-width="2.4" stroke-dasharray="3,2"/>
          <circle cx="${mx(sx).toFixed(1)}" cy="${my(syVal).toFixed(1)}" r="4.5" fill="${inside ? 'var(--accent-green)' : 'var(--accent-red)'}"/>
          <text x="${pL + 8}" y="${pT + 14}" font-size="11" font-weight="800" fill="var(--rwth-blue)">${escHtml(s.label)} (n = ${n})</text>
          <text x="${W - pR - 6}" y="${Math.max(pT + 12, tubeTop - 4)}" text-anchor="end" font-size="10.5" font-weight="700" fill="${inside ? 'var(--accent-green)' : 'var(--accent-amber)'}">+ε = ${fmtNum(eps, 2)}</text>
        </svg>
      `;

      const badge = inside
        ? `<strong style="color:var(--accent-green)">✓ Şu an ε-tüpünün İÇİNDE (${fmtNum(supV, 3)} &lt; ${fmtNum(eps, 2)})</strong>`
        : `<strong style="color:var(--accent-red)">✗ ε-tüpünün DIŞINDA (${fmtNum(supV, 3)} ≥ ${fmtNum(eps, 2)})</strong>`;
      const globalVerdict = s.uniform
        ? '<span class="badge success">Gleichmäßig ✓</span>'
        : '<span class="badge danger">Sadece Punktweise ✗</span>';

      roEl.innerHTML = `
        <div><strong>sup |f<sub>${n}</sub>(x) − f(x)|:</strong> ${fmtNum(supV, 4)} &nbsp;|&nbsp; ${badge} &nbsp; ${globalVerdict}</div>
        <div style="margin-top:4px"><strong>İntegral Karşılaştırması:</strong> ∫₀¹ f<sub>${n}</sub>(x) dx = <strong>${fmtNum(s.intFn(n), 4)}</strong> &nbsp;vs.&nbsp; ∫₀¹ f(x) dx = <strong>${fmtNum(s.intLim, 4)}</strong></div>
        <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">${s.note}</div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-fs]').forEach((b) => {
      b.addEventListener('click', () => {
        kind = b.dataset.fs;
        mount.querySelectorAll('.lab-preset-btn[data-fs]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    nSl.addEventListener('input', () => { n = parseInt(nSl.value, 10); render(); });
    eSl.addEventListener('input', () => { eps = parseFloat(eSl.value); render(); });
    render();
  }

  /* ---------- 14. LAB 6: FOURIER POLYNOMIAL, DIRICHLET KERNEL & PARSEVAL (#lab-hm3-fourier) ---------- */
  function initLabFourier() {
    const mount = document.getElementById('lab-hm3-fourier');
    if (!mount) return;

    let wave = 'saw';
    let mode = 'tn';
    let N = 7;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 6: Fourier Polinomu T_N f(x), Dirichlet-Kern D_N(x) &amp; Parseval (Kap 8)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sıçrama orta noktası ½(f(x⁺)+f(x⁻)), Gibbs taşması, Dirichlet çekirdeği ve ∑ 1/k² → π²/6 yakınsaması</div>
          </div>
          <span class="slide-badge">LAB 6</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-fw="saw">Sägezahn (π−x)/2</button>
          <button type="button" class="lab-preset-btn" data-fw="para">Parabol (π−x)²/4</button>
          <button type="button" class="lab-preset-btn" data-fw="square">Kare Dalga sgn(sin x)</button>
          <span style="width:1px;height:24px;background:var(--border)"></span>
          <button type="button" class="lab-preset-btn active" data-fm="tn">T_N f(x) Yaklaşımı</button>
          <button type="button" class="lab-preset-btn" data-fm="dn">Dirichlet-Kern D_N(x)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Harmonik derecesi N = <code id="frNVal">7</code></span>
            <input type="range" id="frN" min="1" max="30" step="1" value="7" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="frSvg"></div>
        <div class="lab-readout" id="frReadout"></div>
      </div>
    `;

    const nSl = document.getElementById('frN');
    const nLbl = document.getElementById('frNVal');
    const svgEl = document.getElementById('frSvg');
    const roEl = document.getElementById('frReadout');

    function mod2Pi(x) {
      let r = x % (2 * Math.PI);
      if (r < 0) r += 2 * Math.PI;
      return r;
    }

    function evalExact(x) {
      const u = mod2Pi(x);
      if (wave === 'saw') {
        if (u < 1e-4 || Math.abs(u - 2 * Math.PI) < 1e-4) return 0;
        return (Math.PI - u) / 2;
      }
      if (wave === 'para') return ((Math.PI - u) * (Math.PI - u)) / 4;
      if (u < 1e-4 || Math.abs(u - Math.PI) < 1e-4 || Math.abs(u - 2 * Math.PI) < 1e-4) return 0;
      return u < Math.PI ? 1 : -1;
    }

    function evalTN(x, deg) {
      if (wave === 'saw') {
        let s = 0;
        for (let k = 1; k <= deg; k++) s += Math.sin(k * x) / k;
        return s;
      }
      if (wave === 'para') {
        let s = (Math.PI * Math.PI) / 12;
        for (let k = 1; k <= deg; k++) s += Math.cos(k * x) / (k * k);
        return s;
      }
      let s = 0;
      for (let k = 1; k <= deg; k += 2) s += Math.sin(k * x) / k;
      return (4 / Math.PI) * s;
    }

    function evalDN(x, deg) {
      const s = Math.sin(x / 2);
      if (Math.abs(s) < 1e-6) return 2 * deg + 1;
      return Math.sin((deg + 0.5) * x) / s;
    }

    function render() {
      nLbl.textContent = String(N);
      const W = 620, H = 285;
      const pL = 52, pR = 20, pT = 22, pB = 34;

      let parsevalSum = 0;
      for (let k = 1; k <= N; k++) parsevalSum += 1 / (k * k);
      const pi26 = (Math.PI * Math.PI) / 6;
      const pct = (parsevalSum / pi26) * 100;

      if (mode === 'tn') {
        const xMin = -Math.PI, xMax = 2 * Math.PI;
        const yMin = wave === 'para' ? -0.25 : -1.9;
        const yMax = wave === 'para' ? 2.85 : 1.9;
        const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
        const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);

        const xs = [], ysT = [];
        const M = 420;
        for (let i = 0; i <= M; i++) {
          const xv = xMin + (i / M) * (xMax - xMin);
          xs.push(xv);
          ysT.push(evalTN(xv, N));
        }

        // Exact waveform segmented at jumps so vertical jump lines are crisp
        let exactSvg = '';
        const segs = wave === 'saw'
          ? [[-Math.PI, -0.004], [0.004, 2 * Math.PI - 0.004]]
          : wave === 'para'
            ? [[-Math.PI, 2 * Math.PI]]
            : [[-Math.PI + 0.004, -0.004], [0.004, Math.PI - 0.004], [Math.PI + 0.004, 2 * Math.PI - 0.004]];
        segs.forEach(([a, b]) => {
          const ex = [], ey = [];
          for (let i = 0; i <= 100; i++) {
            const xv = a + (i / 100) * (b - a);
            ex.push(xv); ey.push(evalExact(xv));
          }
          exactSvg += `<polyline points="${makePolylinePoints(ex, ey, mx, my)}" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="6,4"/>`;
        });

        let midDots = '';
        if (wave === 'saw' || wave === 'square') {
          const jumps = wave === 'saw' ? [0] : [0, Math.PI];
          jumps.forEach((jx) => {
            midDots += `<circle cx="${mx(jx).toFixed(1)}" cy="${my(0).toFixed(1)}" r="5.5" fill="var(--accent-green)" stroke="var(--surface)" stroke-width="2"/>`;
          });
        }

        let xTicks = '';
        [[-Math.PI, '−π'], [0, '0'], [Math.PI, 'π'], [2 * Math.PI, '2π']].forEach(([xv, lb]) => {
          xTicks += `<line x1="${mx(xv)}" y1="${pT}" x2="${mx(xv)}" y2="${H - pB}" stroke="var(--border)" stroke-width="1"/>`;
          xTicks += `<text x="${mx(xv)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${lb}</text>`;
        });

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            ${xTicks}
            <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
            <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.4"/>
            ${exactSvg}
            <polyline points="${makePolylinePoints(xs, ysT, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8"/>
            ${midDots}
            <text x="${pL + 8}" y="${pT + 14}" font-size="11" font-weight="800" fill="var(--rwth-blue)">T_${N} f(x) (mavi) vs f(x) (kesikli) ${wave !== 'para' ? '• Yeşil nokta: ½(f(x⁺)+f(x⁻)) = 0' : '• Sürekli & 2π-periyodik: Düzgün ✓'}</text>
          </svg>
        `;

        const gibbsNote = wave === 'para'
          ? '<strong style="color:var(--accent-green)">Satz 8.25:</strong> f sürekli + f(0) = f(2π) = π²/4 ⇒ <strong>Gibbs YOK, düzgün yakınsak ✓!</strong>'
          : '<strong style="color:var(--accent-amber)">Satz 8.21 (noktasal yakınsaklık teoremi: parçalı C¹ periyodik f için T_N f(x) → ½(f(x⁺)+f(x⁻))) &amp; Gibbs:</strong> Sıçrama noktasında T_N → ½(f(x⁺)+f(x⁻)) = 0; kenarda ~%9 Gibbs taşması N → ∞ olsa da sönmez!';

        roEl.innerHTML = `
          <div>${gibbsNote}</div>
          <div style="margin-top:4px"><strong>Parseval Kısmi Toplamı (N = ${N}):</strong> ∑<sub>k=1</sub><sup>${N}</sup> 1/k² = <strong>${fmtNum(parsevalSum, 5)}</strong> &nbsp;vs.&nbsp; π²/6 ≈ <strong>${fmtNum(pi26, 5)}</strong> (%${fmtNum(pct, 2)})</div>
        `;
      } else {
        const xMin = -Math.PI, xMax = Math.PI;
        const yMax = 2 * N + 2.5;
        const yMin = -Math.max(2.5, 0.32 * (2 * N + 1));
        const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
        const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);

        const xs = [], ys = [];
        const M = 500;
        let l1 = 0;
        const dx = (xMax - xMin) / M;
        for (let i = 0; i <= M; i++) {
          const xv = xMin + i * dx;
          const yv = evalDN(xv, N);
          xs.push(xv); ys.push(yv);
          if (i < M) l1 += Math.abs(evalDN(xv + dx * 0.5, N)) * dx;
        }
        const l1Norm = l1 / (2 * Math.PI);

        let xTicks = '';
        [[-Math.PI, '−π'], [-Math.PI / 2, '−π/2'], [0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π']].forEach(([xv, lb]) => {
          xTicks += `<line x1="${mx(xv)}" y1="${pT}" x2="${mx(xv)}" y2="${H - pB}" stroke="var(--border)" stroke-width="1"/>`;
          xTicks += `<text x="${mx(xv)}" y="${H - 12}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${lb}</text>`;
        });

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            ${xTicks}
            <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
            <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.4"/>
            <polyline points="${makePolylinePoints(xs, ys, mx, my)}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6"/>
            <circle cx="${mx(0)}" cy="${my(2 * N + 1)}" r="4.5" fill="var(--accent-amber)"/>
            <text x="${mx(0) + 8}" y="${my(2 * N + 1) + 4}" font-size="11" font-weight="800" fill="var(--accent-amber)">D_${N}(0) = 2N+1 = ${2 * N + 1}</text>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>Dirichlet-Kern D_${N}(x) = sin((${N}+½)x) / sin(x/2):</strong> Tepe D_${N}(0) = <strong>${2 * N + 1}</strong> &nbsp;|&nbsp; (1/2π)∫<sub>−π</sub><sup>π</sup> D_${N}(x)dx = <strong>1.000</strong></div>
          <div style="margin-top:4px"><strong>Bem 8.20 (L¹ Iraksaması):</strong> (1/2π)∫<sub>−π</sub><sup>π</sup> |D_${N}(x)| dx ≈ <strong>${fmtNum(l1Norm, 3)}</strong> (N büyüdükçe logaritmik olarak ∞\'a büyür!) &nbsp;|&nbsp; ∑<sub>k=1</sub><sup>${N}</sup> 1/k² = <strong>${fmtNum(parsevalSum, 5)}</strong></div>
        `;
      }
    }

    mount.querySelectorAll('.lab-preset-btn[data-fw]').forEach((b) => {
      b.addEventListener('click', () => {
        wave = b.dataset.fw;
        mount.querySelectorAll('.lab-preset-btn[data-fw]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    mount.querySelectorAll('.lab-preset-btn[data-fm]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.fm;
        mount.querySelectorAll('.lab-preset-btn[data-fm]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    nSl.addEventListener('input', () => { N = parseInt(nSl.value, 10); render(); });
    render();
  }

  /* ---------- 15. LAB 7: 4 URNENMODELLE & BINOMIAL/POISSON/NORMAL (#lab-hm3-urn-dist) ---------- */
  function initLabUrnDist() {
    const mount = document.getElementById('lab-hm3-urn-dist');
    if (!mount) return;

    let tab = 'urn';
    let un = 6, uk = 3;
    let dn = 40, dp = 0.08;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 7: 4 Urnenmodelle &amp; Binom / Poisson / Normal Dağılım Karşılaştırıcısı (Kap 9.1–9.3)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme A: 4 torba modeli tam sayım • Sekme B: b<sub>n,p</sub> çubukları vs P_λ (λ=np) noktaları + N(μ, σ²) çan eğrisi</div>
          </div>
          <span class="slide-badge">LAB 7</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-utab="urn">Sekme A: 4 Urnenmodelle</button>
          <button type="button" class="lab-preset-btn" data-utab="dist">Sekme B: Binom vs Poisson vs Normal</button>
        </div>
        <div class="lab-controls" id="udControls"></div>
        <div class="lab-svg-wrap" id="udSvg"></div>
        <div class="lab-readout" id="udReadout"></div>
      </div>
    `;

    const ctrlEl = document.getElementById('udControls');
    const svgEl = document.getElementById('udSvg');
    const roEl = document.getElementById('udReadout');

    function buildControls() {
      if (tab === 'urn') {
        ctrlEl.innerHTML = `
          <label class="lab-slider-row">
            <span>Toplam nesne n = <code id="uNVal">${un}</code></span>
            <input type="range" id="uN" min="2" max="12" step="1" value="${un}" />
          </label>
          <label class="lab-slider-row">
            <span>Seçim sayısı k = <code id="uKVal">${uk}</code></span>
            <input type="range" id="uK" min="1" max="8" step="1" value="${uk}" />
          </label>
        `;
        document.getElementById('uN').addEventListener('input', (e) => { un = parseInt(e.target.value, 10); render(); });
        document.getElementById('uK').addEventListener('input', (e) => { uk = parseInt(e.target.value, 10); render(); });
      } else {
        ctrlEl.innerHTML = `
          <button type="button" class="btn" id="udPreRare">Nadir Olay (n=50, p=0.04)</button>
          <button type="button" class="btn" id="udPreMid">Orta (n=30, p=0.40)</button>
          <label class="lab-slider-row">
            <span>Deneme n = <code id="dNVal">${dn}</code></span>
            <input type="range" id="dN" min="5" max="60" step="1" value="${dn}" />
          </label>
          <label class="lab-slider-row">
            <span>Olasılık p = <code id="dPVal">${fmtNum(dp, 2)}</code></span>
            <input type="range" id="dP" min="0.02" max="0.60" step="0.02" value="${dp}" />
          </label>
        `;
        document.getElementById('dN').addEventListener('input', (e) => { dn = parseInt(e.target.value, 10); render(); });
        document.getElementById('dP').addEventListener('input', (e) => { dp = parseFloat(e.target.value); render(); });
        document.getElementById('udPreRare').addEventListener('click', () => {
          dn = 50; dp = 0.04;
          document.getElementById('dN').value = dn;
          document.getElementById('dP').value = dp;
          render();
        });
        document.getElementById('udPreMid').addEventListener('click', () => {
          dn = 30; dp = 0.40;
          document.getElementById('dN').value = dn;
          document.getElementById('dP').value = dp;
          render();
        });
      }
    }

    function render() {
      if (tab === 'urn') {
        const uNEl = document.getElementById('uNVal');
        const uKEl = document.getElementById('uKVal');
        if (uNEl) uNEl.textContent = String(un);
        if (uKEl) uKEl.textContent = String(uk);

        const m1 = Math.pow(un, uk);
        const m2 = fallFact(un, uk);
        const m3 = binom(un, uk);
        const m4 = binom(un + uk - 1, uk);

        const rows = [
          { lbl: '(i) Mit Z., mit R.', formula: `${un}^${uk}`, val: m1, col: 'var(--rwth-blue)' },
          { lbl: '(ii) Ohne Z., mit R.', formula: `(${un})_${uk}`, val: m2, col: 'var(--accent-cyan)' },
          { lbl: '(iii) Ohne Z., ohne R.', formula: `C(${un},${uk})`, val: m3, col: 'var(--accent-green)' },
          { lbl: '(iv) Mit Z., ohne R.', formula: `C(${un + uk - 1},${uk})`, val: m4, col: 'var(--accent-amber)' },
        ];
        const maxLog = Math.max(1, Math.log10(Math.max(m1, m4, 10)));
        const W = 600, H = 220;
        let bars = '';
        rows.forEach((rw, idx) => {
          const y = 26 + idx * 46;
          const bw = rw.val > 0 ? Math.max(8, (Math.log10(rw.val + 1) / maxLog) * 300) : 0;
          bars += `
            <text x="12" y="${y + 16}" font-size="12" font-weight="700" fill="var(--text)">${rw.lbl}</text>
            <text x="172" y="${y + 16}" font-size="11.5" font-weight="700" fill="var(--text-muted)">${rw.formula}</text>
            <rect x="245" y="${y}" width="${bw.toFixed(1)}" height="24" rx="5" fill="${rw.col}" fill-opacity="0.82"/>
            <text x="${(253 + bw).toFixed(1)}" y="${y + 16}" font-size="12" font-weight="800" fill="${rw.col}">${rw.val.toLocaleString('en-US')}</text>
          `;
        });
        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            ${bars}
            <text x="245" y="${H - 8}" font-size="10.5" fill="var(--text-muted)">Çubuk genişliği log₁₀ ölçeğindedir (büyük kombinasyonları aynı grafikte kıyaslamak için)</text>
          </svg>
        `;
        const warn = uk > un ? ' k &gt; n olduğu için geri koymasız (ii) ve (iii) modelleri 0 durum verir!' : '';
        roEl.innerHTML = `
          <div><strong>n = ${un}, k = ${uk}:</strong> n<sup>k</sup> = <strong>${m1.toLocaleString('en-US')}</strong> | (n)<sub>k</sub> = <strong>${m2.toLocaleString('en-US')}</strong> | C(n,k) = <strong>${m3.toLocaleString('en-US')}</strong> | C(n+k−1, k) = <strong>${m4.toLocaleString('en-US')}</strong></div>
          <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">Biyeksiyon hatırlatması (Fall iv): ω̃ᵢ = ωᵢ + i − 1 dönüşümü tekrarlı seçimi {1,…,n+k−1} içinden k farklı sayı seçmeye indirger.${warn}</div>
        `;
      } else {
        const dNEl = document.getElementById('dNVal');
        const dPEl = document.getElementById('dPVal');
        if (dNEl) dNEl.textContent = String(dn);
        if (dPEl) dPEl.textContent = fmtNum(dp, 2);

        const lam = dn * dp;
        const mu = lam;
        const varB = dn * dp * (1 - dp);
        const sig = Math.sqrt(Math.max(varB, 1e-6));

        const kMin = Math.max(0, Math.floor(mu - 4 * sig - 2));
        const kMax = Math.min(dn, Math.ceil(mu + 4 * sig + 4));
        let maxY = 0.05;
        let maxDiff = 0;
        const ks = [], bs = [], ps = [];
        for (let k = kMin; k <= kMax; k++) {
          const bv = binomPmf(k, dn, dp);
          const pv = poissonPmf(k, lam);
          ks.push(k); bs.push(bv); ps.push(pv);
          maxY = Math.max(maxY, bv, pv, normPdf(k, mu, sig));
          maxDiff = Math.max(maxDiff, Math.abs(bv - pv));
        }
        maxY *= 1.15;

        const W = 620, H = 280;
        const pL = 50, pR = 20, pT = 24, pB = 34;
        const xMin = kMin - 0.8, xMax = kMax + 0.8;
        const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
        const my = (y) => H - pB - (y / maxY) * (H - pT - pB);

        const barW = Math.max(4, Math.min(22, ((W - pL - pR) / Math.max(ks.length, 1)) * 0.62));
        let barsSvg = '';
        let poisPts = '';
        ks.forEach((k, i) => {
          const cx = mx(k);
          const bh = my(0) - my(bs[i]);
          barsSvg += `<rect x="${(cx - barW / 2).toFixed(1)}" y="${my(bs[i]).toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, bh).toFixed(1)}" rx="2" fill="var(--rwth-blue)" fill-opacity="0.55" stroke="var(--rwth-blue)" stroke-width="1"/>`;
          poisPts += `<circle cx="${cx.toFixed(1)}" cy="${my(ps[i]).toFixed(1)}" r="3.8" fill="var(--accent-amber)" stroke="var(--surface)" stroke-width="1.2"/>`;
        });
        const pLine = makePolylinePoints(ks, ps, mx, my);

        const nxs = [], nys = [];
        for (let i = 0; i <= 220; i++) {
          const xv = xMin + (i / 220) * (xMax - xMin);
          nxs.push(xv); nys.push(normPdf(xv, mu, sig));
        }

        let xTicks = '';
        const step = Math.max(1, Math.ceil(ks.length / 12));
        for (let i = 0; i < ks.length; i += step) {
          const k = ks[i];
          xTicks += `<text x="${mx(k).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${k}</text>`;
        }

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
            <line x1="${pL}" y1="${pT}" x2="${pL}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
            ${barsSvg}
            <polyline points="${pLine}" fill="none" stroke="var(--accent-amber)" stroke-width="1.6" stroke-dasharray="4,3"/>
            ${poisPts}
            <polyline points="${makePolylinePoints(nxs, nys, mx, my)}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.6"/>
            ${xTicks}
            <text x="${pL + 8}" y="${pT + 12}" font-size="11" font-weight="800" fill="var(--rwth-blue)">■ Binom b(${dn}, ${fmtNum(dp, 2)})</text>
            <text x="${pL + 152}" y="${pT + 12}" font-size="11" font-weight="800" fill="var(--accent-amber)">● Poisson P(${fmtNum(lam, 2)})</text>
            <text x="${pL + 286}" y="${pT + 12}" font-size="11" font-weight="800" fill="var(--accent-cyan)">━ Normal N(${fmtNum(mu, 2)}, ${fmtNum(varB, 2)})</text>
          </svg>
        `;

        const qual = maxDiff < 0.015
          ? '<strong style="color:var(--accent-green)">Poisson çok keskin! (küçük p, büyük n ✓)</strong>'
          : '<strong style="color:var(--accent-amber)">p büyüdükçe Poisson sapar; σ² ≥ 9 ise Normal çan eğrisi öne çıkar!</strong>';
        roEl.innerHTML = `
          <div><strong>Parametreler:</strong> μ = λ = np = <strong>${fmtNum(lam, 2)}</strong> &nbsp;|&nbsp; Var(Binom) = np(1−p) = <strong>${fmtNum(varB, 2)}</strong> (vs Var(Poisson) = ${fmtNum(lam, 2)})</div>
          <div style="margin-top:4px"><strong>Maks. |b<sub>n,p</sub>(k) − P<sub>λ</sub>(k)|:</strong> ${fmtNum(maxDiff, 4)} &nbsp;|&nbsp; ${qual}</div>
        `;
      }
    }

    mount.querySelectorAll('.lab-preset-btn[data-utab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.dataset.utab;
        mount.querySelectorAll('.lab-preset-btn[data-utab]').forEach((x) => x.classList.toggle('active', x === b));
        buildControls();
        render();
      });
    });
    buildControls();
    render();
  }

  /* ---------- 16. LAB 8: CHEBYSHEV TAIL & 2D CORRELATED NORMAL (#lab-hm3-cheb-2dnorm) ---------- */
  function initLabCheb2DNorm() {
    const mount = document.getElementById('lab-hm3-cheb-2dnorm');
    if (!mount) return;

    let tab = 'cheb';
    let sig = 1.0, lam = 2.0;
    let rho = 0.70;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Lab 8: Tschebyschew Kuyruk Sınırı &amp; Bsp 9.48 Korelasyonlu 2B Normal (Kap 9.4–9.5)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme A: N(0, σ²) kesin kuyruk vs σ²/λ² • Sekme B: ρ değiştikçe dönen yoğunluk elipsleri ve sabit N(0,1) Randdichte</div>
          </div>
          <span class="slide-badge">LAB 8</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-ctab="cheb">Sekme A: Tschebyschew vs N(0, σ²)</button>
          <button type="button" class="lab-preset-btn" data-ctab="norm2d">Sekme B: Bsp 9.48 2D Normal (ρ)</button>
        </div>
        <div class="lab-controls" id="c2Controls"></div>
        <div class="lab-svg-wrap" id="c2Svg"></div>
        <div class="lab-readout" id="c2Readout"></div>
      </div>
    `;

    const ctrlEl = document.getElementById('c2Controls');
    const svgEl = document.getElementById('c2Svg');
    const roEl = document.getElementById('c2Readout');

    function buildControls() {
      if (tab === 'cheb') {
        ctrlEl.innerHTML = `
          <label class="lab-slider-row">
            <span>Standart sapma σ = <code id="cSigVal">${fmtNum(sig, 1)}</code></span>
            <input type="range" id="cSig" min="0.5" max="3.0" step="0.1" value="${sig}" />
          </label>
          <label class="lab-slider-row">
            <span>Eşik λ = <code id="cLamVal">${fmtNum(lam, 1)}</code></span>
            <input type="range" id="cLam" min="0.5" max="6.0" step="0.1" value="${lam}" />
          </label>
        `;
        document.getElementById('cSig').addEventListener('input', (e) => { sig = parseFloat(e.target.value); render(); });
        document.getElementById('cLam').addEventListener('input', (e) => { lam = parseFloat(e.target.value); render(); });
      } else {
        ctrlEl.innerHTML = `
          <button type="button" class="btn" id="cRho0">ρ = 0 (Bağımsız ✓)</button>
          <button type="button" class="btn" id="cRho5">ρ = 0.50</button>
          <button type="button" class="btn" id="cRho85">ρ = 0.85</button>
          <label class="lab-slider-row">
            <span>Korelasyon ρ = <code id="cRhoVal">${fmtNum(rho, 2)}</code></span>
            <input type="range" id="cRho" min="0" max="0.92" step="0.02" value="${rho}" />
          </label>
        `;
        const rSl = document.getElementById('cRho');
        rSl.addEventListener('input', (e) => { rho = parseFloat(e.target.value); render(); });
        document.getElementById('cRho0').addEventListener('click', () => { rho = 0; rSl.value = 0; render(); });
        document.getElementById('cRho5').addEventListener('click', () => { rho = 0.5; rSl.value = 0.5; render(); });
        document.getElementById('cRho85').addEventListener('click', () => { rho = 0.85; rSl.value = 0.85; render(); });
      }
    }

    function render() {
      if (tab === 'cheb') {
        const sLbl = document.getElementById('cSigVal');
        const lLbl = document.getElementById('cLamVal');
        if (sLbl) sLbl.textContent = fmtNum(sig, 1);
        if (lLbl) lLbl.textContent = fmtNum(lam, 1);

        const exactTail = 2 * (1 - normCdf(lam / sig));
        const chebRaw = (sig * sig) / (lam * lam);
        const chebClamped = Math.min(1, chebRaw);
        const kSig = lam / sig;

        const W = 620, H = 270;
        const pL = 48, pR = 20, pT = 24, pB = 34;
        const xMax = Math.max(6.5, lam + 1.5, 3.5 * sig);
        const xMin = -xMax;
        const yMax = normPdf(0, 0, sig) * 1.18;
        const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
        const my = (y) => H - pB - (y / yMax) * (H - pT - pB);

        const xs = [], ys = [];
        for (let i = 0; i <= 260; i++) {
          const xv = xMin + (i / 260) * (xMax - xMin);
          xs.push(xv); ys.push(normPdf(xv, 0, sig));
        }

        // Tail shaded polygons
        const mkTail = (a, b) => {
          const pts = [`${mx(a).toFixed(1)},${my(0).toFixed(1)}`];
          for (let i = 0; i <= 60; i++) {
            const xv = a + (i / 60) * (b - a);
            pts.push(`${mx(xv).toFixed(1)},${my(normPdf(xv, 0, sig)).toFixed(1)}`);
          }
          pts.push(`${mx(b).toFixed(1)},${my(0).toFixed(1)}`);
          return pts.join(' ');
        };

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
            <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${my(0)}" stroke="var(--border)" stroke-width="1.2"/>
            <polygon points="${mkTail(xMin, -lam)}" fill="var(--accent-red)" fill-opacity="0.32"/>
            <polygon points="${mkTail(lam, xMax)}" fill="var(--accent-red)" fill-opacity="0.32"/>
            <polyline points="${makePolylinePoints(xs, ys, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8"/>
            <line x1="${mx(-lam).toFixed(1)}" y1="${pT + 14}" x2="${mx(-lam).toFixed(1)}" y2="${my(0)}" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,3"/>
            <line x1="${mx(lam).toFixed(1)}" y1="${pT + 14}" x2="${mx(lam).toFixed(1)}" y2="${my(0)}" stroke="var(--accent-red)" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="${mx(-lam).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">−λ = −${fmtNum(lam, 1)}</text>
            <text x="${mx(lam).toFixed(1)}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-red)">+λ = +${fmtNum(lam, 1)}</text>
            <text x="${mx(0)}" y="${H - 12}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">0</text>
            <text x="${pL + 8}" y="${pT + 12}" font-size="11" font-weight="800" fill="var(--rwth-blue)">N(0, σ² = ${fmtNum(sig * sig, 2)}) • λ = ${fmtNum(kSig, 2)}·σ</text>
          </svg>
        `;

        const trivNote = chebRaw >= 1
          ? '<strong style="color:var(--accent-amber)">Bem 9.38: λ ≤ σ olduğundan σ²/λ² ≥ 1 (önemsiz/trivial üst sınır!)</strong>'
          : `<strong style="color:var(--accent-green)">Sınır anlamlı:</strong> ℙ(|X| ≥ λ) = ${fmtNum(exactTail, 4)} ≤ ${fmtNum(chebRaw, 4)} (Tschebyschew yaklaşık ${fmtNum(chebClamped / Math.max(exactTail, 1e-6), 1)}× daha muhafazakâr)`;

        roEl.innerHTML = `
          <div><strong>Kesin Normal Kuyruk ℙ(|X| ≥ ${fmtNum(lam, 1)}):</strong> <strong>${fmtNum(exactTail, 5)}</strong> &nbsp;|&nbsp; <strong>Tschebyschew σ²/λ²:</strong> <strong>${fmtNum(chebRaw, 4)}</strong></div>
          <div style="margin-top:4px">${trivNote}</div>
        `;
      } else {
        const rLbl = document.getElementById('cRhoVal');
        if (rLbl) rLbl.textContent = fmtNum(rho, 2);

        const W = 560, H = 340;
        // Main 2D square: x in [50..320], y in [90..310] -> center (185, 200), scale 34
        const cx = 195, cy = 205, sc = 34;
        const mx = (x) => cx + x * sc;
        const my = (y) => cy - y * sc;

        // Top marginal f_X(x) box: y in [18..76]
        const topBase = 76, topH = 54;
        const mxs = [], mys = [];
        for (let i = 0; i <= 140; i++) {
          const xv = -3.4 + (i / 140) * 6.8;
          mxs.push(mx(xv));
          mys.push(topBase - (normPdf(xv, 0, 1) / 0.42) * topH);
        }
        const topPoly = mxs.map((x, i) => `${x.toFixed(1)},${mys[i].toFixed(1)}`).join(' ');

        // Right marginal f_Y(y) box: x in [336..415]
        const rightBase = 340, rightW = 68;
        const rPts = [];
        for (let i = 0; i <= 140; i++) {
          const yv = -3.4 + (i / 140) * 6.8;
          const rx = rightBase + (normPdf(yv, 0, 1) / 0.42) * rightW;
          rPts.push(`${rx.toFixed(1)},${my(yv).toFixed(1)}`);
        }

        // Contour ellipses for (x^2 - 2*rho*x*y + y^2)/(1 - rho^2) = c^2
        // Rotated 45 deg: u = (x+y)/sqrt(2) has semi-axis c*sqrt(1+rho), v = (y-x)/sqrt(2) has semi-axis c*sqrt(1-rho)
        const levels = [
          { c: 1, col: 'var(--rwth-blue)', op: 0.25 },
          { c: 2, col: 'var(--accent-cyan)', op: 0.14 },
          { c: 3, col: 'var(--accent-amber)', op: 0.08 },
        ];
        let ellipses = '';
        levels.forEach((lv) => {
          const aMaj = lv.c * Math.sqrt(1 + rho) * sc;
          const bMin = lv.c * Math.sqrt(1 - rho) * sc;
          ellipses += `<ellipse cx="${cx}" cy="${cy}" rx="${aMaj.toFixed(1)}" ry="${bMin.toFixed(1)}" transform="rotate(-45 ${cx} ${cy})" fill="${lv.col}" fill-opacity="${lv.op}" stroke="${lv.col}" stroke-width="2"/>`;
        });

        const fxy11 = Math.exp(-(2 - 2 * rho) / (2 * (1 - rho * rho))) / (2 * Math.PI * Math.sqrt(1 - rho * rho));
        const prod11 = normPdf(1, 0, 1) * normPdf(1, 0, 1);
        const indep = Math.abs(rho) < 1e-6;

        svgEl.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <!-- Top Marginal f_X -->
            <line x1="${mx(-3.4)}" y1="${topBase}" x2="${mx(3.4)}" y2="${topBase}" stroke="var(--border)" stroke-width="1.2"/>
            <polyline points="${topPoly}" fill="none" stroke="var(--accent-green)" stroke-width="2.4"/>
            <text x="${cx}" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="var(--accent-green)">Randdichte f_X(x) ~ N(0,1) [ρ'den BAĞIMSIZ!]</text>

            <!-- Right Marginal f_Y -->
            <line x1="${rightBase}" y1="${my(-3.4)}" x2="${rightBase}" y2="${my(3.4)}" stroke="var(--border)" stroke-width="1.2"/>
            <polyline points="${rPts.join(' ')}" fill="none" stroke="var(--accent-green)" stroke-width="2.4"/>
            <text x="${rightBase + 10}" y="${my(3.0)}" font-size="11" font-weight="800" fill="var(--accent-green)">f_Y(y) ~ N(0,1)</text>
            <text x="${rightBase + 10}" y="${my(2.4)}" font-size="10.5" fill="var(--text-muted)">Hep sabit!</text>

            <!-- Main 2D plane -->
            <rect x="${mx(-3.4)}" y="${my(3.4)}" width="${(6.8 * sc).toFixed(1)}" height="${(6.8 * sc).toFixed(1)}" fill="none" stroke="var(--border)" stroke-width="1"/>
            <line x1="${mx(-3.4)}" y1="${cy}" x2="${mx(3.4)}" y2="${cy}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${cx}" y1="${my(3.4)}" x2="${cx}" y2="${my(-3.4)}" stroke="var(--text)" stroke-width="1.2"/>
            ${ellipses}
            <circle cx="${mx(1)}" cy="${my(1)}" r="4" fill="var(--accent-red)"/>
            <text x="${mx(1) + 7}" y="${my(1) - 4}" font-size="10.5" font-weight="800" fill="var(--accent-red)">(1,1)</text>
            <text x="${mx(3.3)}" y="${cy - 6}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">x</text>
            <text x="${cx + 6}" y="${my(3.1)}" font-size="11" font-weight="700" fill="var(--text)">y</text>

            <!-- Status callout inside SVG right bottom -->
            <text x="${rightBase + 10}" y="${my(-1.6)}" font-size="11.5" font-weight="800" fill="${indep ? 'var(--accent-green)' : 'var(--accent-red)'}">${indep ? '✓ ρ = 0: BAĞIMSIZ' : '✗ ρ > 0: BAĞIMLI'}</text>
            <text x="${rightBase + 10}" y="${my(-2.2)}" font-size="10.5" fill="var(--text-muted)">Cov(X,Y) = ${fmtNum(rho, 2)}</text>
            <text x="${rightBase + 10}" y="${my(-2.8)}" font-size="10.5" fill="var(--text-muted)">Elipsler c = 1, 2, 3</text>
          </svg>
        `;

        roEl.innerHTML = `
          <div><strong>Bsp 9.48 (ρ = ${fmtNum(rho, 2)}):</strong> f<sub>X,Y</sub>(1,1) = <strong>${fmtNum(fxy11, 4)}</strong> &nbsp;vs.&nbsp; f<sub>X</sub>(1)·f<sub>Y</sub>(1) = <strong>${fmtNum(prod11, 4)}</strong> &nbsp;⇒&nbsp; ${indep ? '<strong style="color:var(--accent-green)">f<sub>X,Y</sub> = f_X·f_Y ⇒ BAĞIMSIZ ✓</strong>' : '<strong style="color:var(--accent-red)">f<sub>X,Y</sub> ≠ f_X·f_Y ⇒ BAĞIMLI ✗</strong>'}</div>
          <div style="margin-top:4px;font-family:var(--font-sans);color:var(--text-muted)">Kareye tamamlama sayesinde y integre edilince ρ tamamen yok olur ve marjinal f_X, f_Y her ρ ∈ [0, 1) için tam N(0,1) kalır!</div>
        `;
      }
    }

    mount.querySelectorAll('.lab-preset-btn[data-ctab]').forEach((b) => {
      b.addEventListener('click', () => {
        tab = b.dataset.ctab;
        mount.querySelectorAll('.lab-preset-btn[data-ctab]').forEach((x) => x.classList.toggle('active', x === b));
        buildControls();
        render();
      });
    });
    buildControls();
    render();
  }

  /* ---------- 17. LIVE RANDOM PRACTICE GENERATOR (10 HÖMA 3 PATTERNS) ---------- */
  function initPracticeGenerator() {
    const mount = document.getElementById('practice-gen-mount');
    if (!mount) return;

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function genK1Radial() {
      const a = pick([2, 3, 4, 6]);
      const m = pick([-2, -1, 1, 2, 3]);
      const potTxt = m === -1
        ? `${a}·ln(r) + C`
        : `${fmtFrac(a, m + 1)}·r<sup>${m + 1}</sup> + C`;
      const divCoeff = a * (m + 2);
      const divTxt = divCoeff === 0
        ? '0 (ℝ³∖{0}\'da harmonik — Coulomb özelliği!)'
        : `${divCoeff}·r<sup>${m - 1}</sup>`;
      return {
        tag: 'Kap 1 • Satz 1.10 & Bsp 1.13–1.14 (Radyal Alan)',
        q: `ℝ³∖{0} üzerinde <strong>F(x) = ${a}·r<sup>${m}</sup>·ê<sub>r</sub></strong> (r = |x|) radyal simetrik vektör alanı veriliyor. (a) Bir <strong>φ(x) = ϕ(r)</strong> skaler potansiyeli (∇φ = F), (b) <strong>div F(x)</strong> değerini hesaplayınız.`,
        sol: `
          <ol>
            <li><strong>Satz 1.10 (Skalarpotential):</strong> ϕ(r) = ∫ ${a}·r<sup>${m}</sup> dr + C = <strong>${potTxt}</strong>.</li>
            <li><strong>Bsp 1.13 (n = 3 için radyal diverjans):</strong> div(f(r)ê<sub>r</sub>) = f′(r) + ((n−1)/r)·f(r) = ${a}·(${m})·r<sup>${m - 1}</sup> + (2/r)·${a}·r<sup>${m}</sup>.</li>
            <li>Ortak parantez: ${a}·(${m} + 2)·r<sup>${m - 1}</sup> = <strong>${divTxt}</strong>.</li>
            <li><strong>El ile sağlama:</strong> ∇ϕ(r) = ϕ′(r)·ê<sub>r</sub> = ${a}·r<sup>${m}</sup>·ê<sub>r</sub> = F(x) ✓</li>
          </ol>
        `,
      };
    }

    function genK1Rot() {
      const a = pick([2, 3, 4, 5]);
      const b = pick([-3, -2, 2, 4, 5]);
      const bTxt = b >= 0 ? `+ ${b}y` : `− ${Math.abs(b)}y`;
      return {
        tag: 'Kap 1 • Def 1.15 & Bem 1.19 (3D Rotation & Integrabilität)',
        q: `<strong>F(x, y, z) = (${a}yz + 2x, c·xz ${bTxt}, ${a}xy + 3z²)<sup>T</sup></strong> vektör alanının ℝ³\'te <strong>rot F = 0</strong> (integrabel) olması için <strong>c ∈ ℝ</strong> kaç olmalıdır? Bu durumda <strong>div F</strong> nedir?`,
        sol: `
          <ol>
            <li>(rot F)₁ = ∂F₃/∂y − ∂F₂/∂z = ${a}x − c·x = (${a} − c)·x.</li>
            <li>(rot F)₂ = ∂F₁/∂z − ∂F₃/∂x = ${a}y − ${a}y = 0.</li>
            <li>(rot F)₃ = ∂F₂/∂x − ∂F₁/∂y = c·z − ${a}z = (c − ${a})·z.</li>
            <li>Her (x,y,z) için rot F = 0 ⇔ <strong>c = ${a}</strong>!</li>
            <li>Diverjans: div F = ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z = 2 + (${b}) + 6z = <strong>${2 + b} + 6z</strong>.</li>
          </ol>
        `,
      };
    }

    function genK2Pot() {
      const a = pick([1, 2, 3]);
      const b = pick([1, 2, 3]);
      const d = pick([2, 3, 4, 5]);
      const p = pick([1, 2]);
      const q = pick([1, 2, 3]);
      const valEnd = a * p * p * q + b * p * q * q + d * q;
      const valStart = d;
      const ans = valEnd - valStart;
      return {
        tag: 'Kap 2 • Satz 2.11 & Lemma 2.18 (Potansiyel & 1. Hauptsatz)',
        q: `<strong>F(x, y) = (${2 * a}xy + ${b}y², ${a}x² + ${2 * b}xy + ${d})<sup>T</sup></strong> alanı için A(0, 1) noktasından B(${p}, ${q}) noktasına giden herhangi bir C¹ eğrisi γ boyunca <strong>∫<sub>γ</sub> F·dx</strong> değerini bulunuz.`,
        sol: `
          <ol>
            <li><strong>Integrabilität (ℝ² basit bağlantılı):</strong> ∂F₂/∂x = ${2 * a}x + ${2 * b}y = ∂F₁/∂y ⇒ rot F = 0 ⇒ konservatif ✓</li>
            <li><strong>Potansiyel (Lemma 2.18 — eksenler boyunca potansiyel formülü: φ(x,y,z) = ∫ F₁(t,y₀,z₀)dt + ∫ F₂(x,t,z₀)dt + ∫ F₃(x,y,t)dt):</strong> φ(x,y) = ∫ (${2 * a}xy + ${b}y²) dx = ${a}x²y + ${b}xy² + c(y).</li>
            <li>∂φ/∂y = ${a}x² + ${2 * b}xy + c′(y) = F₂ ⇒ c′(y) = ${d} ⇒ c(y) = ${d}y. Dolayısıyla <strong>φ(x,y) = ${a}x²y + ${b}xy² + ${d}y</strong>.</li>
            <li><strong>1. Hauptsatz:</strong> ∫<sub>γ</sub> F·dx = φ(${p}, ${q}) − φ(0, 1) = ${valEnd} − ${valStart} = <strong>${ans}</strong>.</li>
          </ol>
        `,
      };
    }

    function genK3Leibniz() {
      const a = pick([1, 2]);
      const b = pick([1, 2, 3]);
      const c = pick([1, 2, 3]);
      const d = pick([1, 2, 4]);
      const k3 = 2 * c * b * b;
      const k2 = 3 * b * d;
      const k1 = -(a * a * c + 2 * a * d);
      return {
        tag: 'Kap 3 • Satz 3.3 (Değişken Sınırlı Leibniz Kuralı)',
        q: `<strong>F(y) = ∫<sub>${a}y</sub><sup>${b}y²</sup> (${c}x + ${d}y) dx</strong> parametreli integralinin <strong>F′(y)</strong> türevini Leibniz kuralı ile hesaplayınız.`,
        sol: `
          <ol>
            <li><strong>İntegral içi türev:</strong> ∫<sub>${a}y</sub><sup>${b}y²</sup> (∂/∂y)(${c}x + ${d}y) dx = ∫<sub>${a}y</sub><sup>${b}y²</sup> ${d} dx = ${d * b}y² − ${d * a}y.</li>
            <li><strong>Üst sınır (β = ${b}y², β′ = ${2 * b}y):</strong> +f(${b}y², y)·${2 * b}y = (${c * b}y² + ${d}y)·${2 * b}y = +${2 * c * b * b}y³ + ${2 * b * d}y².</li>
            <li><strong>Alt sınır (α = ${a}y, α′ = ${a}):</strong> −f(${a}y, y)·${a} = −(${c * a}y + ${d}y)·${a} = −${a * a * c + a * d}y.</li>
            <li><strong>Toplam:</strong> F′(y) = <strong>${k3}y³ + ${k2}y² − ${Math.abs(k1)}y</strong>.</li>
          </ol>
        `,
      };
    }

    function genK3Normal() {
      const m = pick([1, 2]);
      const L = pick([1, 2, 3]);
      const p = pick([1, 2, 3]);
      const q = pick([1, 2, 3]);
      const num = (2 * p * m + q * m * m) * L * L * L;
      const val = num / 6;
      return {
        tag: 'Kap 3 • Def 3.17 & Satz 3.18 (2D Normalbereich)',
        q: `Üçgen bölge <strong>D = {(x, y) ∈ ℝ² : 0 ≤ x ≤ ${L}, 0 ≤ y ≤ ${m === 1 ? 'x' : m + 'x'}}</strong> üzerinde <strong>∬<sub>D</sub> (${p}x + ${q}y) dA</strong> integralini Typ II (dy dx) olarak hesaplayınız.`,
        sol: `
          <ol>
            <li><strong>İç integral (y ∈ [0, ${m === 1 ? 'x' : m + 'x'}]):</strong> ∫<sub>0</sub><sup>${m === 1 ? 'x' : m + 'x'}</sup> (${p}x + ${q}y) dy = ${p * m}x² + ${fmtFrac(q * m * m, 2)}x² = ${fmtFrac(2 * p * m + q * m * m, 2)}·x².</li>
            <li><strong>Dış integral (x ∈ [0, ${L}]):</strong> ${fmtFrac(2 * p * m + q * m * m, 2)} · [x³/3]<sub>0</sub><sup>${L}</sup> = <strong>${fmtFrac(num, 6)} ≈ ${fmtNum(val, 4)}</strong>.</li>
            <li><strong>Sağlama:</strong> |D| = ${fmtFrac(m * L * L, 2)} ve D içinde 0 ≤ ${p}x+${q}y ≤ ${(p + q * m) * L} ⇒ sonuç [0, ${fmtNum((p + q * m) * L * (m * L * L) / 2, 2)}] aralığında ✓</li>
          </ol>
        `,
      };
    }

    function genK4Stokes() {
      const p = pick([1, 2, 3, 4]);
      const q = pick([2, 3, 5]);
      const a = pick([2, 3, 4]);
      const b = pick([1, 2, 3]);
      const rotC = p + q;
      const coeff = rotC * a * b;
      return {
        tag: 'Kap 4 • Satz 4.3 & Bsp 4.8 (2D Stokes & Planimeter)',
        q: `Pozitif yönlü (CCW) elips sınırı <strong>∂E: (x/${a})² + (y/${b})² = 1</strong> boyunca <strong>∮<sub>∂E</sub> (−${p}y dx + ${q}x dy)</strong> çizgi integralini 2D Stokes (Green) teoremi ile bulunuz.`,
        sol: `
          <ol>
            <li><strong>Alan bileşenleri:</strong> P(x,y) = −${p}y, Q(x,y) = ${q}x ⇒ rot F = ∂Q/∂x − ∂P/∂y = ${q} − (−${p}) = <strong>${rotC}</strong> (sabit!).</li>
            <li><strong>Satz 4.3 (2D Stokes):</strong> ∮<sub>∂E</sub> F·dx = ∬<sub>E</sub> ${rotC} dA = ${rotC} · |E|.</li>
            <li><strong>Planimeter (Bsp 4.8):</strong> Elips alanı |E| = π·a·b = ${a * b}π ⇒ Sonuç = <strong>${coeff}π ≈ ${fmtNum(coeff * Math.PI, 4)}</strong>.</li>
          </ol>
        `,
      };
    }

    function genK7Power() {
      const c = pick([2, 3, 4, 5]);
      const m = pick([1, 2]);
      const x0 = pick([-2, -1, 1, 2]);
      const x0Txt = x0 > 0 ? `− ${x0}` : `+ ${Math.abs(x0)}`;
      const endNote = m === 2
        ? `k<sup>−2</sup> ⇒ ∑ 1/k² &lt; ∞ olduğundan her iki uçta da yakınsar (M-Test ile kapalı aralıkta düzgün yakınsak ✓).`
        : `k<sup>−1</sup> ⇒ sağ uçta (x = ${x0} + 1/${c}) harmonik seri ∑ 1/k IRAKSAR; sol uçta (x = ${x0} − 1/${c}) almaşık seri ∑ (−1)<sup>k</sup>/k YAKINSAR!`;
      return {
        tag: 'Kap 7 • Satz 7.9–7.10 (Cauchy–Hadamard & Uç Noktalar)',
        q: `<strong>∑<sub>k=1</sub><sup>∞</sup> (${c}<sup>k</sup> / k<sup>${m}</sup>) · (x ${x0Txt})<sup>k</sup></strong> kuvvet serisinin yakınsama yarıçapı <strong>R</strong>\'yi, açık yakınsama aralığını ve uç nokta davranışını belirleyiniz.`,
        sol: `
          <ol>
            <li><strong>Cauchy–Hadamard:</strong> |a<sub>k</sub>|<sup>1/k</sup> = ${c} / (k<sup>1/k</sup>)<sup>${m}</sup> → ${c} / 1 = <strong>${c}</strong> ⇒ <strong>R = 1/${c} = ${fmtNum(1 / c, 4)}</strong>.</li>
            <li><strong>Açık aralık:</strong> |x ${x0Txt}| &lt; 1/${c} ⇒ <strong>(${fmtFrac(x0 * c - 1, c)}, ${fmtFrac(x0 * c + 1, c)})</strong>; her kapalı alt aralıkta |x ${x0Txt}| ≤ r &lt; 1/${c} düzgün yakınsak (Satz 7.10: kuvvet serisi |x−x₀| ≤ r < R üzerinde düzgün yakınsar ve |x−x₀| < R'de C^∞'dur).</li>
            <li><strong>Uç noktalar:</strong> ${endNote}</li>
          </ol>
        `,
      };
    }

    function genK8Fourier() {
      const d = pick([1, 2, 3]);
      const u = pick([2, 4, 6]);
      const v = pick([-4, -2, 2, 4]);
      const w = pick([2, 4]);
      const c1Re = u / 2, c1Im = -v / 2;
      const energy = d * d + 0.5 * (u * u + v * v) + 0.5 * w * w;
      const vTxt = v >= 0 ? `+ ${v}·sin(x)` : `− ${Math.abs(v)}·sin(x)`;
      return {
        tag: 'Kap 8 • Lemma 8.4, 8.6 & Satz 8.13 (Fourier & Parseval)',
        q: `2π-periyodik reel <strong>f(x) = ${d} + ${u}·cos(x) ${vTxt} + ${w}·cos(2x)</strong> için (a) <strong>c₀, c₁, c<sub>−1</sub>, c₂</strong> kompleks katsayılarını, (b) <strong>c₁(f′)</strong> türev katsayısını, (c) Parseval ile <strong>(1/2π)∫<sub>0</sub><sup>2π</sup> |f(x)|² dx</strong> değerini bulunuz.`,
        sol: `
          <ol>
            <li><strong>Reel ↔ Kompleks (Lemma 8.4 — gerçel–karmaşık dönüşüm: c₀ = a₀/2, cₖ = ½(aₖ − ibₖ), c₋ₖ = ½(aₖ + ibₖ)):</strong> a₀/2 = ${d} ⇒ <strong>c₀ = ${d}</strong>; c₁ = ½(a₁ − ib₁) = <strong>${c1Re} ${c1Im >= 0 ? '+ ' + c1Im : '− ' + Math.abs(c1Im)}i</strong>; c<sub>−1</sub> = c̄₁ = <strong>${c1Re} ${-c1Im >= 0 ? '+ ' + Math.abs(c1Im) : '− ' + Math.abs(c1Im)}i</strong>; <strong>c₂ = ${w / 2}</strong>.</li>
            <li><strong>Türev Kuralı (Lemma 8.6 — Fourier kuralları: çift⇒bₖ=0, tek⇒aₖ=0, f(x+τ)↦e^(ikτ)cₖ, f′↦ik·cₖ):</strong> c₁(f′) = i·1·c₁ = <strong>${-c1Im} + ${c1Re}i</strong>.</li>
            <li><strong>Parseval (Satz 8.13 — karmaşık Parseval özdeşliği: ∑|cₖ|² = (1/2π)∫₀^{2π} |f(x)|² dx):</strong> |c₀|² + 2|c₁|² + 2|c₂|² = ${d * d} + ½(${u * u} + ${v * v}) + ½(${w * w}) = <strong>${fmtNum(energy, 2)}</strong>.</li>
          </ol>
        `,
      };
    }

    function genK9Bayes() {
      const pPct = pick([1, 2, 5, 10]);
      const sPct = pick([90, 95, 98]);
      const fPct = pick([2, 5, 10]);
      const p = pPct / 100, s = sPct / 100, f = fPct / 100;
      const pPos = s * p + f * (1 - p);
      const post = (s * p) / pPos;
      return {
        tag: 'Kap 9 • Satz 9.14 & Bayes (Totale Wahrscheinlichkeit)',
        q: `Bir üretim bandındaki parçaların <strong>%${pPct}</strong>\'i kusurlu (K). Bir sensör kusurlu parçayı <strong>%${sPct}</strong> olasılıkla yakalıyor (ℙ(T⁺|K)), ancak sağlam parçaya da <strong>%${fPct}</strong> yanlış alarm veriyor (ℙ(T⁺|K<sup>c</sup>)). Alarm çaldığına göre parçanın gerçekten kusurlu olma olasılığı <strong>ℙ(K|T⁺)</strong> nedir?`,
        sol: `
          <ol>
            <li><strong>Totale Wahrscheinlichkeit (Satz 9.14: Toplam Olasılık P(B)=∑P(B|Aᵢ)P(Aᵢ) & Bayes Formülü P(Aₖ|B)=P(B|Aₖ)P(Aₖ)/P(B)):</strong> ℙ(T⁺) = ℙ(T⁺|K)ℙ(K) + ℙ(T⁺|K<sup>c</sup>)ℙ(K<sup>c</sup>) = ${fmtNum(s, 2)}·${fmtNum(p, 2)} + ${fmtNum(f, 2)}·${fmtNum(1 - p, 2)} = <strong>${fmtNum(pPos, 5)}</strong>.</li>
            <li><strong>Bayes Formülü:</strong> ℙ(K|T⁺) = (${fmtNum(s * p, 5)}) / (${fmtNum(pPos, 5)}) = <strong>${fmtNum(post, 4)} (%${fmtNum(post * 100, 2)})</strong>.</li>
            <li><strong>Sezgi Kontrolü:</strong> Taban oran %${pPct} küçük olduğundan yanlış alarmlar paydada baskındır; sonuç 0 ile 1 arasında ✓</li>
          </ol>
        `,
      };
    }

    function genK9Cheb() {
      const lam = pick([4, 9, 16]);
      const sig = Math.sqrt(lam);
      const a = pick([-3, -2, 2, 3]);
      const b = pick([4, 5, 7]);
      const k = pick([2, 3, 4]);
      const thresh = k * sig;
      const cheb = 1 / (k * k);
      return {
        tag: 'Kap 9 • Def 9.32, Lemma 9.35 & Satz 9.37 (Momentler & Tschebyschew)',
        q: `<strong>X ~ P<sub>${lam}</sub></strong> (Poisson, λ = ${lam}) rastgele değişkeni için (a) <strong>Y = ${a}X + ${b}</strong> değişkeninin <strong>𝔼(Y)</strong> ve <strong>Var(Y)</strong> değerlerini, (b) Tschebyschew eşitsizliği ile <strong>ℙ(|X − ${lam}| ≥ ${thresh})</strong> üst sınırını bulunuz.`,
        sol: `
          <ol>
            <li><strong>Poisson momentleri (Bsp 9.28 & 9.33):</strong> 𝔼(X) = λ = <strong>${lam}</strong>, Var(X) = λ = <strong>${lam}</strong> (σ = √${lam} = ${sig}).</li>
            <li><strong>Lineer dönüşüm (Lemma 9.30: beklenen değerin lineerliği E(X+cY)=E(X)+cE(Y) ve monotonluğu & 9.35):</strong> 𝔼(Y) = ${a}·${lam} + ${b} = <strong>${a * lam + b}</strong>; Var(Y) = (${a})²·${lam} = <strong>${a * a * lam}</strong> (sabit +${b} varyansı değiştirmez!).</li>
            <li><strong>Tschebyschew (Satz 9.37 — Çebişev eşitsizliği: P(|X − μ| ≥ λ) ≤ σ²/λ²):</strong> ℙ(|X − ${lam}| ≥ ${thresh}) ≤ Var(X) / ${thresh}² = ${lam} / ${thresh * thresh} = <strong>1/${k * k} ≈ ${fmtNum(cheb, 4)}</strong>.</li>
          </ol>
        `,
      };
    }

    const GENS = [
      { id: 'all', label: 'Karışık (10 Kalıp)', fn: () => pick([genK1Radial, genK1Rot, genK2Pot, genK3Leibniz, genK3Normal, genK4Stokes, genK7Power, genK8Fourier, genK9Bayes, genK9Cheb])() },
      { id: 'k1rad', label: 'Kap 1 Radyal', fn: genK1Radial },
      { id: 'k1rot', label: 'Kap 1 rot=0', fn: genK1Rot },
      { id: 'k2pot', label: 'Kap 2 Potansiyel', fn: genK2Pot },
      { id: 'k3lei', label: 'Kap 3 Leibniz', fn: genK3Leibniz },
      { id: 'k3nor', label: 'Kap 3 Normalb.', fn: genK3Normal },
      { id: 'k4sto', label: 'Kap 4 Stokes 2D', fn: genK4Stokes },
      { id: 'k7pow', label: 'Kap 7 Potenzr.', fn: genK7Power },
      { id: 'k8fou', label: 'Kap 8 Fourier', fn: genK8Fourier },
      { id: 'k9bay', label: 'Kap 9 Bayes', fn: genK9Bayes },
      { id: 'k9chb', label: 'Kap 9 Tscheb.', fn: genK9Cheb },
    ];

    let activeGen = 'all';

    mount.innerHTML = `
      <div class="gen-box">
        <div class="controls-row" style="justify-content:space-between">
          <div style="display:flex;gap:6px;flex-wrap:wrap" id="genTabs">
            ${GENS.map((g) => `<button type="button" class="scenario-btn ${g.id === 'all' ? 'active' : ''}" data-gid="${g.id}">${g.label}</button>`).join('')}
          </div>
          <button type="button" class="btn primary" id="genNewBtn">Yeni Sayılar Üret</button>
        </div>
        <div id="genBody"></div>
      </div>
    `;

    const bodyEl = document.getElementById('genBody');

    function renderProblem() {
      const gObj = GENS.find((x) => x.id === activeGen) || GENS[0];
      const prob = gObj.fn();
      bodyEl.innerHTML = `
        <div class="badge" style="margin-bottom:8px">${prob.tag}</div>
        <p style="font-size:15px">${prob.q}</p>
        <details class="sol-box">
          <summary>Adım Adım Çözümü Göster</summary>
          <div class="sol-body">${prob.sol}</div>
        </details>
      `;
    }

    document.getElementById('genNewBtn').addEventListener('click', renderProblem);
    mount.querySelectorAll('.scenario-btn[data-gid]').forEach((b) => {
      b.addEventListener('click', () => {
        activeGen = b.dataset.gid;
        mount.querySelectorAll('.scenario-btn[data-gid]').forEach((x) => x.classList.toggle('active', x === b));
        renderProblem();
      });
    });

    renderProblem();
  }

  /* ---------- 18. TIMED 35-QUESTION HÖMA 3 KLAUSUR SIMULATOR (#quiz-mount, 60:00) ---------- */
  function initQuiz() {
    const mount = document.getElementById('quiz-mount');
    if (!mount) return;

    const QUESTIONS = [
      // Kap 1: Vektoranalysis (5)
      {
        cat: 'k1',
        tag: 'Kap 1.1 • Def 1.1 (Jacobimatrix & Gradient)',
        q: '1. Skaler f: ℝⁿ → ℝ fonksiyonunun Jacobimatrix\'i Df(x) ile gradyanı ∇f(x) arasındaki doğru ilişki nedir?',
        opts: [
          'Df(x) n×1 sütun vektörüdür, ∇f(x) 1×n satır vektörüdür',
          'Df(x) 1×n satır vektörüdür, ∇f(x) = (Df(x))ᵀ n×1 sütun vektörüdür',
          'Df(x) her zaman n×n simetrik Hessian matrisidir',
          '∇f(x) yalnızca f doğrusal ise tanımlıdır',
        ],
        ans: 1,
        exp: 'Def 1.1: f: ℝⁿ → ℝ için Jacobimatrix Df(x) = (∂f/∂x₁, …, ∂f/∂xₙ) bir 1×n satır vektörüdür; gradyan ise ∇f(x) = (Df(x))ᵀ sütun vektörüdür!',
      },
      {
        cat: 'k1',
        tag: 'Kap 1.2 • Def 1.9 & Satz 1.10 (Zentralfeld vs Radial)',
        q: '2. ℝⁿ∖{0} üzerinde hangi vektör alanı sınıfı Satz 1.10 (Radyal Potansiyel) gereği DAİMA bir Gradientenfeld (skaler potansiyelli) olur?',
        opts: [
          'Her Zentralfeld F(x) = g(x)·x (g herhangi bir sürekli fonksiyon)',
          'Yalnızca sürekli radialsymmetrische alanlar F(x) = f(|x|)·ê_r',
          'div F = 0 sağlayan tüm alanlar',
          'Bileşenleri pozitif olan tüm sürekli alanlar',
        ],
        ans: 1,
        exp: 'Satz 1.10: Yalnızca r = |x|\'e bağlı radialsymmetrisch F(x) = f(r)·ê_r alanları daima φ(x) = ∫ f(r) dr potansiyeline sahiptir; genel Zentralfeld\'de g(x) açıya bağlı olabileceğinden rot F ≠ 0 çıkabilir!',
      },
      {
        cat: 'k1',
        tag: 'Kap 1.3 • Bsp 1.13–1.14 (Coulomb Harmonikliği)',
        q: '3. ℝⁿ∖{0} uzayında F(x) = f(r)·ê_r için div F = f′(r) + ((n−1)/r)·f(r) formülüne göre 3D (n=3) uzayda Coulomb alanı E = (Q/(4π))·r⁻²·ê_r için div E ve Δu nedir?',
        opts: [
          'div E = −2Q/(4πr³) ≠ 0',
          'div E = +Q/(4πr³)',
          'div E = 0 ve Δu = 0 (u = Q/(4πr) ℝ³∖{0}\'da harmoniktir!)',
          'div E = 3Q/(4πr³)',
        ],
        ans: 2,
        exp: 'Bsp 1.13–1.14: f(r) = r⁻² ve n = 3 koyulunca f′(r) + (2/r)f(r) = −2r⁻³ + 2r⁻³ = 0! Dolayısıyla −Δu = div E = 0 (3D Coulomb potansiyeli harmoniktir!).',
      },
      {
        cat: 'k1',
        tag: 'Kap 1.4 • Lemma 1.18 (2D Rotation & F⊥)',
        q: '4. 2B vektör alanı F = (F₁, F₂)ᵀ ve 90° döndürülmüş F⊥ = (−F₂, F₁)ᵀ için Lemma 1.18\'deki (F⊥ İkiliği) doğru özdeşlik çifti hangisidir?',
        opts: [
          'div F = rot F⊥ ve div(F⊥) = −rot F',
          'div F = −rot F⊥ ve div(F⊥) = +rot F',
          'div F = rot F ve div(F⊥) = 0',
          'rot(F⊥) = 0 ve div(F⊥) = div F',
        ],
        ans: 0,
        exp: 'Lemma 1.18: rot(F⊥) = ∂(F₁)/∂x₁ − ∂(−F₂)/∂x₂ = ∂F₁/∂x₁ + ∂F₂/∂x₂ = div F! Ve div(F⊥) = −∂F₂/∂x₁ + ∂F₁/∂x₂ = −rot F!',
      },
      {
        cat: 'k1',
        tag: 'Kap 1.5 • Lemma 1.22–1.23 & Def 1.24 (Eichfreiheit)',
        q: '5. 3D\'de B = rot A vektör potansiyeli için A′ = A − ∇φ dönüşümü (Eichfreiheit) yapıldığında rot A′ ve div B hakkında hangisi doğrudur?',
        opts: [
          'rot A′ = B − Δφ değişir, div B = −Δφ olur',
          'rot A′ = rot A − rot(∇φ) = B (değişmez!) ve div B = div(rot A) = 0 daima sağlanır',
          'rot A′ = 0 olur ve B kaybolur',
          'Yalnızca φ sabit iken rot A′ = B kalır',
        ],
        ans: 1,
        exp: 'Lemma 1.22 (rot ∇φ = 0) ve Lemma 1.23 (div rot A = 0): A′ = A − ∇φ aynı manyetik alanı B = rot A′ üretir; üstelik div A′ = 0 (Coulomb-Eichung) seçilebilir!',
      },

      // Kap 2: Kurvenintegrale (5)
      {
        cat: 'k2',
        tag: 'Kap 2.1 • Lemma 2.3 & Bem 2.4 (Yönelim)',
        q: '6. Bir γ eğrisinin yönelimi ters çevrilirse (γ⁻¹) çizgi integrali ∫<sub>γ⁻¹</sub> F·dx ile yay uzunluğu L(γ⁻¹) nasıl değişir?',
        opts: [
          'Her ikisi de işaret değiştirir',
          '∫<sub>γ⁻¹</sub> F·dx = −∫_γ F·dx (işaret değişir!), fakat L(γ⁻¹) = +L(γ) (değişmez!)',
          'Her ikisi de aynı kalır',
          '∫<sub>γ⁻¹</sub> F·dx = 0 olur',
        ],
        ans: 1,
        exp: 'Lemma 2.3 (yeniden parametrelendirme değişmezliği: artan τ için ∫_{γ∘τ} F·dx = ∫_γ F·dx) & Bem 2.4: Vektör çizgi integrali yönelime bağlıdır ve γ⁻¹ ile eksi işaret alır; yay uzunluğu L(Γ) = ∫ |γ̇(t)| dt ise mutlak hız içerdiğinden yönelimden bağımsızdır!',
      },
      {
        cat: 'k2',
        tag: 'Kap 2.2 • Lemma 2.7 (Standardabschätzung)',
        q: '7. Uzunluğu L(Γ) = 4 olan bir Γ eğrisi üzerinde |F(x)| ≤ 3 sağlanıyorsa |∫_Γ F·dx| için Lemma 2.7\'nin (Standardabschätzung) garanti ettiği üst sınır nedir?',
        opts: ['3/4', '7', '12', '36'],
        ans: 2,
        exp: 'Lemma 2.7 (Standardabschätzung): |∫_Γ F·dx| ≤ sup<sub>x∈Γ</sub>|F(x)| · L(Γ) ≤ 3 · 4 = 12!',
      },
      {
        cat: 'k2',
        tag: 'Kap 2.3 • Satz 2.11 (1. Hauptsatz)',
        q: '8. F = ∇h olan bir gradyan alanı için A(1, 0) noktasından B(2, 3) noktasına giden herhangi bir parçalı C¹ eğrisi boyunca ∫_γ F·dx neye eşittir?',
        opts: [
          'h(1, 0) − h(2, 3)',
          'h(2, 3) − h(1, 0)',
          '½(h(2, 3) + h(1, 0))',
          'Eğrinin uzunluğu L(γ)\'ya bağlıdır',
        ],
        ans: 1,
        exp: 'Satz 2.11 (1. Hauptsatz): ∫_γ ∇h·dx = h(bitiş) − h(başlangıç) = h(2, 3) − h(1, 0); yolun şeklinden tamamen bağımsızdır!',
      },
      {
        cat: 'k2',
        tag: 'Kap 2.3 • Bsp 2.12 (Delikli Düzlem Tuzağı)',
        q: '9. Ω = ℝ²∖{0} üzerinde F(x, y) = (1/(x²+y²))·(−y, x)ᵀ alanı için hangi ifade DOĞRUDUR?',
        opts: [
          'rot F ≠ 0 olduğundan konservatif değildir',
          'rot F = 0 olduğundan ℝ²∖{0}\'da global skaler potansiyeli vardır',
          'rot F = 0\'dır, ancak orijin etrafındaki her K_R çemberinde ∮<sub>K_R</sub> F·dx = 2π ≠ 0 olduğu için konservatif DEĞİLDİR!',
          '∮<sub>K_R</sub> F·dx değeri yarıçap R ile doğru orantılıdır (2πR)',
        ],
        ans: 2,
        exp: 'Bsp 2.12: ℝ²∖{0} basit bağlantılı değildir! Her yerde rot F = 0 olsa da K_R üzerinde ∮ F·dx = ∫₀<sup>2π</sup> 1 dt = 2π (R\'den bağımsız!) ≠ 0 çıkar ⇒ konservatif değildir!',
      },
      {
        cat: 'k2',
        tag: 'Kap 2.4–2.5 • Def 2.14, 2.23 & Lemma 2.24 (Topoloji)',
        q: '10. Aşağıdaki bölgelerden hangisi BASİT BAĞLANTILI (einfach zusammenhängend) DEĞİLDİR?',
        opts: [
          'ℝ³∖{0} (orijini çıkarılmış 3B uzay)',
          'Geschnittene/geschlitzte Ebene ℝ²∖((−∞, 0] × {0})',
          'ℝ²∖{0} (orijini çıkarılmış 2B düzlem)',
          'Herhangi bir Sterngebiet (yıldız bölge)',
        ],
        ans: 2,
        exp: 'Lemma 2.24: 3B\'de bir çember tek bir nokta deliğinin (ℝ³∖{0}) etrafından kaydırılıp noktaya büzülebilir (basit bağlantılı ✓), geschlitzte Ebene yıldız bölgedir (✓), ancak ℝ²∖{0}\'daki halka orijine takılır (basit bağlantılı DEĞİL ✗)!',
      },

      // Kap 3: Param & Mehrfach (5)
      {
        cat: 'k3',
        tag: 'Kap 3.1 • Satz 3.3 (Leibnizregel)',
        q: '11. F(y) = ∫<sub>α(y)</sub><sup>β(y)</sup> f(x, y) dx için Leibniz kuralına (Satz 3.3) göre F′(y) ifadesi hangisidir?',
        opts: [
          '∫<sub>α(y)</sub><sup>β(y)</sup> (∂f/∂y) dx + f(β(y), y) − f(α(y), y)',
          '∫<sub>α(y)</sub><sup>β(y)</sup> (∂f/∂y) dx + f(β(y), y)·β′(y) − f(α(y), y)·α′(y)',
          '∫<sub>α(y)</sub><sup>β(y)</sup> (∂f/∂y) dx + f(β(y), y)·β′(y) + f(α(y), y)·α′(y)',
          'f(β(y), y)·β′(y) − f(α(y), y)·α′(y)',
        ],
        ans: 1,
        exp: 'Satz 3.3: İç türev integrali + üst sınırda +f(β,y)β′(y) ve alt sınırda −f(α,y)α′(y)! Alt sınırdaki eksi işaretini ve β′, α′ çarpanlarını asla atlama!',
      },
      {
        cat: 'k3',
        tag: 'Kap 3.2 • Bsp 3.4 & Satz 3.5 (Majorantenkriterium)',
        q: '12. Uneigentliches Parameterintegral F(x) = ∫₀^∞ f(x, t) dt için Satz 3.5\'teki Majorantenkriterium\'da majorant g(t) hangi kritik şartı sağlamalıdır?',
        opts: [
          'g(t) yalnızca t = 0\'da sonlu olmalıdır',
          '|f(x, t)| ≤ g(t) koşulu x₀ komşuluğunda x\'ten BAĞIMSIZ bir g(t) için sağlanmalı ve ∫₀^∞ g(t) dt < ∞ olmalıdır',
          'g(t) her x için farklı seçilmelidir',
          'f(x, t) sürekli ise majoranta gerek yoktur (Bsp 3.4 süreklidir)',
        ],
        ans: 1,
        exp: 'Satz 3.5 (Majorant kriteri: |f(x,t)| ≤ g(t) (ve |∂f/∂xₖ| ≤ h(t)) sağlayan x\'ten bağımsız integrallenebilir üst sınır varsa süreklilik/türev takası geçerlidir) & Bsp 3.4: f(x,t) = sin(tx)/t sürekli olduğu halde F(x) = ±π/2, 0 sıfırda süreksizdir! Majorant g(t) mutlaka x\'ten bağımsız ve integrallenebilir olmalıdır.',
      },
      {
        cat: 'k3',
        tag: 'Kap 3.3 • Satz 3.9 & Bsp 3.10 (Fubini)',
        q: '13. Bsp 3.10\'daki ∫₀<sup>2π</sup> ∫₀<sup>2π</sup> x·cos(xy) dx dy integralinde Fubini ile önce y\'ye göre integre etmek neden büyük avantaj sağlar?',
        opts: [
          'Çünkü x sabiti y\'ye göre integralde tam iç türev çarpanıdır: ∫ x·cos(xy) dy = sin(xy) doğrudan çıkar!',
          'Çünkü sınırlar sıfırlanır ve sonuç 0 olur',
          'Çünkü cos(xy) fonksiyonu x\'ten bağımsızdır',
          'Çünkü Fubini yalnızca önce dy yapılınca geçerlidir',
        ],
        ans: 0,
        exp: 'Bsp 3.10: Önce dx yaparsan kısmi integrasyon gerekir; önce dy yaparsan ∫₀<sup>2π</sup> x·cos(xy) dy = [sin(xy)]₀<sup>2π</sup> = sin(2πx) anında gelir ve sonuç (1/π)sin²(2π²) olur!',
      },
      {
        cat: 'k3',
        tag: 'Kap 3.4 • Bsp 3.16 (Cavalieri)',
        q: '14. Taban yarıçapı R, yüksekliği H olan dik koninin z yüksekliğindeki dairesel kesit alanı A(z) = π(R(1 − z/H))² ise Cavalieri prensibiyle hacmi nedir?',
        opts: [
          'π·R²·H',
          '(π/2)·R²·H',
          '(π/3)·R²·H',
          '(4π/3)·R²·H',
        ],
        ans: 2,
        exp: 'Bsp 3.16: vol(K) = ∫₀^H πR²(1 − z/H)² dz = πR²·H·[−(1−u)³/3]₀¹ = (π/3)R²H!',
      },
      {
        cat: 'k3',
        tag: 'Kap 3.5 • Def 3.17 & Bsp 3.22 (Normalbereich)',
        q: '15. D = {(x, y): 0 ≤ x ≤ 1, x² ≤ y ≤ x} bölgesi Typ I (dx dy) olarak yazıldığında integral sınırları nasıl olur?',
        opts: [
          '∫₀¹ ∫<sub>y²</sub>^y f(x, y) dx dy',
          '∫₀¹ ∫_y<sup>√y</sup> f(x, y) dx dy',
          '∫₀¹ ∫_0<sup>√y</sup> f(x, y) dx dy',
          '∫<sub>x²</sub>^x ∫₀¹ f(x, y) dx dy',
        ],
        ans: 1,
        exp: 'Def 3.17: y sabitken x sola doğru y = x doğrusuna (x = y), sağa doğru y = x² parabolüne (x = √y) dayanır ⇒ 0 ≤ y ≤ 1 ve y ≤ x ≤ √y!',
      },

      // Kap 4: 2D Integralsätze (5)
      {
        cat: 'k4',
        tag: 'Kap 4.1 • Def 4.1 & Bsp 4.2 (Ringgebiet Orientierung)',
        q: '16. Bir Ringgebiet (r₁ < |x| < r₂ halka bölgesi) için pozitif yönlendirilmiş sınır ∂D nasıl seçilir?',
        opts: [
          'Hem dış çember hem iç çember saat yönü tersine (CCW)',
          'Dış çember saat yönü tersine (CCW, +), iç çember saat yönünde (CW, −) — böylece iç bölge D daima SOLDA kalır!',
          'Dış çember saat yönünde (CW), iç çember saat yönü tersine (CCW)',
          'İç sınır ∂D\'ye dahil edilmez',
        ],
        ans: 1,
        exp: 'Def 4.1 & Bsp 4.2: Pozitif yönelimde sınır boyunca yürürken D daima SOLDA kalır! Dış sınırda CCW, iç delik sınırında ise CW yürümek gerekir.',
      },
      {
        cat: 'k4',
        tag: 'Kap 4.1 • Satz 4.3 & Bem 4.4 (Greensche Formel)',
        q: '17. Düzlemde Greensche Formel (2D Stokes) ∮<sub>∂D</sub> (P dx + Q dy) çizgi integralini hangi alan integraline dönüştürür?',
        opts: [
          '∬_D (∂P/∂x + ∂Q/∂y) dx dy',
          '∬_D (∂P/∂y − ∂Q/∂x) dx dy',
          '∬_D (∂Q/∂x − ∂P/∂y) dx dy',
          '∬_D (∂P/∂x − ∂Q/∂y) dx dy',
        ],
        ans: 2,
        exp: 'Satz 4.3 (düzlemde Stokes teoremi: ∬_D rot F dx dy = ∮_{∂D} F·dx) & Bem 4.4: ∮<sub>∂D</sub> (P dx + Q dy) = ∬_D rot(P, Q) dx dy = ∬_D (∂Q/∂x − ∂P/∂y) dx dy! İlk seçenek Gauß (div), ikinci seçenek eksi hatalıdır!',
      },
      {
        cat: 'k4',
        tag: 'Kap 4.1 • Def 4.5, Bem 4.6 & Satz 4.7 (2D Gauß)',
        q: '18. 2D Gauß teoremi ∬_D div F dx = ∮<sub>∂D</sub> (F·ν) ds eşitliği, 2D Stokes teoreminden hangi vektör dönüşümü ile doğrudan elde edilir?',
        opts: [
          'τ = ν⊥ ve div F = rot(F⊥) kullanılarak',
          'F = ∇φ alınarak',
          'rot F = div F varsayılarak',
          'ν = τ alınarak',
        ],
        ans: 0,
        exp: 'Bem 4.6 & Satz 4.7: F⊥ = (−F₂, F₁) ve τ = ν⊥ ile F·ν = F⊥·τ ve div F = rot(F⊥) olur; böylece 2D Gauß, F⊥ alanına uygulanan 2D Stokes\'tur!',
      },
      {
        cat: 'k4',
        tag: 'Kap 4.1 • Bsp 4.8 (Planimeter-Formel)',
        q: '19. Pozitif yönlü kapalı ∂D sınırı γ(t) = (x(t), y(t)) için Planimeter alan formülü |D| hangisidir?',
        opts: [
          '∮<sub>∂D</sub> (x dy − y dx)',
          '½ ∮<sub>∂D</sub> (x dy − y dx) = ½ ∫_a^b det(γ(t) | γ̇(t)) dt',
          '½ ∮<sub>∂D</sub> (x dx + y dy)',
          '2 ∮<sub>∂D</sub> (x dy + y dx)',
        ],
        ans: 1,
        exp: 'Bsp 4.8: F = ½(−y, x) için rot F = ½(1 − (−1)) = 1 ⇒ |D| = ∬_D 1 dA = ½ ∮<sub>∂D</sub> (x dy − y dx). ½ faktörü unutulursa 2|D| çıkar!',
      },
      {
        cat: 'k4',
        tag: 'Kap 4.2 • Satz 4.10 (2. Hauptsatz in ℝ²)',
        q: '20. Satz 4.10\'un (düzlemde basit bağlantılı Ω\'da rot F = 0 ⇒ F konservatif) ispatı neden 2D Stokes ile tek satırda tamamlanır?',
        opts: [
          'Her basit kapalı eğri Γ, tamamı Ω içinde kalan bir D bölgesini çevreler; Stokes ile ∮_Γ F·dx = ∬_D rot F dx = 0 çıkar!',
          'Çünkü Ω içinde hiç kapalı eğri yoktur',
          'Çünkü rot F = 0 ⇒ div F = 0 olur',
          'Çünkü tüm eğriler çemberdir',
        ],
        ans: 0,
        exp: 'Def 4.9 & Satz 4.10: Basit bağlantılılık, Γ\'nın içindeki D\'nin Ω ⊂ içinde kalmasını sağlar; bu yüzden delik yoktur ve Stokes doğrudan ∮_Γ F·dx = ∬_D 0 = 0 verir!',
      },

      // Kap 7: Folgen & Reihen (5)
      {
        cat: 'k7',
        tag: 'Kap 7.1 • Def 7.1 & Bsp 7.2 (xⁿ Karşı Örneği)',
        q: '21. [0, 1] aralığında f_n(x) = xⁿ fonksiyon dizisi için hangi ifade DOĞRUDUR?',
        opts: [
          'f(x) ≡ 0\'a düzgün yakınsar',
          'Noktasal olarak x∈[0,1) için 0, x=1 için 1 fonksiyonuna yakınsar; limit süreksiz olduğundan düzgün yakınsak DEĞİLDİR!',
          'Ne noktasal ne de düzgün yakınsaktır',
          'x = 1\'de 0\'a yakınsadığı için düzgündür',
        ],
        ans: 1,
        exp: 'Bsp 7.2 & Satz 7.4: Her f_n sürekli iken noktasal limit f(x) = 0 (x<1), 1 (x=1) süreksizdir; ayrıca sup|f_n − f| = 1 ↛ 0 ⇒ düzgün yakınsak değildir!',
      },
      {
        cat: 'k7',
        tag: 'Kap 7.2 • Satz 7.6 & Satz 7.8 (İntegral vs Türev)',
        q: '22. f_n(x) = sin(nx)/n dizisi [0, 1] üzerinde f(x) ≡ 0\'a düzgün yakınsar. Peki f_n′(x) = cos(nx) dizisi f′(x) = 0\'a yakınsar mı?',
        opts: [
          'Evet, çünkü f_n → f düzgün yakınsaktır',
          'HAYIR! Satz 7.8 (limit–türev takası: fₙ → f noktasal ve fₙ′ → g düzgün yakınsarsa f∈C¹ ve f′ = g) gereği limit–türev yer değişimi için f_n\'nin değil f_n′ türev dizisinin düzgün yakınsaması gerekir!',
          'Evet, yalnızca x = 0\'da yakınsar',
          'Hayır, çünkü sin(nx)/n sürekli değildir',
        ],
        ans: 1,
        exp: 'Satz 7.8: f_n → f düzgün yakınsaklığı integral yer değişimine (Satz 7.6 — limit–integral takası: [a,b]\'de fₙ → f düzgün yakınsaksa lim ∫_a^b fₙ dx = ∫_a^b f dx) yeter, ama türev için YETMEZ! f_n′ → g düzgün yakınsak + bir x₀\'da f_n(x₀) yakınsak olmalıdır!',
      },
      {
        cat: 'k7',
        tag: 'Kap 7.3 • Satz 7.9 (Weierstraß M-Test)',
        q: '23. ∑ₖ₌₁^∞ cos(kx) / k² serisinin ℝ üzerinde düzgün yakınsak olduğunu hangi kriter anında kanıtlar?',
        opts: [
          'Sadece lim<sub>k→∞</sub> 1/k² = 0 olması',
          'Weierstraß M-Testi: |cos(kx)/k²| ≤ 1/k² = M_k (x\'ten bağımsız) ve ∑ 1/k² < ∞',
          'Cauchy-Hadamard kuvvet serisi formülü',
          'f_k fonksiyonlarının tek olması',
        ],
        ans: 1,
        exp: 'Satz 7.9 (Weierstraß M-Test): x\'ten bağımsız M_k = 1/k² için ∑ M_k = π²/6 < ∞ olduğundan seri ℝ\'de mutlak ve düzgün yakınsaktır!',
      },
      {
        cat: 'k7',
        tag: 'Kap 7.3 • Satz 7.10 (Potenzreihe Sınır Tuzağı)',
        q: '24. Yakınsama yarıçapı R = 2 olan ∑ a_k x^k kuvvet serisi hakkında hangisi DAİMA doğrudur?',
        opts: [
          '[−2, 2] kapalı aralığında daima düzgün yakınsaktır',
          'Her r < 2 için [−r, r] aralığında düzgün yakınsak ve (−2, 2) içinde C^∞\'dir; ancak |x| = 2 uç noktaları AYRI incelenmelidir!',
          'x = 2\'de daima ıraksar',
          'Sadece x = 0\'da türevlenebilir',
        ],
        ans: 1,
        exp: 'Satz 7.10: Kuvvet serisi her |x| ≤ r < R kompakt diskinde düzgün yakınsak ve içeride C^∞\'dir; sınır |x| = R için genel kural yoktur, ayrıca test edilmelidir!',
      },
      {
        cat: 'k7',
        tag: 'Kap 7.4–7.5 • Satz 7.11 & Bem 7.14 (Banach vs L²)',
        q: '25. C⁰([a, b]; ℂ) uzayı Supremumsnorm ‖f‖_sup ile tam (Banachraum) iken, parçalı sürekli fonksiyonlarda L²-normu ‖f‖₂ = (∫ |f|²)^(1/2) hakkında hangi uyarı (Bem 7.14) kritiktir?',
        opts: [
          '‖f‖₂ hiçbir zaman 0 olamaz',
          'Sonlu sayıda noktada f(x) ≠ 0 olsa bile ∫ |f|² dx = 0 çıkabileceğinden yalnızca bir Halbnorm\'dur (yarı norm)!',
          '‖f‖₂ üçgen eşitsizliğini sağlamaz',
          'L² yakınsaklık düzgün yakınsaklıktan daha güçlüdür',
        ],
        ans: 1,
        exp: 'Bem 7.14: Tekil noktalardaki değer değişiklikleri integrali değiştirmez ⇒ ‖f‖₂ = 0 olması her yerde f(x) = 0 demek değildir (Halbnorm)! Ayrıca düzgün ⇒ L², tersi yanlıştır.',
      },

      // Kap 8: Fourierreihen (5)
      {
        cat: 'k8',
        tag: 'Kap 8.1 • Def 8.2 & Lemma 8.4 (a₀/2 & c_k)',
        q: '26. Reel 2π-periyodik f fonksiyonunun reel Fourier katsayıları a_k, b_k ile kompleks c_k katsayıları arasındaki doğru dönüşüm hangisidir?',
        opts: [
          'c₀ = a₀ ve c_k = a_k + ib_k',
          'c₀ = a₀/2 ve k ≥ 1 için c_k = ½(a_k − ib_k), c₋ₖ = ½(a_k + ib_k)',
          'c₀ = a₀/2 ve c_k = ½(a_k + ib_k)',
          'c_k = 2(a_k − ib_k)',
        ],
        ans: 1,
        exp: 'Lemma 8.4: T_N f(x) = a₀/2 + ∑(a_k cos kx + b_k sin kx). Euler formülüyle c₀ = a₀/2 ve c_k = ½(a_k − ib_k) (b_k = −2 Im c_k)!',
      },
      {
        cat: 'k8',
        tag: 'Kap 8.1 • Lemma 8.6 (Simetri & Türev Kuralı)',
        q: '27. Sürekli 2π-periyodik, parçalı C¹ ve TEK (ungerade: f(−x) = −f(x)) bir f fonksiyonu için Lemma 8.6 (5 Fourier Kuralı) ne söyler?',
        opts: [
          'Tüm b_k = 0 ve c_k(f′) = −ik·c_k(f)',
          'Tüm a_k = 0 (saf sinüs serisi) ve türev katsayısı c_k(f′) = +i·k·c_k(f)',
          'a_k = b_k olur',
          'c_k(f′) = c_k(f) / (ik)',
        ],
        ans: 1,
        exp: 'Lemma 8.6: f tek ⇒ f(x)cos(kx) tek olduğundan tüm a_k = 0! Ve kısmi integrasyonla (süreklilik sayesinde sınır terimi 0!) c_k(f′) = ik·c_k(f) çıkar!',
      },
      {
        cat: 'k8',
        tag: 'Kap 8.5 • Lemma 8.19 & Bem 8.20 (Dirichlet-Kern)',
        q: '28. Dirichlet-Kern D_N(x) = ∑<sub>|k|≤N</sub> e^(ikx) = sin((N+½)x)/sin(x/2) için hangi özellik YANLIŞTIR?',
        opts: [
          'D_N(0) = 2N + 1 ve D_N çift, 2π-periyodiktir',
          '(1/2π) ∫_0<sup>2π</sup> D_N(x) dx = 1 (her N için normalize)',
          'T_N f = D_N * f (periyodik konvolüsyon)',
          '(1/2π) ∫_0<sup>2π</sup> |D_N(x)| dx her N için 1\'e eşit kalır',
        ],
        ans: 3,
        exp: 'Bem 8.20: D_N(x) işaret değiştirdiğinden integral 1 kalır, ama mutlak değerli L¹ normu (1/2π)∫ |D_N(x)|dx → ∞ logaritmik olarak IRAKSAR (sadece sürekliliğin yetmeme nedeni)!',
      },
      {
        cat: 'k8',
        tag: 'Kap 8.5 • Satz 8.21 & Satz 8.25 (Sıçrama & Düzgünlük)',
        q: '29. Parçalı C¹ olan 2π-periyodik f fonksiyonunun x₀ sıçrama noktasında Fourier serisinin limiti nedir ve düzgün yakınsaklık (Satz 8.25) için ek hangi şart aranır?',
        opts: [
          'Limit f(x₀⁺) olur; düzgünlük için f\'nin [0, 2π]\'de sınırlı olması yeter',
          'Limit ½(f(x₀⁺) + f(x₀⁻)) orta noktasıdır; düzgün yakınsaklık için f 2π-periyodik olarak HER YERDE sürekli (özellikle f(0) = f(2π)!) olmalıdır',
          'Limit 0 olur; düzgünlük daima sağlanır',
          'Sıçrama noktasında seri daima ıraksar',
        ],
        ans: 1,
        exp: 'Satz 8.21 (noktasal yakınsaklık teoremi: parçalı C¹ periyodik f için T_N f(x) → ½(f(x⁺)+f(x⁻))) & Satz 8.25: Sıçramada seri sol/sağ limitin ortalamasına gider! [0,2π]\'de sürekli olup f(0)≠f(2π) olan fonksiyon (ör. f(x)=x) periyodik uzantıda sıçrama yapar ve düzgün yakınsamaz!',
      },
      {
        cat: 'k8',
        tag: 'Kap 8.2–8.3 • Satz 8.13 & Bem 8.14 (Parseval)',
        q: '30. Sägezahn fonksiyonu f(x) = (π−x)/2 ((0,2π)\'de) için b_k = 1/k, a_k = 0\'dır. Reel Parseval a₀²/2 + ∑(a_k²+b_k²) = (1/π)∫₀<sup>2π</sup> |f(x)|² dx formülü hangi ünlü seri toplamını verir?',
        opts: [
          '∑ₖ₌₁^∞ 1/k² = π²/12',
          '∑ₖ₌₁^∞ 1/k² = π²/6',
          '∑ₖ₌₁^∞ 1/k² = π²/4',
          '∑ₖ₌₁^∞ 1/k² = π/2',
        ],
        ans: 1,
        exp: 'Bem 8.14: (1/π)∫₀<sup>2π</sup> ((π−x)/2)² dx = (1/(4π))·(2π³/3) = π²/6 ⇒ ∑ₖ₌₁^∞ (1/k)² = π²/6! (Reel Parseval\'de sağ taraftaki 1/π katsayısına dikkat!)',
      },

      // Kap 9: Stochastik (5)
      {
        cat: 'k9',
        tag: 'Kap 9.1 • 4 Urnenmodelle (Fall iv)',
        q: '31. n farklı türden nesneden "mit Zurücklegen, ohne Reihenfolge" (geri koyarak, sırasız) k seçim yapıldığında (ör. k. mertebe kısmi türev sayısı Bsp 9.7) kaç farklı sonuç vardır?',
        opts: [
          'n^k',
          'n! / (n − k)!',
          'C(n, k)',
          'C(n + k − 1, k)',
        ],
        ans: 3,
        exp: 'Kap 9.1 Urnenmodell (iv): ω̃ᵢ = ωᵢ + i − 1 biyeksiyonu ile 1 ≤ ω₁ ≤ … ≤ ω_k ≤ n seçim sayısı C(n + k − 1, k) çıkar!',
      },
      {
        cat: 'k9',
        tag: 'Kap 9.2 • Def 9.13 & Satz 9.14 (Bağımsızlık & Bayes)',
        q: '32. Üç A, B, C olayı ikişerli bağımsız (ℙ(A∩B)=ℙ(A)ℙ(B), ℙ(A∩C)=ℙ(A)ℙ(C), ℙ(B∩C)=ℙ(B)ℙ(C)) ise hangisi DOĞRUDUR?',
        opts: [
          'A, B, C otomatik olarak birlikte (ortak) bağımsızdır',
          'Yetersizdir! Ortak bağımsızlık için ayrıca ℙ(A ∩ B ∩ C) = ℙ(A)·ℙ(B)·ℙ(C) şartı da sağlanmalıdır!',
          'A, B, C mutlaka ayrıktır (disjunkt)',
          'ℙ(A|B) = 0 olmalıdır',
        ],
        ans: 1,
        exp: 'Def 9.13: İkişerli bağımsızlık ortak bağımsızlığı garanti ETMEZ! (Ör. 2 adil parada A=1.tura, B=2.tura, C=ikisi aynı: ikişerli bağımsız ama ℙ(A∩B∩C) = 1/4 ≠ 1/8!)',
      },
      {
        cat: 'k9',
        tag: 'Kap 9.3 • Bsp 9.22 & Bem 9.25 (Poisson & Stetige ZV)',
        q: '33. Absolut-stetig (yoğunluklu f_X) bir rastgele değişken X için ℙ(X = x₀) ve Binom → Poisson limit şartı (Bsp 9.22) nedir?',
        opts: [
          'ℙ(X = x₀) = f_X(x₀) ve n→∞, p sabit iken Poisson çıkar',
          'Her x₀ ∈ ℝ için ℙ(X = x₀) = 0\'dır; Binom → Poisson limiti n → ∞, p → 0 ve n·p = λ sabit iken geçerlidir!',
          'ℙ(X = x₀) = F_X(x₀) ve λ = n/p\'dir',
          'Sürekli ZV\'de ℙ(a < X < b) ≠ ℙ(a ≤ X ≤ b)',
        ],
        ans: 1,
        exp: 'Bem 9.25 & Bsp 9.22: Sürekli ZV\'de tek nokta integrali sıfırdır (ℙ(X = x₀) = 0, bu yüzden f_X(x₀) bir olasılık değil yoğunluktur!). Poisson limiti n→∞, p→0, np=λ ile çıkar.',
      },
      {
        cat: 'k9',
        tag: 'Kap 9.4 • Lemma 9.35 & Satz 9.37 (Varianz & Tschebyschew)',
        q: '34. Var(X) = 4 olan bir ZV için Var(−3X + 5) kaçtır ve Tschebyschew eşitsizliği ℙ(|X − μ| ≥ λ) ≤ σ²/λ² hangi durumda ÖNEMSİZ (trivial) bilgi verir?',
        opts: [
          'Var(−3X + 5) = −12 + 5 = −7; λ > σ iken önemsizdir',
          'Var(−3X + 5) = 9·4 = 36; λ ≤ σ (yani σ²/λ² ≥ 1) iken üst sınır ≥ 1 olduğu için önemsizdir!',
          'Var(−3X + 5) = 12; λ = 2σ iken önemsizdir',
          'Var(−3X + 5) = 41; her λ > 0 için kesin değer verir',
        ],
        ans: 1,
        exp: 'Lemma 9.35 (varyans kuralları: Var(cX+b) = c²Var(X) ve Var(X+Y) = Var(X)+Var(Y)+2Cov(X,Y)) & Bem 9.38: Sabit +5 varyansı etkilemez, −3 çarpanı karesiyle ((−3)² = 9) çıkar ⇒ 9·4 = 36! Ve λ ≤ σ iken σ²/λ² ≥ 1 (zaten her olasılık ≤ 1!).',
      },
      {
        cat: 'k9',
        tag: 'Kap 9.5 • Lemma 9.41, Bsp 9.42 & Bsp 9.48 (Unkorreliert vs Unabhängig)',
        q: '35. İki rastgele değişken X, Y için Cov(X, Y) = 0 (unkorreliert) ise stokastik bağımsızlık ve Bsp 9.48 (korelasyonlu 2B Normal) hakkında hangisi DOĞRUDUR?',
        opts: [
          'Cov(X, Y) = 0 her zaman X ve Y\'nin bağımsız olduğunu kanıtlar',
          'Genelde Cov = 0 bağımsızlık VERMEZ (Bsp 9.42 karşı örneği!); Bsp 9.48\'deki 2D Normalde ise marjinaller her ρ için N(0,1) kalır ve bağımsızlık YALNIZ ρ = 0\'da sağlanır!',
          'Bsp 9.48\'de ρ > 0 iken marjinal f_X artık N(0,1) değildir',
          'Bağımsız değişkenlerin kovaryansı 1\'dir',
        ],
        ans: 1,
        exp: 'Lemma 9.41 (bağımsızlık ⇒ korelasyonsuzluk (Cov(X,Y)=0), ancak tersi genel olarak geçerli değildir), Bsp 9.42 & Bsp 9.48: Bağımsız ⇒ unkorreliert, ama tersi YANLIŞTIR! Bsp 9.48\'de kareye tamamlama ile f_X, f_Y hep N(0,1) çıkar; f<sub>X,Y</sub> = f_X·f_Y ise ancak ρ = 0 iken tutar!',
      },
    ];

    let answers = {};
    let showWrongOnly = false;
    let catFilter = 'all';
    let secLeft = 60 * 60;
    let timerId = null;

    function fmtClock(s) {
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    const QCATS = [
      { id: 'all', lbl: 'Tümü (35)' },
      { id: 'k1', lbl: 'Kap 1 (5)' },
      { id: 'k2', lbl: 'Kap 2 (5)' },
      { id: 'k3', lbl: 'Kap 3 (5)' },
      { id: 'k4', lbl: 'Kap 4 (5)' },
      { id: 'k7', lbl: 'Kap 7 (5)' },
      { id: 'k8', lbl: 'Kap 8 (5)' },
      { id: 'k9', lbl: 'Kap 9 (5)' },
    ];

    mount.innerHTML = `
      <div class="controls-row" style="justify-content:space-between;background:var(--surface-alt);padding:12px 15px;border-radius:10px;border:1px solid var(--border)">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <span style="font-family:var(--font-mono);font-size:18px;font-weight:800;color:var(--rwth-blue)" id="qTimer">60:00</span>
          <button type="button" class="btn primary" id="qTimerBtn">▶ Süreyi Başlat</button>
          <span style="font-weight:800;font-size:15px" id="qScore">Puan: 0 / 35 (Cevaplanan: 0)</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn" id="qWrongFilter">Sadece Yanlışları Göster</button>
          <button type="button" class="btn" id="qReset">↺ Sınavı Sıfırla</button>
        </div>
      </div>
      <div class="controls-row" style="margin-top:10px;gap:6px" id="qCatRow">
        ${QCATS.map((c) => `<button type="button" class="scenario-btn ${c.id === 'all' ? 'active' : ''}" data-qcat="${c.id}">${c.lbl}</button>`).join('')}
      </div>
      <div id="qList" style="margin-top:12px"></div>
    `;

    const timerEl = document.getElementById('qTimer');
    const timerBtn = document.getElementById('qTimerBtn');
    const scoreEl = document.getElementById('qScore');
    const wrongBtn = document.getElementById('qWrongFilter');
    const resetBtn = document.getElementById('qReset');
    const listEl = document.getElementById('qList');

    function updateTimerUI() {
      timerEl.textContent = ` ${fmtClock(secLeft)}`;
      timerEl.style.color = secLeft <= 180 ? 'var(--accent-red)' : 'var(--rwth-blue)';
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
      secLeft = 60 * 60;
      timerBtn.textContent = '▶ Süreyi Başlat';
      updateTimerUI();
      renderQuiz();
    });

    mount.querySelectorAll('.scenario-btn[data-qcat]').forEach((b) => {
      b.addEventListener('click', () => {
        catFilter = b.dataset.qcat;
        mount.querySelectorAll('.scenario-btn[data-qcat]').forEach((x) => x.classList.toggle('active', x === b));
        renderQuiz();
      });
    });

    function renderQuiz() {
      const answeredKeys = Object.keys(answers);
      const correctCount = answeredKeys.filter((k) => answers[k] === QUESTIONS[k].ans).length;
      scoreEl.textContent = `Puan: ${correctCount} / ${QUESTIONS.length} (Cevaplanan: ${answeredKeys.length})`;

      const rows = QUESTIONS.map((item, qi) => ({ item, qi })).filter(({ item, qi }) => {
        if (catFilter !== 'all' && item.cat !== catFilter) return false;
        if (!showWrongOnly) return true;
        return answers[qi] !== undefined && answers[qi] !== item.ans;
      });

      if (!rows.length) {
        listEl.innerHTML = '<div class="callout success">Bu filtrede yanlış cevapladığın bir soru yok! Harika gidiyorsun.</div>';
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

  /* ---------- 19. SAFE BOOTSTRAP ---------- */
  function safeInit(name, fn) {
    try {
      fn();
    } catch (e) {
      console.error(`[HOMA3] ${name} init error:`, e);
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
      window.goSec(secId, anchorId || undefined);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    safeInit('mountSections', mountSections);
    safeInit('initChrome', initChrome);
    safeInit('initSteppers', initSteppers);
    safeInit('initHints', initHints);
    safeInit('initMiniQuizzes', initMiniQuizzes);
    safeInit('initDeTooltips', initDeTooltips);
    safeInit('initDetector', initDetector);
    safeInit('initGlossaryAndFlashcards', initGlossaryAndFlashcards);
    safeInit('initLabVecField', initLabVecField);
    safeInit('initLabLineInt', initLabLineInt);
    safeInit('initLabNormalbereich', initLabNormalbereich);
    safeInit('initLabStokes2D', initLabStokes2D);
    safeInit('initLabFuncSeq', initLabFuncSeq);
    safeInit('initLabFourier', initLabFourier);
    safeInit('initLabUrnDist', initLabUrnDist);
    safeInit('initLabCheb2DNorm', initLabCheb2DNorm);
    safeInit('initPracticeGenerator', initPracticeGenerator);
    safeInit('initQuiz', initQuiz);
    safeInit('applyHashRoute', applyHashRoute);
    window.addEventListener('hashchange', applyHashRoute);
  });
})();
