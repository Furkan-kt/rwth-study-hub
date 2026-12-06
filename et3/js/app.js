(function () {
  'use strict';

  /* ---------- 1. SAFE STORAGE & HELPERS ---------- */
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
  function sincPi(x) {
    if (Math.abs(x) < 1e-7) return 1 - (x * x) / 6;
    return Math.sin(x) / x;
  }

  /* ---------- 2. SECTION MOUNTING & CHROME ---------- */
  const STORAGE_DONE = 'rwth_et3_done_v1';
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
    const total = navItems.length;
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
    document.querySelectorAll('.section-view').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item[data-sec]').forEach((n) => n.classList.remove('active'));
    const sec = document.getElementById(id);
    const nav = document.querySelector(`.nav-item[data-sec="${id}"]`);
    if (sec) sec.classList.add('active');
    if (nav) nav.classList.add('active');
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
    if (hidePopoverFn) hidePopoverFn();
    if (anchorId) {
      setTimeout(() => {
        const anchor = document.getElementById(anchorId);
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return;
    }
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  };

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

    const syncHeaderHeight = () => {
      const tb = document.querySelector('.topbar');
      if (!tb) return;
      const h = Math.ceil(tb.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty('--header-h', `${h}px`);
    };
    syncHeaderHeight();
    window.addEventListener('resize', syncHeaderHeight);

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

    updateProgressUI();
  }

  /* ---------- 3. LAYERED STEPPERS ---------- */
  function initSteppers() {
    document.querySelectorAll('.stepper').forEach((stepper) => {
      const items = Array.from(stepper.children).filter((el) => el.classList.contains('step-item'));
      if (!items.length) return;
      let revealedCount = 1;

      const ctrl = document.createElement('div');
      ctrl.className = 'step-controls';

      const status = document.createElement('span');
      status.style.fontSize = '13px';
      status.style.fontWeight = '700';
      status.style.color = 'var(--rwth-blue)';

      const btnWrap = document.createElement('div');
      btnWrap.style.display = 'flex';
      btnWrap.style.gap = '8px';
      btnWrap.style.flexWrap = 'wrap';

      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'step-btn primary';

      const toggleAllBtn = document.createElement('button');
      toggleAllBtn.type = 'button';
      toggleAllBtn.className = 'step-btn';

      btnWrap.appendChild(nextBtn);
      btnWrap.appendChild(toggleAllBtn);
      ctrl.appendChild(status);
      ctrl.appendChild(btnWrap);
      stepper.insertBefore(ctrl, stepper.firstChild);

      function sync() {
        items.forEach((it, idx) => {
          it.classList.toggle('revealed', idx < revealedCount);
        });
        status.textContent = `Açılan Adım: ${revealedCount} / ${items.length}`;
        const allOpen = revealedCount >= items.length;
        nextBtn.textContent = allOpen ? '✓ Tüm Adımlar Açık' : `Sonraki Adım (${revealedCount + 1}/${items.length}) ▶`;
        nextBtn.disabled = allOpen;
        nextBtn.style.opacity = allOpen ? '0.6' : '1';
        toggleAllBtn.textContent = allOpen ? 'İlk Adıma Dön ↺' : 'Hepsini Aç';
      }

      nextBtn.addEventListener('click', () => {
        if (revealedCount < items.length) {
          revealedCount++;
          sync();
        }
      });

      toggleAllBtn.addEventListener('click', () => {
        revealedCount = revealedCount >= items.length ? 1 : items.length;
        sync();
      });

      sync();
    });
  }

  /* ---------- 4. GERMAN TERM POPOVER TOOLTIPS (.de-term) ---------- */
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

  /* ---------- 5. CASIO FX-991ES PLUS 2ND ED. ET3 SIMULATOR ---------- */
  function initCasio() {
    const scList = document.getElementById('casioScenarios');
    if (!scList) {
      window.openCasioScenario = function () { window.goSec('sec-et3-casio'); };
      return;
    }

    const SCENARIOS = [
      {
        id: 'et3_hf',
        label: '0. Kompleks H(f) & |H|∠φ',
        title: 'RC-Tiefpass Frekans Yanıtı: H(f) = 1 / (1 + j·2πfRC)',
        desc: 'Örnek: 2πfRC = 2 iken H(f) = 1 / (1 + 2j) ifadesinin hem Kartezyen (0,2 − 0,4j) hem de Polar |H|∠φ değerini CMPLX modunda saniyede bul!',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP 2:CMPLX 5:EQN...', res: '', title: 'Mod Menüsünü Aç', text: 'Kompleks sayılar moduna geçmek için MODE tuşuna bas (ET3 için üstte R yani Radyan açık olsun!).' },
          { k: '2', inds: ['R', 'CMPLX', 'MATH'], expr: '', res: '0', title: '2: CMPLX Seç', text: 'Üst ekranda CMPLX göstergesi yanar.' },
          { k: 'FRAC', inds: ['R', 'CMPLX', 'MATH'], expr: '[□]/[□]', res: '', title: 'Kesir Şablonunu Aç (□/□)', text: 'Kesir tuşuyla pay/payda parantez hatasını sıfıra indir!' },
          { k: '1', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[□]', res: '', title: 'Pay: 1 Yaz', text: 'Pay kısmına 1 gir.' },
          { k: 'DOWN', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[■]', res: '', title: 'Paydaya İn (▼)', text: 'Aşağı ok tuşuyla paydaya geç.' },
          { k: '1', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[1]', res: '', title: '1 Yaz', text: 'Payda reel kısmı 1.' },
          { k: 'ADD', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[1+2]', res: '', title: '+ 2 Yaz', text: 'Toplama ve 2πfRC = 2 değerini gir.' },
          { k: 'ENG', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[1+2i]', res: '', title: 'Sanal Birim i = ENG Tuşu!', text: 'CMPLX modunda doğrudan ENG tuşuna basınca i (yani j) yazılır!' },
          { k: 'SHIFT', inds: ['S', 'R', 'CMPLX', 'MATH'], expr: '1/(1+2i)', res: '', title: 'SHIFT + 2 → 3: ▶r∠θ', text: 'Doğrudan genlik |H| ve faz φ okumak için SHIFT 2 ardından 3 (▶r∠θ) seç!' },
          { k: 'EQ', inds: ['R', 'CMPLX', 'MATH'], expr: '1/(1+2i)▶r∠θ', res: '0.4472∠-1.1071', title: 'Sonuç: |H|=1/√5 ≈ 0,4472, φ = −1,107 rad', text: 'Harika! Tek adımda hem genliği (1/√5) hem de radyan fazını (−1,1071 rad = −63,43°) buldun!' },
        ],
      },
      {
        id: 'et3_pol',
        label: '1. 4-Bölge Faz Pol(Re, Im)',
        title: '4-Bölgeli Faz φ(f) ∈ (−π, π]: Pol(−3, −4)',
        desc: 'arctan(Im/Re) 3. bölgede (−3 − 4j) yanlış +0,927 rad verir! SHIFT + Pol(Re, Im) ise otomatik −π çıkarıp tam 4-bölge açısını verir.',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP', res: '', title: 'MODE 1 (COMP) ve R (Radyan)', text: 'Pol/Rec fonksiyonları için normal COMP (MODE 1) modunda ol, üstte R yansın!' },
          { k: 'SHIFT', inds: ['S', 'R', 'MATH'], expr: '', res: '', title: 'SHIFT Bas', text: '+ tuşunun üstündeki sarı Pol( işlevini açmak için SHIFT bas.' },
          { k: 'ADD', inds: ['R', 'MATH'], expr: 'Pol(', res: '', title: '+ Tuşu = Pol(', text: 'Ekranda Pol( açılır.' },
          { k: 'NEG', inds: ['R', 'MATH'], expr: 'Pol(-3', res: '', title: 'Reel Kısım: (−) 3', text: 'Negatif işaret için (−) tuşunu kullan: −3.' },
          { k: 'SHIFT', inds: ['S', 'R', 'MATH'], expr: 'Pol(-3', res: '', title: 'SHIFT + ) = Virgül (,)', text: 'Pol içindeki argümanları ayırmak için ) tuşunun üstündeki virgül (,) kullanılır!' },
          { k: 'RP', inds: ['R', 'MATH'], expr: 'Pol(-3,', res: '', title: 'Virgül Koyuldu', text: 'Şimdi Im = −4 gireceğiz.' },
          { k: '4', inds: ['R', 'MATH'], expr: 'Pol(-3,-4)', res: '', title: 'Sanal Kısım: (−) 4 )', text: '(-) 4 ) ile kapat.' },
          { k: 'EQ', inds: ['R', 'MATH'], expr: 'Pol(-3,-4)', res: 'r=5, θ=-2.2143', title: 'Sonuç: r = 5, φ = −2,2143 rad (−126,87°)!', text: 'MÜKEMMEL! 3. bölgede arctan(4/3)−π = 0,9273−3,1416 = −2,2143 rad değerini sıfır hatayla buldun!' },
        ],
      },
      {
        id: 'et3_eqn_quad',
        label: '2. EQN Kök (RLC / Ex 4 / Butterw.)',
        title: '2. Derece Kök Bulma (MODE 5 → 3): 2p² + 5p + 12 = 0',
        desc: 'V04 Örnek 4 payı (2p²+5p+12), RLC karakteristik denklemi (Lp²+Rp+1/C=0) veya Butterworth P=2 köklerini (kompleks kökler dahil!) 5 saniyede bul.',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP ... 5:EQN ...', res: '', title: 'MODE Menüsünü Aç', text: 'Denklem çözücü moduna girmek için MODE bas.' },
          { k: '5', inds: ['R', 'EQN', 'MATH'], expr: '1:anX+bnY=cn ... 3:aX²+bX+c=0', res: '', title: '5: EQN Modu', text: '1 → 2×2 sistem, 3 → 2. derece polinom, 4 → 3. derece polinom (Butterworth P=3 için!).' },
          { k: '3', inds: ['R', 'EQN', 'MATH'], expr: 'a=0 b=0 c=0', res: '', title: '3: aX² + bX + c = 0', text: 'Şimdi sırasıyla a=2, b=5, c=12 katsayılarını giriyoruz.' },
          { k: '2', inds: ['R', 'EQN', 'MATH'], expr: 'a = 2', res: '', title: 'a = 2 [=]', text: '2 basıp = ile onayla.' },
          { k: '5', inds: ['R', 'EQN', 'MATH'], expr: 'b = 5', res: '', title: 'b = 5 [=]', text: '5 basıp = ile onayla.' },
          { k: '1', inds: ['R', 'EQN', 'MATH'], expr: 'c = 12', res: '', title: 'c = 12 [=]', text: '1 2 basıp = ile onayla.' },
          { k: 'EQ', inds: ['R', 'EQN', 'MATH'], expr: 'X₁ =', res: '-5/4 + √71/4 i', title: '= Bas → p_N,1 = −5/4 + j√71/4!', text: 'Casio kompleks kökleri bile tam köklü olarak veriyor! S⇔D ile −1,25 + 2,1065i oku.' },
          { k: 'DOWN', inds: ['R', 'EQN', 'MATH'], expr: 'X₂ =', res: '-5/4 - √71/4 i', title: '▼ Bas → p_N,2 = −5/4 − j√71/4!', text: 'Eşlenik 2. kök de hazır! (Butterworth P=3 kübik denklemler için 5 → 4 kullan!)' },
        ],
      },
      {
        id: 'et3_calc_pbz',
        label: '3. CALC İle PBZ (Zuhaltemethode)',
        title: 'CALC Tuşuyla Basit Kesir Kalıntısı: A₁ = [(p+5)/(p+3)]ₚ₌₋₁',
        desc: 'Kapatma yönteminde (Zuhaltemethode) paydayı sıfırlayan çarpanı elinle kapatıp kalan kesri X ile yaz; CALC ile p = p_P,i koy ve A_i kalıntısını saniyede doğrula!',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP', res: '', title: 'MODE 1 (COMP) Aç', text: 'Reel kutuplarda MODE 1, kompleks kutuplarda MODE 2 (CMPLX) kullanabilirsin (CALC her ikisinde çalışır!).' },
          { k: 'FRAC', inds: ['R', 'MATH'], expr: '[□]/[□]', res: '', title: 'Kesir Şablonu Aç', text: 'Kalan ifadeyi parantez hatası olmadan yaz.' },
          { k: 'ALPHA', inds: ['A', 'R', 'MATH'], expr: '[X+5]/[X+3]', res: '', title: 'ALPHA + ) = X Değişkeni', text: 'Pay: ALPHA ) + 5 → ▼ → Payda: ALPHA ) + 3 yaz.' },
          { k: 'RP', inds: ['R', 'MATH'], expr: '(X+5)/(X+3)', res: '', title: 'İfade Hazır', text: 'Artık X değerini sormak için CALC tuşuna basacağız.' },
          { k: 'CALC', inds: ['R', 'MATH'], expr: 'X?', res: '0', title: 'CALC Tuşuna Bas!', text: 'Hesap makinesi X? diye kutup noktasını sorar.' },
          { k: 'NEG', inds: ['R', 'MATH'], expr: 'X? -1', res: '', title: 'Kutup Değerini Gir: −1', text: '(−) 1 yaz (p_P,1 = −1).' },
          { k: 'EQ', inds: ['R', 'MATH'], expr: '(X+5)/(X+3)', res: '2', title: '= Bas → Kalıntı A₁ = 2!', text: '(-1+5)/(-1+3) = 4/2 = 2! Şimdi tekrar CALC basıp −3 girersen A₂ = −1 hemen çıkar!' },
        ],
      },
      {
        id: 'et3_eqn_2x2',
        label: '4. Koeffizientenvergleich (2×2)',
        title: 'Katsayı Karşılaştırma / OpAmp 2×2 Sistem: A₁ + A₂ = 1, 3A₁ + A₂ = 5',
        desc: 'V05 F.31 Katsayı Karşılaştırma (A₁(p+3)+A₂(p+1) = p+5) veya OpAmp düğüm denklemlerini MODE 5 → 1 ile anında çöz!',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP ... 5:EQN', res: '', title: 'MODE Bas', text: 'Denklem moduna geçiyoruz.' },
          { k: '5', inds: ['R', 'EQN', 'MATH'], expr: '1:anX+bnY=cn', res: '', title: '5: EQN Seç', text: '2 bilinmeyenli sistem için 1 seç.' },
          { k: '1', inds: ['R', 'EQN', 'MATH'], expr: '1: X + Y = 1 | 2: 3X + Y = 5', res: '', title: '1: 2×2 Lineer Sistem', text: 'Denklem: A₁ + A₂ = 1 (p¹ katsayısı) ve 3A₁ + A₂ = 5 (p⁰ katsayısı).' },
          { k: '1', inds: ['R', 'EQN', 'MATH'], expr: 'Satır1: 1, 1, 1', res: '', title: '1. Satırı Gir: 1 [=] 1 [=] 1 [=]', text: 'p¹ denklemi girildi.' },
          { k: '3', inds: ['R', 'EQN', 'MATH'], expr: 'Satır2: 3, 1, 5', res: '', title: '2. Satırı Gir: 3 [=] 1 [=] 5 [=]', text: 'Sabitler sağda olacak şekilde 3, 1, 5 girildi.' },
          { k: 'EQ', inds: ['R', 'EQN', 'MATH'], expr: 'X = (A₁)', res: '2', title: '= Bas → X (A₁ = 2)!', text: 'İlk katsayı A₁ = 2 bulundu!' },
          { k: 'DOWN', inds: ['R', 'EQN', 'MATH'], expr: 'Y = (A₂)', res: '-1', title: '▼ Bas → Y (A₂ = −1)!', text: 'İkinci katsayı A₂ = −1! Toplamları 2−1=1 ✓, 3(2)−1=5 ✓!' },
        ],
      },
      {
        id: 'et3_int_parseval',
        label: '5. ∫dx Fourier / Parseval Kontrolü',
        title: 'Sayısal İntegral (∫dx): S_p(1) ve Zaman Alanı Gücü L_s Kontrolü',
        desc: 'Fourier katsayısı S_p(k) = (1/T)∫ s_p(t)cos(2πkFt) dt veya Parseval zaman integrali (1/T)∫|s_p(t)|² dt hesabını COMP (R) modunda ∫dx ile doğrula!',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP', res: '', title: 'MODE 1 (COMP) + R (Radyan) Kontrolü!', text: 'DİKKAT: ∫dx tuşu CMPLX modunda ÇALIŞMAZ ve cos(2πt) için mutlaka üstte R (Radyan) olmalıdır!' },
          { k: '1', inds: ['R', 'MATH'], expr: '1', res: '', title: 'Örnek: ∫(-0.25)^(0.25) cos(2π·X) dX', text: 'T=1, T₁=1/4 kare dalganın S_p(1) reel integralini doğrulayalım.' },
          { k: 'INT', inds: ['R', 'MATH'], expr: '∫(□)^(□)(□) dX', res: '', title: '∫dx Tuşuna Bas', text: 'Belirli integral şablonu açılır.' },
          { k: 'COS', inds: ['R', 'MATH'], expr: '∫(cos(2πX)) dX', res: '', title: 'İntegrandi Yaz: cos(2·π·X)', text: 'π için SHIFT + ×10ˣ, X için ALPHA + ) bas, parantezi kapat.' },
          { k: 'NEG', inds: ['R', 'MATH'], expr: 'Alt: -0.25 | Üst: 0.25', res: '', title: 'Ok Tuşlarıyla Sınırları Gir: −0.25 ve 0.25', text: 'Alt sınırı -0.25, ▲ basıp üst sınırı 0.25 yaz.' },
          { k: 'EQ', inds: ['R', 'MATH'], expr: '∫(-0.25)^(0.25) cos(2πX) dX', res: '0.3183098862', title: '= Bas → 1/π ≈ 0,31831!', text: 'Eşitlik: sin(π/2)/π = 1/π = 0,31831! Parseval gücü ve Faltung integrallerini de birebir böyle kontrol edebilirsin!' },
        ],
      },
      {
        id: 'et3_rad_deg',
        label: '6. RAD ↔ DEG Modu Geçişi',
        title: 'ET3 Hayat Kurtarıcı Ayar: Radyan (R) ↔ Derece (D)',
        desc: 'ET3 dersindeki cos(2πFt), si(πTf) ve faz grafikleri φ(f) ∈ (−π, π] daima RADYAN (R) ister! Sınavda D modunda bırakırsan tüm trig/faz sayıları bozulur.',
        steps: [
          { k: 'SHIFT', inds: ['S', 'D', 'MATH'], expr: '', res: '', title: 'SHIFT Bas', text: 'MODE tuşunun üstündeki sarı SETUP menüsünü açacağız.' },
          { k: 'MODE', inds: ['D', 'MATH'], expr: '1:MthIO 2:LineIO 3:Deg 4:Rad', res: '', title: 'MODE (SETUP) Bas', text: 'Açı birimi seçenekleri görünür: 3:Deg, 4:Rad, 5:Gra (5 ASLA!).' },
          { k: '4', inds: ['R', 'MATH'], expr: '', res: '0', title: '4: Rad Seç (Üstte R Yanar!)', text: 'Üst ekranda küçük beyaz/siyah kutucuk içinde R harfini gör! Artık cos(2π) = +1 ve arctan(1) = π/4 ≈ 0,7854 verir!' },
          { k: 'TAN', inds: ['R', 'MATH'], expr: 'tan⁻¹(1)', res: '1/4 π', title: 'Sağlama Testi: SHIFT tan(1) =', text: 'R modunda tan⁻¹(1) doğrudan 1/4 π (0,7854) verir; D modundaysa 45 verir!' },
        ],
      },
      {
        id: 'et3_conj_conv',
        label: '7. Eşlenik & Polar ↔ Kartezyen',
        title: 'CMPLX Alt Menüsü (SHIFT 2): arg, Conjg, ▶r∠θ, ▶a+bi',
        desc: 'Fourier simetrisinde S*(−f) kontrolü veya V06/V07 fazör hesabında 2∠−45° ↔ √2−j√2 dönüşümleri tek menüdedir.',
        steps: [
          { k: 'MODE', inds: ['R', 'CMPLX', 'MATH'], expr: '', res: '0', title: 'MODE 2 (CMPLX) Açık Olsun', text: 'SHIFT 2 menüsü yalnızca CMPLX modundayken açılır.' },
          { k: '2', inds: ['R', 'CMPLX', 'MATH'], expr: '2∠(-π÷4)', res: '', title: 'Polar Sayı Gir: 2 SHIFT (−) (−π÷4)', text: 'R modunda açıyı radyan (−π/4) veya D modunda −45° girebilirsin.' },
          { k: 'SHIFT', inds: ['S', 'R', 'CMPLX', 'MATH'], expr: '2∠(-π/4)', res: '', title: 'SHIFT Bas', text: 'CMPLX komut menüsünü aç.' },
          { k: '2', inds: ['R', 'CMPLX', 'MATH'], expr: '1:arg 2:Conjg 3:▶r∠θ 4:▶a+bi', res: '', title: '2: CMPLX Menüsü', text: '1: faz açısı arg(), 2: eşlenik z*, 3: polar yap, 4: kartezyen yap.' },
          { k: '4', inds: ['R', 'CMPLX', 'MATH'], expr: '2∠(-π/4)▶a+bi', res: '√2 - √2i', title: '4: ▶a+bi Seç & = Bas', text: 'Anında √2 − √2i (≈ 1,414 − 1,414i) sonucunu alırsın!' },
        ],
      },
      {
        id: 'et3_bode_pn',
        label: '8. Bode dB & PN Faz Açısı',
        title: 'V10 F.16–21: Bode Genlik (20·log|H|) ve Allpass θ₁ − θ₂ Açısı',
        desc: 'Bode grafiğinde kesim noktası −3,01 dB hesabını (log) ve Allpass H(p)=(p−a)/(p+a) için 2. bölgedeki pay vektörü açısını Pol(−a, ω) ile sıfır hatayla bul!',
        steps: [
          { k: 'MODE', inds: ['R', 'MATH'], expr: '1:COMP', res: '', title: 'MODE 1 (COMP) + R (Radyan) Açık', text: 'log ve Pol( fonksiyonları COMP (MODE 1) ve Radyan (R) modunda çalışır.' },
          { k: '2', inds: ['R', 'MATH'], expr: '20', res: '', title: '2 0 × log( Yaz', text: 'Bode dB formülü: |H| [dB] = 20 · log₁₀|H(f)|.' },
          { k: 'LOG', inds: ['R', 'MATH'], expr: '20log(1÷√2)', res: '-3.0103', title: 'log(1/√2) = −3,0103 dB (Kesim Noktası!)', text: 'RC ve Butterworth kesim frekansında 20·log(1/√2) ≈ −3,01 dB! Şimdi Allpass a=1, ω=2 için θ₁ = ∠(−1+2j) bulalım:' },
          { k: 'SHIFT', inds: ['S', 'R', 'MATH'], expr: 'Pol(', res: '', title: 'SHIFT + = Pol(Re, Im)', text: 'Pay vektörü (jω − a) = −1 + 2j, 2. bölgededir (Re < 0!).' },
          { k: 'ADD', inds: ['R', 'MATH'], expr: 'Pol(-1,2)', res: 'r=2.2361, θ=2.0344', title: 'Pol(−1, 2) = θ₁ = +2,0344 rad (+116,57°)', text: 'Payda Pol(1, 2) ise θ₂ = +1,1071 rad verir ⇒ φ = θ₁ − θ₂ = +0,9273 rad (Tam +π − 2·arctan(2))!' },
        ],
      },
      {
        id: 'et3_iir_dft',
        label: '9. IIR |H_a(f)| & DFT W_M',
        title: 'V12 F.24, 40: IIR H_a(f) = 1/(1−be^(−j2πf)) & DFT Döndürme Faktörü W_M',
        desc: '1. derece IIR filtresinin (b=0,5, f=1/6) kompleks frekans yanıtını ve Radix-2 DFT faktörü W₈³ = e^(−j2π·3/8) değerini CMPLX modunda anında hesapla!',
        steps: [
          { k: 'MODE', inds: ['R', 'CMPLX', 'MATH'], expr: '2:CMPLX', res: '0', title: 'MODE 2 (CMPLX) + R (Radyan)', text: 'Kompleks fazör açısı için CMPLX ve Radyan (R) modunu aç.' },
          { k: 'FRAC', inds: ['R', 'CMPLX', 'MATH'], expr: '[1]/[1-0.5∠(-π÷3)]', res: '', title: '1 / (1 − 0,5∠(−π/3)) Gir', text: 'b=0,5, f=1/6 ⇒ 2πf = π/3. Açı sembolü ∠ için SHIFT + (−) bas, içine (−π÷3) yaz!' },
          { k: 'NEG', inds: ['S', 'R', 'CMPLX', 'MATH'], expr: '1/(1-0.5∠(-π/3))', res: '', title: 'SHIFT + 2 → 3: ▶r∠θ Seç', text: 'Genlik ve faz okumak için polar dönüşümü seçiyoruz.' },
          { k: 'EQ', inds: ['R', 'CMPLX', 'MATH'], expr: '▶r∠θ', res: '1.1547∠-0.5236', title: 'Sonuç: |H_a(1/6)| = 2/√3 ≈ 1,1547, φ = −π/6 (−30°)!', text: 'cos(2πf)=b=0,5 noktasındaki tam maksimum faz sapması (−30° = −π/6 rad) doğrulandı!' },
          { k: '2', inds: ['R', 'CMPLX', 'MATH'], expr: '1∠(-3π÷4)▶a+bi', res: '-0.7071-0.7071i', title: 'DFT W₈³ = 1∠(−6π/8) = −0,7071 − 0,7071i!', text: 'DFT/FFT sorularında W_M^(nk) = 1∠(−2πnk/M) yazıp ▶a+bi ile Kartezyen vektörleri anında çıkar!' },
        ],
      },
    ];

    let curScIdx = 0;
    let curStepIdx = 0;
    let playTimer = null;

    const inds = ['S', 'A', 'D', 'R', 'CMPLX', 'EQN', 'MAT', 'VCT', 'MATH'];

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const pb = document.getElementById('casioPlay');
      if (pb) pb.textContent = '▶ Otomatik Oynat';
    }

    function renderCasio() {
      const sc = SCENARIOS[curScIdx];
      const st = sc.steps[curStepIdx];
      document.getElementById('casioTitle').textContent = sc.title;
      document.getElementById('casioDesc').textContent = sc.desc;

      scList.querySelectorAll('.scenario-btn').forEach((b, i) => b.classList.toggle('active', i === curScIdx));

      const pillsEl = document.getElementById('casioPills');
      pillsEl.innerHTML = sc.steps.map((s, i) =>
        `<button type="button" class="step-pill ${i === curStepIdx ? 'current' : i < curStepIdx ? 'done' : ''}" data-st="${i}">${i + 1}. ${s.k}</button>`
      ).join('');
      pillsEl.querySelectorAll('.step-pill').forEach((b) => {
        b.addEventListener('click', () => { stopPlay(); curStepIdx = parseInt(b.dataset.st, 10); renderCasio(); });
      });

      inds.forEach((ind) => {
        const el = document.getElementById(`ind-${ind}`);
        if (el) el.classList.toggle('on', st.inds.includes(ind));
      });
      document.getElementById('lcdExpr').textContent = st.expr || ' ';
      document.getElementById('lcdRes').textContent = st.res || ' ';
      document.getElementById('casioStepTitle').textContent = `Adım ${curStepIdx + 1} / ${sc.steps.length}: ${st.title}`;
      document.getElementById('casioStepText').textContent = st.text;

      document.querySelectorAll('#casioBody .ckey').forEach((k) => {
        k.classList.toggle('highlight', k.dataset.k === st.k);
      });
    }

    scList.innerHTML = SCENARIOS.map((sc, i) =>
      `<button type="button" class="scenario-btn ${i === 0 ? 'active' : ''}" data-sc="${i}">${sc.label}</button>`
    ).join('');
    scList.querySelectorAll('.scenario-btn').forEach((b) => {
      b.addEventListener('click', () => {
        stopPlay();
        curScIdx = parseInt(b.dataset.sc, 10);
        curStepIdx = 0;
        renderCasio();
      });
    });

    document.getElementById('casioPrev').addEventListener('click', () => {
      stopPlay();
      if (curStepIdx > 0) curStepIdx--;
      renderCasio();
    });
    document.getElementById('casioNext').addEventListener('click', () => {
      stopPlay();
      const max = SCENARIOS[curScIdx].steps.length - 1;
      curStepIdx = curStepIdx < max ? curStepIdx + 1 : 0;
      renderCasio();
    });
    document.getElementById('casioReset').addEventListener('click', () => {
      stopPlay(); curStepIdx = 0; renderCasio();
    });
    document.getElementById('casioPlay').addEventListener('click', () => {
      if (playTimer) { stopPlay(); return; }
      const pb = document.getElementById('casioPlay');
      pb.textContent = 'Durdur';
      playTimer = setInterval(() => {
        const max = SCENARIOS[curScIdx].steps.length - 1;
        if (curStepIdx < max) { curStepIdx++; renderCasio(); }
        else { stopPlay(); }
      }, 1500);
    });

    document.querySelectorAll('#casioBody .ckey').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = SCENARIOS[curScIdx];
        if (btn.dataset.k === sc.steps[curStepIdx].k && curStepIdx < sc.steps.length - 1) {
          stopPlay();
          curStepIdx++;
          renderCasio();
        }
      });
    });

    window.openCasioScenario = function (idx) {
      stopPlay();
      const n = parseInt(idx, 10);
      curScIdx = (Number.isFinite(n) && n >= 0 && n < SCENARIOS.length) ? n : 0;
      curStepIdx = 0;
      window.goSec('sec-et3-casio');
      renderCasio();
    };

    renderCasio();
  }

  /* ---------- 6. SVG DRAWING HELPERS ---------- */
  function makePolylinePoints(xs, ys, mapX, mapY) {
    const pts = [];
    for (let i = 0; i < xs.length; i++) {
      if (Number.isFinite(ys[i])) {
        pts.push(`${mapX(xs[i]).toFixed(2)},${mapY(ys[i]).toFixed(2)}`);
      }
    }
    return pts.join(' ');
  }

  /* ---------- 7. LAB 1: SIGNAL TRANSFORM EXPLORER (#lab-sig-transform) ---------- */
  function initLabSigTransform() {
    const mount = document.getElementById('lab-sig-transform');
    if (!mount) return;

    let kind = 's2';
    let a = -1;
    let b = 1;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 1: s(a·t + b) Zaman Dönüşümü Gezgini (V01 F.19–21)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Kesikli gri: orijinal s(t) • Kalın mavi: dönüşmüş s(a·t + b)</div>
          </div>
          <span class="slide-badge">LAB 1</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-p="s2_1mt">s₂(1−t) [F.21 Tuzak!]</button>
          <button type="button" class="lab-preset-btn" data-p="s2_tp1">s₂(t+1)</button>
          <button type="button" class="lab-preset-btn" data-p="s2_id">s₂(t) Orijinal</button>
          <button type="button" class="lab-preset-btn" data-p="rect_id">rect(t)</button>
          <button type="button" class="lab-preset-btn" data-p="rect_sh">rect(0.5t − 0.5)</button>
          <button type="button" class="lab-preset-btn" data-p="tri_id">Λ(t) Üçgen</button>
        </div>
        <div class="lab-controls">
          <div class="lab-slider-row">
            <span>Baz Sinyal:</span>
            <select id="l1Kind" style="padding:5px 8px;border-radius:6px;border:1px solid var(--border);background:var(--surface-alt);color:var(--text);font-weight:700">
              <option value="s2">s₂(t) Yamuk [0..2]</option>
              <option value="rect">rect(t) Dikdörtgen</option>
              <option value="tri">Λ(t) Üçgen</option>
            </select>
          </div>
          <label class="lab-slider-row">
            <span>Ölçek a: <code id="l1AVal">-1.00</code></span>
            <input type="range" id="l1ASlider" min="-2" max="2" step="0.25" value="-1" />
          </label>
          <label class="lab-slider-row">
            <span>Öteleme b: <code id="l1BVal">+1.00</code></span>
            <input type="range" id="l1BSlider" min="-3" max="3" step="0.5" value="1" />
          </label>
        </div>
        <div class="lab-svg-wrap" id="l1SvgWrap"></div>
        <div class="lab-readout" id="l1Readout"></div>
      </div>
    `;

    const kindSel = document.getElementById('l1Kind');
    const aSl = document.getElementById('l1ASlider');
    const bSl = document.getElementById('l1BSlider');
    const aLbl = document.getElementById('l1AVal');
    const bLbl = document.getElementById('l1BVal');
    const svgWrap = document.getElementById('l1SvgWrap');
    const readout = document.getElementById('l1Readout');

    function evalBase(k, tau) {
      if (k === 's2') {
        if (tau >= 0 && tau <= 1) return 1;
        if (tau > 1 && tau <= 2) return 2 - tau;
        return 0;
      }
      if (k === 'rect') return Math.abs(tau) <= 0.5 ? 1 : 0;
      return Math.abs(tau) <= 1 ? 1 - Math.abs(tau) : 0;
    }

    function sampleCurve(fn, tMin, tMax, criticalTs) {
      const ts = new Set();
      const N = 320;
      for (let i = 0; i <= N; i++) ts.add(tMin + (i / N) * (tMax - tMin));
      criticalTs.forEach((tc) => {
        if (tc >= tMin && tc <= tMax) {
          ts.add(tc - 1e-4);
          ts.add(tc);
          ts.add(tc + 1e-4);
        }
      });
      const sorted = Array.from(ts).sort((x, y) => x - y);
      return { xs: sorted, ys: sorted.map(fn) };
    }

    function mapInterval(L, R, aa, bb) {
      const t1 = (L - bb) / aa;
      const t2 = (R - bb) / aa;
      return [Math.min(t1, t2), Math.max(t1, t2)];
    }

    function render() {
      aLbl.textContent = a.toFixed(2);
      bLbl.textContent = (b >= 0 ? '+' : '') + b.toFixed(2);
      kindSel.value = kind;

      const W = 640, H = 250;
      const padL = 46, padR = 20, padT = 20, padB = 34;
      const tMin = -3.5, tMax = 3.5, yMin = -0.25, yMax = 1.35;
      const mx = (t) => padL + ((t - tMin) / (tMax - tMin)) * (W - padL - padR);
      const my = (y) => H - padB - ((y - yMin) / (yMax - yMin)) * (H - padT - padB);

      const baseCorners = kind === 's2' ? [0, 1, 2] : kind === 'rect' ? [-0.5, 0.5] : [-1, 0, 1];
      const transCorners = baseCorners.map((tau) => (tau - b) / a);

      const orig = sampleCurve((t) => evalBase(kind, t), tMin, tMax, baseCorners);
      const trans = sampleCurve((t) => evalBase(kind, a * t + b), tMin, tMax, transCorners);

      let grid = '';
      for (let tx = -3; tx <= 3; tx++) {
        const px = mx(tx);
        grid += `<line x1="${px}" y1="${padT}" x2="${px}" y2="${H - padB}" stroke="var(--border)" stroke-width="1"/>`;
        grid += `<text x="${px}" y="${H - 14}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${tx}</text>`;
      }
      [0, 0.5, 1].forEach((yv) => {
        const py = my(yv);
        grid += `<line x1="${padL}" y1="${py}" x2="${W - padR}" y2="${py}" stroke="var(--border)" stroke-width="1"/>`;
        grid += `<text x="${padL - 8}" y="${py + 4}" text-anchor="end" font-size="11" fill="var(--text-muted)">${yv}</text>`;
      });

      const polyOrig = makePolylinePoints(orig.xs, orig.ys, mx, my);
      const polyTrans = makePolylinePoints(trans.xs, trans.ys, mx, my);

      const signStr = b === 0 ? '' : b > 0 ? ` + ${b}` : ` − ${Math.abs(b)}`;
      const exprStr = `${kind === 's2' ? 's₂' : kind === 'rect' ? 'rect' : 'Λ'}(${a === 1 ? '' : a === -1 ? '−' : a}t${signStr})`;

      svgWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${grid}
          <line x1="${padL}" y1="${my(0)}" x2="${W - padR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.6"/>
          <line x1="${mx(0)}" y1="${padT}" x2="${mx(0)}" y2="${H - padB}" stroke="var(--text)" stroke-width="1.6"/>
          <text x="${W - padR - 4}" y="${my(0) - 6}" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">t →</text>
          <polyline points="${polyOrig}" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="6,4"/>
          <polyline points="${polyTrans}" fill="none" stroke="var(--rwth-blue)" stroke-width="3.2"/>
          <g font-size="11.5" font-weight="700">
            <line x1="${padL + 10}" y1="14" x2="${padL + 36}" y2="14" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="${padL + 42}" y="18" fill="var(--text-muted)">Orijinal</text>
            <line x1="${padL + 110}" y1="14" x2="${padL + 136}" y2="14" stroke="var(--rwth-blue)" stroke-width="3"/>
            <text x="${padL + 142}" y="18" fill="var(--rwth-blue)">${escHtml(exprStr)}</text>
          </g>
        </svg>
      `;

      let detail = '';
      if (kind === 's2') {
        const [d1, d2] = mapInterval(0, 1, a, b);
        const [r1, r2] = mapInterval(1, 2, a, b);
        detail = `Düz kısım (s₂=1): t ∈ [${fmtNum(d1, 2)}, ${fmtNum(d2, 2)}] | Rampa kısmı (2−τ): t ∈ [${fmtNum(r1, 2)}, ${fmtNum(r2, 2)}]`;
      } else if (kind === 'rect') {
        const [s1, s2] = mapInterval(-0.5, 0.5, a, b);
        detail = `Aktif dikdörtgen aralığı (değer = 1): t ∈ [${fmtNum(s1, 2)}, ${fmtNum(s2, 2)}], genişlik = ${fmtNum(1 / Math.abs(a), 2)}`;
      } else {
        const [t1, t2] = mapInterval(-1, 1, a, b);
        const peak = -b / a;
        detail = `Üçgen tabanı: t ∈ [${fmtNum(t1, 2)}, ${fmtNum(t2, 2)}] | Tepe noktası (değer = 1): t = ${fmtNum(peak, 2)}`;
      }
      const reflNote = a < 0
        ? ' a &lt; 0 olduğundan zaman ters çevrildi (Spiegelung) ve eşitsizlik yönleri döndü!'
        : '';
      readout.innerHTML = `<div><strong>Yerine Koyma:</strong> τ = (${a})·t + (${b}) &nbsp;⇒&nbsp; ${detail}${reflNote}</div>`;
    }

    const presets = {
      s2_1mt: { k: 's2', a: -1, b: 1 },
      s2_tp1: { k: 's2', a: 1, b: 1 },
      s2_id: { k: 's2', a: 1, b: 0 },
      rect_id: { k: 'rect', a: 1, b: 0 },
      rect_sh: { k: 'rect', a: 0.5, b: -0.5 },
      tri_id: { k: 'tri', a: 1, b: 0 },
    };

    mount.querySelectorAll('.lab-preset-btn[data-p]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = presets[btn.dataset.p];
        if (!p) return;
        kind = p.k; a = p.a; b = p.b;
        aSl.value = a; bSl.value = b;
        mount.querySelectorAll('.lab-preset-btn').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    kindSel.addEventListener('change', () => { kind = kindSel.value; render(); });
    aSl.addEventListener('input', () => {
      let val = parseFloat(aSl.value);
      if (Math.abs(val) < 0.1) val = val >= 0 ? 0.25 : -0.25;
      a = val;
      aSl.value = a;
      render();
    });
    bSl.addEventListener('input', () => { b = parseFloat(bSl.value); render(); });

    render();
  }

  /* ---------- 8. LAB 2: RC-TIEFPASS EXPLORER (#lab-rc-explorer) ---------- */
  function initLabRcExplorer() {
    const mount = document.getElementById('lab-rc-explorer');
    if (!mount) return;

    let Rk = 1.0;
    let Cu = 1.0;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 2: RC-Tiefpass Frekans &amp; Zaman Yanıtı Gezgini (V01 F.26–33)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">|H(F)|, φ(F), Sprungantwort h_ε(t) ve Impulsantwort h(t) — ±1/(RC) kesim işaretçileriyle</div>
          </div>
          <span class="slide-badge">LAB 2</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-rc="1,1">τ = 1 ms (1 kΩ, 1 µF)</button>
          <button type="button" class="lab-preset-btn" data-rc="5,2">τ = 10 ms (5 kΩ, 2 µF)</button>
          <button type="button" class="lab-preset-btn" data-rc="10,5">τ = 50 ms (10 kΩ, 5 µF)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Direnç R: <code id="l2RVal">1.0 kΩ</code></span>
            <input type="range" id="l2R" min="0.5" max="10" step="0.5" value="1" />
          </label>
          <label class="lab-slider-row">
            <span>Kondansatör C: <code id="l2CVal">1.0 µF</code></span>
            <input type="range" id="l2C" min="0.1" max="10" step="0.1" value="1" />
          </label>
        </div>
        <div class="grid-2" id="l2Charts"></div>
        <div class="lab-readout" id="l2Readout"></div>
      </div>
    `;

    const rSl = document.getElementById('l2R');
    const cSl = document.getElementById('l2C');
    const rLbl = document.getElementById('l2RVal');
    const cLbl = document.getElementById('l2CVal');
    const chartsEl = document.getElementById('l2Charts');
    const readout = document.getElementById('l2Readout');

    function miniSvg(title, xLabel, yLabel, xMin, xMax, yMin, yMax, fn, markers, extraLines) {
      const W = 310, H = 175, pL = 42, pR = 14, pT = 24, pB = 26;
      const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
      const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);
      const xs = [], ys = [];
      for (let i = 0; i <= 180; i++) {
        const xv = xMin + (i / 180) * (xMax - xMin);
        xs.push(xv);
        ys.push(fn(xv));
      }
      const pts = makePolylinePoints(xs, ys, mx, my);
      const xAxisY = Math.max(pT, Math.min(H - pB, my(0)));
      const yAxisX = Math.max(pL, Math.min(W - pR, mx(0)));

      let mkHtml = '';
      (extraLines || []).forEach((ln) => {
        mkHtml += `<line x1="${mx(ln.x1).toFixed(1)}" y1="${my(ln.y1).toFixed(1)}" x2="${mx(ln.x2).toFixed(1)}" y2="${my(ln.y2).toFixed(1)}" stroke="${ln.col}" stroke-width="1.5" stroke-dasharray="4,3"/>`;
      });
      (markers || []).forEach((m) => {
        const cx = mx(m.x), cy = my(m.y);
        mkHtml += `<line x1="${cx}" y1="${xAxisY}" x2="${cx}" y2="${cy}" stroke="${m.col}" stroke-width="1.2" stroke-dasharray="3,3"/>`;
        mkHtml += `<circle cx="${cx}" cy="${cy}" r="4" fill="${m.col}"/>`;
        if (m.lbl) mkHtml += `<text x="${cx + 4}" y="${cy - 6}" font-size="9.5" font-weight="700" fill="${m.col}">${escHtml(m.lbl)}</text>`;
      });

      return `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">${title}</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${pL}" y="${pT}" width="${W - pL - pR}" height="${H - pT - pB}" fill="none" stroke="var(--border)"/>
            <line x1="${pL}" y1="${xAxisY}" x2="${W - pR}" y2="${xAxisY}" stroke="var(--text-muted)" stroke-width="1.2"/>
            <line x1="${yAxisX}" y1="${pT}" x2="${yAxisX}" y2="${H - pB}" stroke="var(--text-muted)" stroke-width="1.2"/>
            ${mkHtml}
            <polyline points="${pts}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
            <text x="${W - pR}" y="${xAxisY - 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${escHtml(xLabel)}</text>
            <text x="${yAxisX + 4}" y="${pT + 10}" font-size="10" fill="var(--text-muted)">${escHtml(yLabel)}</text>
          </svg>
        </div>
      `;
    }

    function render() {
      const R = Rk * 1000;
      const C = Cu * 1e-6;
      const tau = R * C;
      const wc = 1 / tau;
      const fc = wc / (2 * Math.PI);
      const tauMs = tau * 1000;

      rLbl.textContent = `${Rk.toFixed(1)} kΩ`;
      cLbl.textContent = `${Cu.toFixed(1)} µF`;

      const wMax = 3 * wc;
      const invSqrt2 = 1 / Math.sqrt(2);

      const s1 = miniSvg(
        '1) Genlik Yanıtı |H(F)| (V01 F.30)',
        '2πF',
        '|H|',
        -wMax, wMax, -0.05, 1.15,
        (w) => 1 / Math.sqrt(1 + (w * tau) * (w * tau)),
        [
          { x: wc, y: invSqrt2, col: '#d97706', lbl: '1/(RC) → 0.707' },
          { x: -wc, y: invSqrt2, col: '#d97706', lbl: '-1/(RC)' },
        ]
      );

      const s2 = miniSvg(
        '2) Faz Yanıtı φ(F) [rad] (V01 F.30)',
        '2πF',
        'φ',
        -wMax, wMax, -1.75, 1.75,
        (w) => -Math.atan(w * tau),
        [
          { x: wc, y: -Math.PI / 4, col: '#dc2626', lbl: '-π/4' },
          { x: -wc, y: Math.PI / 4, col: '#dc2626', lbl: '+π/4' },
        ],
        [
          { x1: -wMax, y1: Math.PI / 2, x2: wMax, y2: Math.PI / 2, col: 'var(--text-muted)' },
          { x1: -wMax, y1: -Math.PI / 2, x2: wMax, y2: -Math.PI / 2, col: 'var(--text-muted)' },
        ]
      );

      const tMax = 5.2 * tau;
      const s3 = miniSvg(
        '3) Sprungantwort h_ε(t) = (1 − e^(-t/RC))ε(t)',
        't',
        'h_ε',
        -0.4 * tau, tMax, -0.05, 1.15,
        (t) => (t < 0 ? 0 : 1 - Math.exp(-t / tau)),
        [
          { x: tau, y: 1 - Math.exp(-1), col: '#15803d', lbl: 'τ: 63.2%' },
          { x: 5 * tau, y: 1 - Math.exp(-5), col: '#0098a1', lbl: '5τ: 99.3%' },
        ]
      );

      const hPeak = 1 / tau;
      const s4 = miniSvg(
        '4) Impulsantwort h(t) = (1/RC)e^(-t/RC)ε(t)',
        't',
        'h(t)',
        -0.4 * tau, tMax, -0.08 * hPeak, 1.15 * hPeak,
        (t) => (t < 0 ? 0 : (1 / tau) * Math.exp(-t / tau)),
        [
          { x: 0, y: hPeak, col: '#0098a1', lbl: '1/RC' },
          { x: tau, y: 0, col: '#d97706', lbl: 'teğet → τ' },
        ],
        [{ x1: 0, y1: hPeak, x2: tau, y2: 0, col: '#d97706' }]
      );

      chartsEl.innerHTML = s1 + s2 + s3 + s4;
      readout.innerHTML = `
        <div>
          <strong>Zaman Sabiti τ = R·C:</strong> ${fmtNum(tauMs, 2)} ms &nbsp;|&nbsp;
          <strong>Kesim Açısal Frekansı ω_c = 1/(RC):</strong> ${fmtNum(wc, 1)} rad/s &nbsp;|&nbsp;
          <strong>Kesim Frekansı f_c = 1/(2πRC):</strong> ${fmtNum(fc, 2)} Hz &nbsp;|&nbsp;
          <strong>Başlangıç Dürtü Yüksekliği h(0+):</strong> ${fmtNum(hPeak, 1)} s⁻¹
        </div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-rc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [rv, cv] = btn.dataset.rc.split(',').map(Number);
        Rk = rv; Cu = cv;
        rSl.value = Rk; cSl.value = Cu;
        mount.querySelectorAll('.lab-preset-btn').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    rSl.addEventListener('input', () => { Rk = parseFloat(rSl.value); render(); });
    cSl.addEventListener('input', () => { Cu = parseFloat(cSl.value); render(); });

    render();
  }

  /* ---------- 9. LAB 3: ANIMATED CONVOLUTION VISUALIZER (#lab-convolution) ---------- */
  function initLabConvolution() {
    const mount = document.getElementById('lab-convolution');
    if (!mount) return;

    let preset = 'rect_rect';
    let tCur = 0.5;
    let timer = null;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 3: Animasyonlu Faltung (Konvolüsyon) Görselleştirici (V01 F.45–49 • V02 F.11–14)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Üst grafik: s(τ) ve ters çevrilip kaydırılan h(t−τ) örtüşmesi • Alt grafik: integral alanı g(t) = ∫ s(τ)h(t−τ) dτ</div>
          </div>
          <span class="slide-badge">LAB 3</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-conv="rect_rect">rect(t) * rect(t − 0.5) [F.49a]</button>
          <button type="button" class="lab-preset-btn" data-conv="rect3_rect">rect(t/3) * rect(t − 0.5) [F.49b]</button>
          <button type="button" class="lab-preset-btn" data-conv="rect_rc">rect_T₀ * h_RC(t) [V02 F.11–14]</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Kaydırma Zamanı t: <code id="l3TVal">0.50</code></span>
            <input type="range" id="l3T" min="-2.5" max="3.8" step="0.05" value="0.5" />
          </label>
          <button type="button" class="btn primary" id="l3Play">▶ Oynat</button>
          <button type="button" class="btn" id="l3Reset">↺ Başa Al</button>
        </div>
        <div class="lab-svg-wrap" id="l3TopWrap"></div>
        <div class="lab-svg-wrap" id="l3BotWrap"></div>
        <div class="lab-readout" id="l3Readout"></div>
      </div>
    `;

    const tSl = document.getElementById('l3T');
    const tLbl = document.getElementById('l3TVal');
    const playBtn = document.getElementById('l3Play');
    const resetBtn = document.getElementById('l3Reset');
    const topWrap = document.getElementById('l3TopWrap');
    const botWrap = document.getElementById('l3BotWrap');
    const readout = document.getElementById('l3Readout');

    const T0 = 1.5;
    const RC = 1.0;

    function getPresetData(p) {
      if (p === 'rect_rect') {
        return {
          s: (tau) => (Math.abs(tau) <= 0.5 ? 1 : 0),
          h: (u) => (u >= 0 && u <= 1 ? 1 : 0),
          g: (t) => {
            if (t >= -0.5 && t <= 0.5) return t + 0.5;
            if (t > 0.5 && t <= 1.5) return 1.5 - t;
            return 0;
          },
          sCrit: [-0.5, 0.5],
          hCrit: (t) => [t - 1, t],
          intervalBadge: (t) => {
            if (t < -0.5) return 't &lt; −0.5: Örtüşme yok ⇒ g(t) = 0';
            if (t <= 0.5) return '−0.5 ≤ t ≤ 0.5: Sağdan giriş ⇒ g(t) = t + 0.5 (artan rampa)';
            if (t <= 1.5) return '0.5 &lt; t ≤ 1.5: Çıkış ⇒ g(t) = 1.5 − t (azalan rampa) → Üçgen Λ(t−0.5)!';
            return 't &gt; 1.5: Örtüşme bitti ⇒ g(t) = 0';
          },
        };
      }
      if (p === 'rect3_rect') {
        return {
          s: (tau) => (Math.abs(tau) <= 1.5 ? 1 : 0),
          h: (u) => (u >= 0 && u <= 1 ? 1 : 0),
          g: (t) => {
            if (t >= -1.5 && t < -0.5) return t + 1.5;
            if (t >= -0.5 && t <= 1.5) return 1;
            if (t > 1.5 && t <= 2.5) return 2.5 - t;
            return 0;
          },
          sCrit: [-1.5, 1.5],
          hCrit: (t) => [t - 1, t],
          intervalBadge: (t) => {
            if (t < -1.5) return 't &lt; −1.5: Örtüşme yok ⇒ g(t) = 0';
            if (t < -0.5) return '−1.5 ≤ t &lt; −0.5: Giriş ⇒ g(t) = t + 1.5';
            if (t <= 1.5) return '−0.5 ≤ t ≤ 1.5: h(t−τ) tamamen s(τ) içinde ⇒ g(t) = 1 (düz tepe!)';
            if (t <= 2.5) return '1.5 &lt; t ≤ 2.5: Çıkış ⇒ g(t) = 2.5 − t → Yamuk!';
            return 't &gt; 2.5: Örtüşme bitti ⇒ g(t) = 0';
          },
        };
      }
      return {
        s: (tau) => (tau >= 0 && tau <= T0 ? 1 : 0),
        h: (u) => (u >= 0 ? (1 / RC) * Math.exp(-u / RC) : 0),
        g: (t) => {
          if (t < 0) return 0;
          if (t <= T0) return 1 - Math.exp(-t / RC);
          return (Math.exp(T0 / RC) - 1) * Math.exp(-t / RC);
        },
        sCrit: [0, T0],
        hCrit: (t) => [t],
        intervalBadge: (t) => {
          if (t < 0) return '1) t &lt; 0: h(t−τ) ile s(τ) kesişmez ⇒ g(t) = 0';
          if (t <= T0) return `2) 0 ≤ t ≤ T₀ (${T0}): Şarj bölgesi ⇒ g(t) = 1 − e^(-t/RC)`;
          return `3) t &gt; T₀ (${T0}): Deşarj bölgesi ⇒ g(t) = (e^(T₀/RC) − 1)·e^(-t/RC)`;
        },
      };
    }

    function sampleWithCrit(fn, xMin, xMax, crits) {
      const set = new Set();
      for (let i = 0; i <= 260; i++) set.add(xMin + (i / 260) * (xMax - xMin));
      crits.forEach((c) => {
        if (c >= xMin && c <= xMax) {
          set.add(c - 1e-4); set.add(c); set.add(c + 1e-4);
        }
      });
      const xs = Array.from(set).sort((a, b) => a - b);
      return { xs, ys: xs.map(fn) };
    }

    function render() {
      tLbl.textContent = tCur.toFixed(2);
      const pd = getPresetData(preset);
      const W = 640, H = 190, pL = 44, pR = 18, pT = 18, pB = 26;
      const xMin = -2.8, xMax = 4.0, yMin = -0.1, yMax = 1.25;
      const mx = (x) => pL + ((x - xMin) / (xMax - xMin)) * (W - pL - pR);
      const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);

      const crits = [...pd.sCrit, ...pd.hCrit(tCur)];
      const sDat = sampleWithCrit(pd.s, xMin, xMax, pd.sCrit);
      const hDat = sampleWithCrit((tau) => pd.h(tCur - tau), xMin, xMax, pd.hCrit(tCur));
      const pDat = sampleWithCrit((tau) => pd.s(tau) * pd.h(tCur - tau), xMin, xMax, crits);

      let grid = '';
      for (let gx = -2; gx <= 4; gx++) {
        grid += `<line x1="${mx(gx)}" y1="${pT}" x2="${mx(gx)}" y2="${H - pB}" stroke="var(--border)" stroke-width="1"/>`;
        grid += `<text x="${mx(gx)}" y="${H - 8}" text-anchor="middle" font-size="10.5" fill="var(--text-muted)">${gx}</text>`;
      }
      [0, 0.5, 1].forEach((gy) => {
        grid += `<line x1="${pL}" y1="${my(gy)}" x2="${W - pR}" y2="${my(gy)}" stroke="var(--border)" stroke-width="1"/>`;
        grid += `<text x="${pL - 6}" y="${my(gy) + 4}" text-anchor="end" font-size="10.5" fill="var(--text-muted)">${gy}</text>`;
      });

      const areaPts = `${mx(xMin).toFixed(1)},${my(0).toFixed(1)} ` +
        makePolylinePoints(pDat.xs, pDat.ys, mx, my) +
        ` ${mx(xMax).toFixed(1)},${my(0).toFixed(1)}`;

      topWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${grid}
          <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.4"/>
          <polygon points="${areaPts}" fill="rgba(0,152,161,0.32)"/>
          <polyline points="${makePolylinePoints(sDat.xs, sDat.ys, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
          <polyline points="${makePolylinePoints(hDat.xs, hDat.ys, mx, my)}" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6,3"/>
          <line x1="${mx(tCur)}" y1="${pT}" x2="${mx(tCur)}" y2="${H - pB}" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
          <text x="${W - pR - 4}" y="14" text-anchor="end" font-size="11" font-weight="700" fill="var(--text)">τ ekseni | Mavi: s(τ) | Turuncu: h(t−τ) | Turkuaz alan: s(τ)·h(t−τ)</text>
        </svg>
      `;

      const gAll = sampleWithCrit(pd.g, xMin, xMax, [-1.5, -0.5, 0, 0.5, 1.5, 2.5]);
      const gSubXs = gAll.xs.filter((x) => x <= tCur);
      const gCur = pd.g(tCur);
      if (!gSubXs.length || gSubXs[gSubXs.length - 1] < tCur) gSubXs.push(tCur);
      const gSubYs = gSubXs.map(pd.g);

      botWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          ${grid}
          <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.4"/>
          <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.4"/>
          <polyline points="${makePolylinePoints(gAll.xs, gAll.ys, mx, my)}" fill="none" stroke="var(--border)" stroke-width="2" stroke-dasharray="4,3"/>
          <polyline points="${makePolylinePoints(gSubXs, gSubYs, mx, my)}" fill="none" stroke="#15803d" stroke-width="3.2"/>
          <circle cx="${mx(tCur)}" cy="${my(gCur)}" r="5.5" fill="#dc2626"/>
          <text x="${W - pR - 4}" y="14" text-anchor="end" font-size="11" font-weight="700" fill="#15803d">t ekseni | Çıkış g(t) = (s * h)(t) = ${fmtNum(gCur, 3)}</text>
        </svg>
      `;

      readout.innerHTML = `<div><strong>Aktif Bölge:</strong> ${pd.intervalBadge(tCur)} &nbsp;|&nbsp; <strong>g(${fmtNum(tCur, 2)}) = ${fmtNum(gCur, 4)}</strong></div>`;
    }

    function stopAnim() {
      if (timer) { clearInterval(timer); timer = null; }
      playBtn.textContent = '▶ Oynat';
    }

    playBtn.addEventListener('click', () => {
      if (timer) { stopAnim(); return; }
      playBtn.textContent = 'Duraklat';
      timer = setInterval(() => {
        tCur += 0.06;
        if (tCur > 3.8) tCur = -2.5;
        tSl.value = tCur.toFixed(2);
        render();
      }, 65);
    });

    resetBtn.addEventListener('click', () => {
      stopAnim();
      tCur = -2.0;
      tSl.value = tCur;
      render();
    });

    tSl.addEventListener('input', () => {
      stopAnim();
      tCur = parseFloat(tSl.value);
      render();
    });

    mount.querySelectorAll('.lab-preset-btn[data-conv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        preset = btn.dataset.conv;
        mount.querySelectorAll('.lab-preset-btn').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    render();
  }

  /* ---------- 10. LAB 4: LAPLACE P-PLANE & EINDEUTIGKEIT (#lab-laplace-roc) ---------- */
  function initLabLaplaceRoc() {
    const mount = document.getElementById('lab-laplace-roc');
    if (!mount) return;

    let activeId = 'rr';

    const CASES = {
      rr: {
        btn: 'R/R: σ &gt; −1 (Kausal)',
        sp: 'S(p) = 1 / ((p+1)(p+2)) = 1/(p+1) − 1/(p+2)',
        st: 's(t) = (e⁻ᵗ − e⁻²ᵗ) · ε(t)',
        kbText: 'Re{p} = σ &gt; −1 (Sağ yarı düzlem)',
        kbType: 'right', sigmaMin: -1, sigmaMax: 99,
        poles: [{ re: -1, im: 0 }, { re: -2, im: 0 }], zeros: [],
        bibo: true, causality: 'Kausal (Sağ Taraflı)',
        evalFn: (t) => (t >= 0 ? Math.exp(-t) - Math.exp(-2 * t) : 0),
        yMin: -0.2, yMax: 0.5,
      },
      ll: {
        btn: 'L/L: σ &lt; −2 (Antikausal)',
        sp: 'S(p) = 1 / ((p+1)(p+2)) = 1/(p+1) − 1/(p+2)',
        st: 's(t) = (−e⁻ᵗ + e⁻²ᵗ) · ε(−t)',
        kbText: 'Re{p} = σ &lt; −2 (Sol yarı düzlem)',
        kbType: 'left', sigmaMin: -99, sigmaMax: -2,
        poles: [{ re: -1, im: 0 }, { re: -2, im: 0 }], zeros: [],
        bibo: false, causality: 'Antikausal (Sol Taraflı)',
        evalFn: (t) => (t <= 0 ? -Math.exp(-t) + Math.exp(-2 * t) : 0),
        yMin: -0.5, yMax: 4.5,
      },
      lr: {
        btn: 'L/R: −2 &lt; σ &lt; −1 (Şerit)',
        sp: 'S(p) = 1 / ((p+1)(p+2)) = 1/(p+1) − 1/(p+2)',
        st: 's(t) = −e⁻ᵗ·ε(−t) − e⁻²ᵗ·ε(t)',
        kbText: '−2 &lt; Re{p} = σ &lt; −1 (Dikey Şerit)',
        kbType: 'strip', sigmaMin: -2, sigmaMax: -1,
        poles: [{ re: -1, im: 0 }, { re: -2, im: 0 }], zeros: [],
        bibo: false, causality: 'Zweiseitig (İki Taraflı)',
        evalFn: (t) => (t < 0 ? -Math.exp(-t) : -Math.exp(-2 * t)),
        yMin: -4.5, yMax: 0.5,
      },
      rl: {
        btn: 'R/L: ∅ (Sinyal Yok!)',
        sp: 'S(p) = 1 / ((p+1)(p+2)) — σ &gt; −1 ∩ σ &lt; −2',
        st: 'Signal existiert nicht! (KB = ∅)',
        kbText: '∅ (Kesişim Boş Küme — İntegral her yerde ıraksar!)',
        kbType: 'empty', sigmaMin: 0, sigmaMax: 0,
        poles: [{ re: -1, im: 0 }, { re: -2, im: 0 }], zeros: [],
        bibo: false, causality: 'Tanımsız (∅)',
        evalFn: null,
        yMin: -1, yMax: 1,
      },
      ex1: {
        btn: 'Ex 1: e⁻²ᵗε(t)',
        sp: 'S(p) = 1 / (p + 2)',
        st: 's(t) = e⁻²ᵗ · ε(t)',
        kbText: 'Re{p} = σ &gt; −2',
        kbType: 'right', sigmaMin: -2, sigmaMax: 99,
        poles: [{ re: -2, im: 0 }], zeros: [],
        bibo: true, causality: 'Kausal (Sağ Taraflı)',
        evalFn: (t) => (t >= 0 ? Math.exp(-2 * t) : 0),
        yMin: -0.15, yMax: 1.15,
      },
      ex3: {
        btn: 'Ex 3: e⁻²|ᵗ| (Şerit)',
        sp: 'S(p) = 4 / (4 − p²) = 1/(2+p) + 1/(2−p)',
        st: 's(t) = e⁻²|ᵗ| = e⁻²ᵗε(t) + e²ᵗε(−t)',
        kbText: '−2 &lt; Re{p} &lt; +2 (σ=0 içeride!)',
        kbType: 'strip', sigmaMin: -2, sigmaMax: 2,
        poles: [{ re: -2, im: 0 }, { re: 2, im: 0 }], zeros: [],
        bibo: true, causality: 'Zweiseitig (Ama BIBO-Stabil!)',
        evalFn: (t) => Math.exp(-2 * Math.abs(t)),
        yMin: -0.15, yMax: 1.15,
      },
      ex4: {
        btn: 'Ex 4 (V04 F.11–14)',
        sp: 'S(p) = (2p² + 5p + 12) / ((p² + 2p + 10)(p + 2)), H₀ = 2',
        st: 's(t) = (e⁻²ᵗ + e⁻ᵗ·cos(3t)) · ε(t)',
        kbText: 'Re{p} &gt; max(−2, −1) = −1',
        kbType: 'right', sigmaMin: -1, sigmaMax: 99,
        poles: [{ re: -2, im: 0 }, { re: -1, im: 3 }, { re: -1, im: -3 }],
        zeros: [{ re: -1.25, im: 2.1065 }, { re: -1.25, im: -2.1065 }],
        bibo: true, causality: 'Kausal (V04 Örnek 4)',
        evalFn: (t) => (t >= 0 ? Math.exp(-2 * t) + Math.exp(-t) * Math.cos(3 * t) : 0),
        yMin: -0.35, yMax: 2.15,
      },
    };

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 4: Laplace p-Düzlemi, Pol-Sıfır &amp; Eindeutigkeit Gezgini (V04 F.5–22)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sol: p-düzlemi (× Kutup, ○ Sıfır, taralı Konvergenzbereich) • Sağ: Tekil zaman sinyali s(t)</div>
          </div>
          <span class="slide-badge">LAB 4</span>
        </div>
        <div class="lab-controls" id="l4Btns">
          ${Object.keys(CASES).map((k) => `<button type="button" class="lab-preset-btn ${k === activeId ? 'active' : ''}" data-roc="${k}">${CASES[k].btn}</button>`).join('')}
        </div>
        <div class="grid-2" id="l4Grid"></div>
        <div class="lab-readout" id="l4Readout"></div>
      </div>
    `;

    const gridEl = document.getElementById('l4Grid');
    const readout = document.getElementById('l4Readout');

    function render() {
      const c = CASES[activeId];
      const W = 310, H = 220, pL = 34, pR = 16, pT = 20, pB = 26;
      const sMin = -3.2, sMax = 2.8, wMin = -4.0, wMax = 4.0;
      const mx = (s) => pL + ((s - sMin) / (sMax - sMin)) * (W - pL - pR);
      const my = (w) => H - pB - ((w - wMin) / (wMax - wMin)) * (H - pT - pB);

      let rocRect = '';
      const rocFill = c.bibo ? 'rgba(21,128,61,0.22)' : 'rgba(217,119,6,0.24)';
      if (c.kbType === 'right') {
        const x0 = mx(Math.max(sMin, c.sigmaMin));
        rocRect = `<rect x="${x0}" y="${pT}" width="${W - pR - x0}" height="${H - pT - pB}" fill="${rocFill}"/>`;
        rocRect += `<line x1="${x0}" y1="${pT}" x2="${x0}" y2="${H - pB}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>`;
      } else if (c.kbType === 'left') {
        const x1 = mx(Math.min(sMax, c.sigmaMax));
        rocRect = `<rect x="${pL}" y="${pT}" width="${x1 - pL}" height="${H - pT - pB}" fill="${rocFill}"/>`;
        rocRect += `<line x1="${x1}" y1="${pT}" x2="${x1}" y2="${H - pB}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>`;
      } else if (c.kbType === 'strip') {
        const x0 = mx(c.sigmaMin), x1 = mx(c.sigmaMax);
        rocRect = `<rect x="${x0}" y="${pT}" width="${x1 - x0}" height="${H - pT - pB}" fill="${rocFill}"/>`;
        rocRect += `<line x1="${x0}" y1="${pT}" x2="${x0}" y2="${H - pB}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>`;
        rocRect += `<line x1="${x1}" y1="${pT}" x2="${x1}" y2="${H - pB}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>`;
      } else {
        rocRect = `<rect x="${pL}" y="${pT}" width="${W - pL - pR}" height="${H - pT - pB}" fill="rgba(220,38,38,0.12)"/>` +
          `<text x="${(pL + W - pR) / 2}" y="${H / 2 - 20}" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">KB = ∅ (Kesişim Boş!)</text>`;
      }

      let marks = '';
      c.poles.forEach((p) => {
        const px = mx(p.re), py = my(p.im);
        marks += `<path d="M${px - 5},${py - 5} L${px + 5},${py + 5} M${px + 5},${py - 5} L${px - 5},${py + 5}" stroke="#dc2626" stroke-width="2.5"/>`;
      });
      c.zeros.forEach((z) => {
        const zx = mx(z.re), zy = my(z.im);
        marks += `<circle cx="${zx}" cy="${zy}" r="5" fill="var(--surface)" stroke="var(--rwth-blue)" stroke-width="2.4"/>`;
      });

      const jwCol = c.bibo ? '#15803d' : '#94a3b8';
      const pPlaneSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">p-Düzlemi (× Polstelle, ○ Nullstelle)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            ${rocRect}
            <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.3"/>
            <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="${jwCol}" stroke-width="${c.bibo ? '2.4' : '1.4'}"/>
            ${[-2, -1, 0, 1, 2].map((sv) => `<text x="${mx(sv)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${sv}</text>`).join('')}
            ${marks}
            <text x="${W - pR - 2}" y="${my(0) - 5}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">σ = Re{p}</text>
            <text x="${mx(0) + 5}" y="${pT + 11}" font-size="10.5" font-weight="700" fill="${jwCol}">j2πf (σ=0)</text>
          </svg>
        </div>
      `;

      let timeSvg = '';
      if (!c.evalFn) {
        timeSvg = `
          <div class="lab-svg-wrap" style="margin:0;padding:10px;display:flex;flex-direction:column;justify-content:center;align-items:center;min-height:245px">
            <div style="font-size:28px;margin-bottom:8px">∅</div>
            <div style="font-weight:800;color:#dc2626;font-size:15px">Sinyal Yok! (Signal existiert nicht)</div>
            <div style="font-size:12.5px;color:var(--text-muted);max-width:260px;margin-top:6px">σ &gt; −1 ile σ &lt; −2 koşulları aynı anda sağlanamaz. Bu iki terimin toplamı hiçbir p için yakınsamaz!</div>
          </div>
        `;
      } else {
        const tMin = -2.2, tMax = 3.5;
        const mxt = (t) => pL + ((t - tMin) / (tMax - tMin)) * (W - pL - pR);
        const myt = (y) => H - pB - ((y - c.yMin) / (c.yMax - c.yMin)) * (H - pT - pB);
        const xs = [], ys = [];
        for (let i = 0; i <= 260; i++) {
          const tv = tMin + (i / 260) * (tMax - tMin);
          let yv = c.evalFn(tv);
          if (yv > c.yMax) yv = c.yMax;
          if (yv < c.yMin) yv = c.yMin;
          xs.push(tv); ys.push(yv);
        }
        const tPts = makePolylinePoints(xs, ys, mxt, myt);
        timeSvg = `
          <div class="lab-svg-wrap" style="margin:0;padding:10px">
            <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">Zaman Alanı Sinyali s(t)</div>
            <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
              <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.4"/>
              <line x1="${mxt(0)}" y1="${pT}" x2="${mxt(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.4"/>
              ${[-2, -1, 0, 1, 2, 3].map((tv) => `<text x="${mxt(tv)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${tv}</text>`).join('')}
              <polyline points="${tPts}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8"/>
              <text x="${W - pR - 2}" y="${myt(0) - 5}" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--text)">t →</text>
            </svg>
          </div>
        `;
      }

      gridEl.innerHTML = pPlaneSvg + timeSvg;
      readout.innerHTML = `
        <div>
          <strong>${c.sp}</strong><br>
          <strong>KB:</strong> ${c.kbText} &nbsp;|&nbsp;
          <strong>Zaman Sinyali:</strong> ${c.st}<br>
          <strong>Tip:</strong> ${c.causality} &nbsp;|&nbsp;
          <strong>Kararlılık (σ=0 ∈ KB?):</strong> ${c.bibo ? '<span style="color:var(--accent-green);font-weight:800">BIBO-Stabil ✓</span>' : '<span style="color:var(--accent-red);font-weight:800">Instabil ✗</span>'}
        </div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-roc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeId = btn.dataset.roc;
        mount.querySelectorAll('.lab-preset-btn').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    render();
  }

  /* ---------- 11. LAB 5: RLC-SCHWINGKREIS & POLKREIS SIMULATOR (#lab-rlc-sim) ---------- */
  function initLabRlcSim() {
    const mount = document.getElementById('lab-rlc-sim');
    if (!mount) return;

    let R = 40;
    let LmH = 100;
    let CuF = 10;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 5: RLC-Schwingkreis ξ &amp; Polkreis Simülatörü (V04 F.25–44)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sol: p-düzleminde Polkreis (|p|=ω₀, cos θ=ξ) • Sağ: u₂(t)/B (mavi) &amp; ölçekli h(t) / i(t) (turkuaz, i=CBh)</div>
          </div>
          <span class="slide-badge">LAB 5</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn" data-rlc="300,50,10">Fall I: Kriechfall (ξ &gt; 1)</button>
          <button type="button" class="lab-preset-btn" data-rlc="200,100,10">Fall II: Grenzfall (ξ = 1)</button>
          <button type="button" class="lab-preset-btn active" data-rlc="40,100,10">Fall III: Schwingfall (ξ &lt; 1)</button>
          <button type="button" class="lab-preset-btn" data-rlc="0,100,10">R = 0: Oszillator (ξ = 0)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>R: <code id="l5RVal">40 Ω</code></span>
            <input type="range" id="l5R" min="0" max="400" step="5" value="40" />
          </label>
          <label class="lab-slider-row">
            <span>L: <code id="l5LVal">100 mH</code></span>
            <input type="range" id="l5L" min="10" max="200" step="5" value="100" />
          </label>
          <label class="lab-slider-row">
            <span>C: <code id="l5CVal">10 µF</code></span>
            <input type="range" id="l5C" min="1" max="50" step="1" value="10" />
          </label>
        </div>
        <div class="grid-2" id="l5Grid"></div>
        <div class="lab-readout" id="l5Readout"></div>
      </div>
    `;

    const rSl = document.getElementById('l5R');
    const lSl = document.getElementById('l5L');
    const cSl = document.getElementById('l5C');
    const rLbl = document.getElementById('l5RVal');
    const lLbl = document.getElementById('l5LVal');
    const cLbl = document.getElementById('l5CVal');
    const gridEl = document.getElementById('l5Grid');
    const readout = document.getElementById('l5Readout');

    function render() {
      const L = LmH * 1e-3;
      const C = CuF * 1e-6;
      const a = R / (2 * L);
      const w0 = 1 / Math.sqrt(L * C);
      const xi = a / w0;
      const disc = a * a - w0 * w0;

      rLbl.textContent = `${R} Ω`;
      lLbl.textContent = `${LmH} mH`;
      cLbl.textContent = `${CuF} µF`;

      let caseName = '';
      let poles = [];
      let poleStr = '';
      let u2Fn, hNormFn;

      if (R === 0) {
        caseName = 'Sonderfall R = 0 (Ungedämpfter Oszillator, ξ = 0 — BIBO-Instabil!)';
        poles = [{ re: 0, im: w0 }, { re: 0, im: -w0 }];
        poleStr = `p₁,₂ = ±j·${fmtNum(w0, 1)}`;
        u2Fn = (t) => 1 - Math.cos(w0 * t);
        hNormFn = (t) => Math.sin(w0 * t);
      } else if (Math.abs(xi - 1) < 0.015) {
        caseName = 'Fall II: Aperiodischer Grenzfall (ξ = 1, b = 0)';
        poles = [{ re: -a, im: 0 }, { re: -a, im: 0 }];
        poleStr = `p₁ = p₂ = −${fmtNum(a, 1)} (Çift Kutup!)`;
        u2Fn = (t) => 1 - Math.exp(-a * t) * (1 + a * t);
        hNormFn = (t) => w0 * t * Math.exp(-a * t);
      } else if (disc > 0) {
        const b = Math.sqrt(disc);
        caseName = 'Fall I: Aperiodischer Kriechfall (ξ &gt; 1, b reel)';
        poles = [{ re: -a + b, im: 0 }, { re: -a - b, im: 0 }];
        poleStr = `p₁ = ${fmtNum(-a + b, 1)}, p₂ = ${fmtNum(-a - b, 1)}`;
        u2Fn = (t) => 1 - (Math.exp(-a * t) / b) * (b * Math.cosh(b * t) + a * Math.sinh(b * t));
        hNormFn = (t) => (w0 / b) * Math.exp(-a * t) * Math.sinh(b * t);
      } else {
        const beta = Math.sqrt(-disc);
        caseName = 'Fall III: Periodisch gedämpfter Schwingfall (0 &lt; ξ &lt; 1)';
        poles = [{ re: -a, im: beta }, { re: -a, im: -beta }];
        poleStr = `p₁,₂ = −${fmtNum(a, 1)} ± j·${fmtNum(beta, 1)}`;
        u2Fn = (t) => 1 - Math.exp(-a * t) * (Math.cos(beta * t) + (a / beta) * Math.sin(beta * t));
        hNormFn = (t) => (w0 / beta) * Math.exp(-a * t) * Math.sin(beta * t);
      }

      const W = 310, H = 225, pL = 32, pR = 16, pT = 22, pB = 26;
      const maxCoord = Math.max(w0 * 1.35, ...poles.map((p) => Math.max(Math.abs(p.re), Math.abs(p.im)) * 1.18));
      const sqR = Math.min(W - pL - pR, H - pT - pB) / 2;
      const cx = (pL + W - pR) / 2, cy = (pT + H - pB) / 2;
      const sc = sqR / maxCoord;
      const mx = (re) => cx + re * sc;
      const my = (im) => cy - im * sc;
      const rPix = w0 * sc;

      let thetaExtra = '';
      if (xi < 0.99 && R > 0) {
        const p1 = poles[0];
        thetaExtra = `<line x1="${cx}" y1="${cy}" x2="${mx(p1.re)}" y2="${my(p1.im)}" stroke="#d97706" stroke-width="1.6" stroke-dasharray="4,3"/>`;
      }

      const poleSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">Polkreis (|p| = ω₀ = ${fmtNum(w0, 0)} rad/s)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${cy}" x2="${W - pR}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.3"/>
            <line x1="${cx}" y1="${pT}" x2="${cx}" y2="${H - pB}" stroke="var(--text-muted)" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="${rPix.toFixed(1)}" fill="none" stroke="var(--accent-cyan)" stroke-width="1.6" stroke-dasharray="5,3"/>
            ${thetaExtra}
            ${poles.map((p) => {
              const px = mx(p.re), py = my(p.im);
              return `<path d="M${px - 5},${py - 5} L${px + 5},${py + 5} M${px + 5},${py - 5} L${px - 5},${py + 5}" stroke="#dc2626" stroke-width="2.6"/>`;
            }).join('')}
            <text x="${W - pR}" y="${cy - 5}" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">σ</text>
            <text x="${cx + 5}" y="${pT + 10}" font-size="10" font-weight="700" fill="var(--text)">jω</text>
          </svg>
        </div>
      `;

      const slowRate = disc > 1e-6 ? (a - Math.sqrt(disc)) : a;
      const tMax = slowRate > 0.05 * w0 ? Math.min(0.25, 5.5 / slowRate) : 18 / w0;
      const xs = [], u2s = [], hns = [];
      for (let i = 0; i <= 220; i++) {
        const tv = (i / 220) * tMax;
        xs.push(tv);
        u2s.push(u2Fn(tv));
        hns.push(hNormFn(tv));
      }
      const mxt = (t) => pL + (t / tMax) * (W - pL - pR);
      const myt = (y) => H - pB - ((y - (-1.05)) / (2.15 - (-1.05))) * (H - pT - pB);

      const timeSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">Zaman Tepkisi (0 … ${fmtNum(tMax * 1000, 1)} ms)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myt(1)}" x2="${W - pR}" y2="${myt(1)}" stroke="var(--border)" stroke-dasharray="4,3"/>
            <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.3"/>
            <line x1="${pL}" y1="${pT}" x2="${pL}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.3"/>
            <polyline points="${makePolylinePoints(xs, hns, mxt, myt)}" fill="none" stroke="var(--accent-cyan)" stroke-width="2" stroke-dasharray="5,3"/>
            <polyline points="${makePolylinePoints(xs, u2s, mxt, myt)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.8"/>
            <text x="${pL + 4}" y="${myt(1) - 4}" font-size="9.5" fill="var(--text-muted)">u₂/B = 1</text>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="10" font-weight="700" fill="var(--rwth-blue)">Mavi: u₂(t)/B | Turkuaz: h(t)/ω₀</text>
          </svg>
        </div>
      `;

      gridEl.innerHTML = poleSvg + timeSvg;
      const thetaDeg = xi <= 1 ? (Math.acos(xi) * 180 / Math.PI).toFixed(1) + '°' : '—';
      readout.innerHTML = `
        <div>
          <strong>Durum:</strong> ${caseName}<br>
          <strong>a = R/(2L):</strong> ${fmtNum(a, 1)} s⁻¹ &nbsp;|&nbsp;
          <strong>ω₀ = 1/√(LC):</strong> ${fmtNum(w0, 1)} rad/s &nbsp;|&nbsp;
          <strong>ξ = a/ω₀:</strong> ${fmtNum(xi, 3)} &nbsp;|&nbsp;
          <strong>Polkreis Açısı θ:</strong> ${thetaDeg}<br>
          <strong>Kutuplar:</strong> ${poleStr}
        </div>
      `;
    }

    mount.querySelectorAll('.lab-preset-btn[data-rlc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [rv, lv, cv] = btn.dataset.rlc.split(',').map(Number);
        R = rv; LmH = lv; CuF = cv;
        rSl.value = R; lSl.value = LmH; cSl.value = CuF;
        mount.querySelectorAll('.lab-preset-btn').forEach((x) => x.classList.toggle('active', x === btn));
        render();
      });
    });

    rSl.addEventListener('input', () => { R = parseFloat(rSl.value); render(); });
    lSl.addEventListener('input', () => { LmH = parseFloat(lSl.value); render(); });
    cSl.addEventListener('input', () => { CuF = parseFloat(cSl.value); render(); });

    render();
  }

  /* ---------- 12. LAB 6: OPAMP & BUTTERWORTH FILTER DESIGN (#lab-opamp-butterworth) ---------- */
  function initLabOpampButterworth() {
    const mount = document.getElementById('lab-opamp-butterworth');
    if (!mount) return;

    let tab = 'opamp';
    let opKind = 'inv';
    let R1k = 2;
    let R2k = 10;
    let CuF = 1.0;
    let bwP = 2;
    let bwWg = 4;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 6: OpAmp Devreleri &amp; Butterworth Alçak Geçiren Filtre Tasarımı (V06 F.23–32)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme seç: OpAmp şema &amp; H(p) hesaplayıcı veya Butterworth P = 1, 2, 3 Polkreis &amp; |H(jω)|</div>
          </div>
          <span class="slide-badge">LAB 6</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-l6tab="opamp">Sekme A: OpAmp-Schaltungen</button>
          <button type="button" class="lab-preset-btn" data-l6tab="bw">Sekme B: Butterworth-Tiefpass (P = 1, 2, 3)</button>
        </div>
        <div id="l6Body"></div>
      </div>
    `;

    const bodyEl = document.getElementById('l6Body');

    function renderOpamp() {
      const R1 = R1k * 1000, R2 = R2k * 1000, C = CuF * 1e-6;
      const tauMs = R1 * C * 1000;
      let hpText = '', htText = '', note = '', svgHtml = '';

      const opSvgBase = (inEl, fbEl, plusConn, minusSrc) => `
        <svg viewBox="0 0 460 195" width="460" height="195">
          <!-- OpAmp triangle -->
          <polygon points="225,52 225,142 308,97" fill="var(--rwth-blue-light)" stroke="var(--rwth-blue)" stroke-width="2.5"/>
          <text x="234" y="82" font-size="16" font-weight="800" fill="var(--rwth-blue)">−</text>
          <text x="234" y="126" font-size="16" font-weight="800" fill="var(--rwth-blue)">+</text>
          <!-- Input to minus node (170, 77) -->
          <line x1="40" y1="77" x2="100" y2="77" stroke="var(--text)" stroke-width="2"/>
          <line x1="158" y1="77" x2="225" y2="77" stroke="var(--text)" stroke-width="2"/>
          ${inEl}
          <text x="26" y="81" font-size="12" font-weight="700" fill="var(--text)">${minusSrc}</text>
          <!-- Feedback branch from (178,77) up to y=30 across to x=335 down to output -->
          <circle cx="182" cy="77" r="3.5" fill="var(--text)"/>
          <polyline points="182,77 182,28 228,28" fill="none" stroke="var(--text)" stroke-width="2"/>
          <polyline points="286,28 335,28 335,97" fill="none" stroke="var(--text)" stroke-width="2"/>
          ${fbEl}
          <!-- Plus branch -->
          ${plusConn}
          <!-- Output -->
          <line x1="308" y1="97" x2="405" y2="97" stroke="var(--text)" stroke-width="2"/>
          <circle cx="335" cy="97" r="3.5" fill="var(--text)"/>
          <circle cx="405" cy="97" r="4" fill="var(--rwth-blue)"/>
          <text x="415" y="101" font-size="13" font-weight="800" fill="var(--rwth-blue)">U₂(p)</text>
        </svg>
      `;

      const resBox = (x, y, lbl, col) => `
        <rect x="${x}" y="${y - 11}" width="58" height="22" rx="3" fill="var(--surface)" stroke="${col}" stroke-width="2"/>
        <text x="${x + 29}" y="${y + 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${col}">${lbl}</text>
      `;
      const capSym = (x, y, lbl, col) => `
        <line x1="${x}" y1="${y}" x2="${x + 23}" y2="${y}" stroke="${col}" stroke-width="2"/>
        <line x1="${x + 23}" y1="${y - 11}" x2="${x + 23}" y2="${y + 11}" stroke="${col}" stroke-width="2.6"/>
        <line x1="${x + 35}" y1="${y - 11}" x2="${x + 35}" y2="${y + 11}" stroke="${col}" stroke-width="2.6"/>
        <line x1="${x + 35}" y1="${y}" x2="${x + 58}" y2="${y}" stroke="${col}" stroke-width="2"/>
        <text x="${x + 29}" y="${y - 14}" text-anchor="middle" font-size="11" font-weight="800" fill="${col}">${lbl}</text>
      `;
      const gndPlus = `
        <polyline points="225,120 190,120 190,165" fill="none" stroke="var(--text)" stroke-width="2"/>
        <line x1="176" y1="165" x2="204" y2="165" stroke="var(--text)" stroke-width="2.4"/>
        <line x1="181" y1="171" x2="199" y2="171" stroke="var(--text)" stroke-width="2"/>
        <line x1="186" y1="177" x2="194" y2="177" stroke="var(--text)" stroke-width="1.6"/>
      `;

      if (opKind === 'inv') {
        const gain = -(R2 / R1);
        svgHtml = opSvgBase(resBox(100, 77, `R₁=${R1k}k`, 'var(--rwth-blue)'), resBox(228, 28, `R₂=${R2k}k`, '#d97706'), gndPlus, 'U₀');
        hpText = `H(p) ≈ −R₂/R₁ = −${R2k}/${R1k} = ${fmtNum(gain, 2)}`;
        htText = `h(t) ≈ ${fmtNum(gain, 2)} · δ(t) (Faz 180° ters çevrilir!)`;
        note = `İdeal OpAmp: U₁ = U₂/v₀ → 0 olduğundan '-' düğüm sanal şasededir; akım I₁ = U₀/R₁ tamamen R₂ üzerinden akar.`;
      } else if (opKind === 'noninv') {
        const gain = 1 + R2 / R1;
        const plusSrc = `
          <line x1="94" y1="120" x2="225" y2="120" stroke="var(--text)" stroke-width="2"/>
          <circle cx="94" cy="120" r="3.5" fill="var(--rwth-blue)"/>
          <text x="54" y="124" font-size="12" font-weight="700" fill="var(--rwth-blue)">U₀(p)</text>
          <line x1="40" y1="77" x2="40" y2="95" stroke="var(--text)" stroke-width="2"/>
          <line x1="27" y1="95" x2="53" y2="95" stroke="var(--text)" stroke-width="2.4"/>
          <line x1="32" y1="100" x2="48" y2="100" stroke="var(--text)" stroke-width="1.9"/>
          <line x1="36" y1="105" x2="44" y2="105" stroke="var(--text)" stroke-width="1.5"/>
        `;
        svgHtml = opSvgBase(resBox(100, 77, `R₁=${R1k}k`, 'var(--rwth-blue)'), resBox(228, 28, `R₂=${R2k}k`, '#d97706'), plusSrc, 'GND');
        hpText = `H(p) ≈ 1 + R₂/R₁ = 1 + ${R2k}/${R1k} = +${fmtNum(gain, 2)}`;
        htText = `h(t) ≈ +${fmtNum(gain, 2)} · δ(t) (Faz korunur, kazanç daima ≥ 1!)`;
        note = `Giriş doğrudan '+' ucuna bağlanır; R₁–R₂ gerilim bölücüsü çıkışı U₀'a eşitler: U₂·R₁/(R₁+R₂) = U₀.`;
      } else if (opKind === 'int') {
        svgHtml = opSvgBase(resBox(100, 77, `R=${R1k}k`, 'var(--rwth-blue)'), capSym(228, 28, `C=${CuF}µF`, '#0098a1'), gndPlus, 'U₀');
        hpText = `H(p) ≈ −Z_C/R = −1/(p·RC) = −${fmtNum(1000 / tauMs, 1)} / p`;
        htText = `h(t) ≈ −(1/(RC))·ε(t) = −${fmtNum(1000 / tauMs, 1)}·ε(t) (τ = RC = ${fmtNum(tauMs, 2)} ms)`;
        note = `Geri besleme koluna kondansatör konur: yüksek frekans kazancı 1/(ωRC) düşer (bobinsiz LTI integratör!).`;
      } else {
        svgHtml = opSvgBase(capSym(100, 77, `C=${CuF}µF`, '#0098a1'), resBox(228, 28, `R=${R2k}k`, '#d97706'), gndPlus, 'U₀');
        const tauDMs = R2 * C * 1000;
        hpText = `H(p) ≈ −R/Z_C = −p·RC = −${fmtNum(tauDMs / 1000, 4)}·p`;
        htText = `h(t) ≈ −RC·δ'(t) = −${fmtNum(tauDMs, 2)} ms · δ'(t) (BIBO-Instabil!)`;
        note = `Giriş koluna kondansatör konur: yüksek frekans kazancı ωRC büyür → gürültüyü patlatır ve çıkış ±U_B doyumuna vurabilir!`;
      }

      bodyEl.innerHTML = `
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn ${opKind === 'inv' ? 'active' : ''}" data-opk="inv">Invertierend (−R₂/R₁)</button>
          <button type="button" class="lab-preset-btn ${opKind === 'noninv' ? 'active' : ''}" data-opk="noninv">Nicht-invertierend (1+R₂/R₁)</button>
          <button type="button" class="lab-preset-btn ${opKind === 'int' ? 'active' : ''}" data-opk="int">OpAmp-Integrator (−1/(pRC))</button>
          <button type="button" class="lab-preset-btn ${opKind === 'diff' ? 'active' : ''}" data-opk="diff">OpAmp-Differentiator (−pRC)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>R₁ / R: <code id="l6R1Val">${R1k} kΩ</code></span>
            <input type="range" id="l6R1" min="0.5" max="20" step="0.5" value="${R1k}" />
          </label>
          <label class="lab-slider-row">
            <span>R₂ / R: <code id="l6R2Val">${R2k} kΩ</code></span>
            <input type="range" id="l6R2" min="1" max="50" step="1" value="${R2k}" />
          </label>
          <label class="lab-slider-row">
            <span>C: <code id="l6CVal">${CuF.toFixed(1)} µF</code></span>
            <input type="range" id="l6C" min="0.1" max="10" step="0.1" value="${CuF}" />
          </label>
        </div>
        <div class="lab-svg-wrap">${svgHtml}</div>
        <div class="lab-readout">
          <strong>Transfer Fonksiyonu:</strong> ${hpText}<br>
          <strong>Dürtü Yanıtı:</strong> ${htText}<br>
          <span style="font-family:var(--font-sans)">${note}</span>
        </div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-opk]').forEach((b) => {
        b.addEventListener('click', () => { opKind = b.dataset.opk; renderOpamp(); });
      });
      document.getElementById('l6R1').addEventListener('input', (e) => { R1k = parseFloat(e.target.value); renderOpamp(); });
      document.getElementById('l6R2').addEventListener('input', (e) => { R2k = parseFloat(e.target.value); renderOpamp(); });
      document.getElementById('l6C').addEventListener('input', (e) => { CuF = parseFloat(e.target.value); renderOpamp(); });
    }

    function renderButterworth() {
      const wg = bwWg;
      const polesByP = {
        1: [{ re: -wg, im: 0, lbl: '−ω_g' }],
        2: [
          { re: -wg * Math.cos(Math.PI / 4), im: wg * Math.sin(Math.PI / 4), lbl: '45°' },
          { re: -wg * Math.cos(Math.PI / 4), im: -wg * Math.sin(Math.PI / 4), lbl: '−45°' },
        ],
        3: [
          { re: -wg, im: 0, lbl: '−ω_g' },
          { re: -wg * Math.cos(Math.PI / 3), im: wg * Math.sin(Math.PI / 3), lbl: '60°' },
          { re: -wg * Math.cos(Math.PI / 3), im: -wg * Math.sin(Math.PI / 3), lbl: '−60°' },
        ],
      };
      const poles = polesByP[bwP];

      // Left SVG: LHP Semicircle Polkreis
      const W = 310, H = 225, pL = 24, pR = 20, pT = 22, pB = 26;
      const maxC = 12;
      const sq = Math.min(W - pL - pR, H - pT - pB) / 2;
      const cx = (pL + W - pR) / 2 + 25, cy = (pT + H - pB) / 2;
      const sc = sq / maxC;
      const mx = (re) => cx + re * sc;
      const my = (im) => cy - im * sc;
      const rad = wg * sc;

      const pSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">Sol Yarı Düzlem Kutup Çemberi (P = ${bwP}, r = ω_g = ${wg})</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${cy}" x2="${W - pR}" y2="${cy}" stroke="var(--text-muted)" stroke-width="1.3"/>
            <line x1="${cx}" y1="${pT}" x2="${cx}" y2="${H - pB}" stroke="var(--text-muted)" stroke-width="1.3"/>
            <path d="M${cx},${cy - rad} A${rad},${rad} 0 0,0 ${cx},${cy + rad}" fill="rgba(0,84,159,0.08)" stroke="var(--accent-cyan)" stroke-width="1.8" stroke-dasharray="5,3"/>
            ${poles.map((p) => {
              const px = mx(p.re), py = my(p.im);
              return `
                <line x1="${cx}" y1="${cy}" x2="${px}" y2="${py}" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3,3"/>
                <path d="M${px - 5},${py - 5} L${px + 5},${py + 5} M${px + 5},${py - 5} L${px - 5},${py + 5}" stroke="#dc2626" stroke-width="2.6"/>
              `;
            }).join('')}
            <text x="${W - pR}" y="${cy - 5}" text-anchor="end" font-size="10" font-weight="700" fill="var(--text)">σ</text>
            <text x="${cx + 5}" y="${pT + 10}" font-size="10" font-weight="700" fill="var(--text)">jω</text>
          </svg>
        </div>
      `;

      // Right SVG: |H(jω)| comparison P = 1, 2, 3
      const wMax = 2.6 * wg;
      const mxf = (w) => 40 + (w / wMax) * (W - 56);
      const myf = (y) => H - 28 - ((y + 0.05) / 1.2) * (H - 50);
      const makeBwPts = (ord) => {
        const xs = [], ys = [];
        for (let i = 0; i <= 180; i++) {
          const w = (i / 180) * wMax;
          xs.push(w);
          ys.push(1 / Math.sqrt(1 + Math.pow(w / wg, 2 * ord)));
        }
        return makePolylinePoints(xs, ys, mxf, myf);
      };

      const invSq2 = 1 / Math.sqrt(2);
      const hSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">|H(jω)| Karşılaştırması (ω_g'de tümü 1/√2 ≈ 0.707)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="40" y1="${myf(0)}" x2="${W - 16}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.3"/>
            <line x1="40" y1="22" x2="40" y2="${H - 28}" stroke="var(--text)" stroke-width="1.3"/>
            <line x1="${mxf(wg)}" y1="22" x2="${mxf(wg)}" y2="${myf(0)}" stroke="#d97706" stroke-dasharray="4,3"/>
            <line x1="40" y1="${myf(invSq2)}" x2="${mxf(wg)}" y2="${myf(invSq2)}" stroke="#d97706" stroke-dasharray="4,3"/>
            <polyline points="${makeBwPts(1)}" fill="none" stroke="#94a3b8" stroke-width="${bwP === 1 ? 3 : 1.5}" stroke-dasharray="${bwP === 1 ? '' : '4,3'}"/>
            <polyline points="${makeBwPts(2)}" fill="none" stroke="${bwP === 2 ? 'var(--rwth-blue)' : '#64748b'}" stroke-width="${bwP === 2 ? 3.2 : 1.5}" stroke-dasharray="${bwP === 2 ? '' : '4,3'}"/>
            <polyline points="${makeBwPts(3)}" fill="none" stroke="${bwP === 3 ? '#15803d' : '#94a3b8'}" stroke-width="${bwP === 3 ? 3.2 : 1.5}" stroke-dasharray="${bwP === 3 ? '' : '4,3'}"/>
            <circle cx="${mxf(wg)}" cy="${myf(invSq2)}" r="4.5" fill="#dc2626"/>
            <text x="${mxf(wg) + 4}" y="${myf(invSq2) - 6}" font-size="9.5" font-weight="800" fill="#dc2626">ω_g (−3 dB)</text>
            <text x="${W - 18}" y="16" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--rwth-blue)">Seçili: P = ${bwP} (Sıfırlar ∞'da)</text>
          </svg>
        </div>
      `;

      const formulaByP = {
        1: `H(p) = ${wg} / (p + ${wg}) [RC-Tiefpass, kutup −${wg}, 180°]`,
        2: `H(p) = ${wg * wg} / (p² + ${fmtNum(Math.SQRT2 * wg, 2)}·p + ${wg * wg}) [RLC: R = √(2L/C), kutuplar ±45°]`,
        3: `H(p) = ${wg * wg * wg} / (p³ + ${2 * wg}·p² + ${2 * wg * wg}·p + ${wg * wg * wg}) [Kutuplar: 0° ve ±60°, 60° aralıklı]`,
      };

      bodyEl.innerHTML = `
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn ${bwP === 1 ? 'active' : ''}" data-bwp="1">P = 1 (RC, −20 dB/dek)</button>
          <button type="button" class="lab-preset-btn ${bwP === 2 ? 'active' : ''}" data-bwp="2">P = 2 (RLC, −40 dB/dek)</button>
          <button type="button" class="lab-preset-btn ${bwP === 3 ? 'active' : ''}" data-bwp="3">P = 3 (5.74, −60 dB/dek)</button>
          <label class="lab-slider-row">
            <span>Kesim Frekansı ω_g: <code>${bwWg} rad/s</code></span>
            <input type="range" id="l6Wg" min="1" max="10" step="1" value="${bwWg}" />
          </label>
        </div>
        <div class="grid-2">${pSvg}${hSvg}</div>
        <div class="lab-readout">
          <strong>Butterworth P = ${bwP} Transfer Fonksiyonu:</strong> ${formulaByP[bwP]}<br>
          <span style="font-family:var(--font-sans)">Mertebe P arttıkça geçirme bandı (ω &lt; ω_g) maksimum düz kalır ve kesim sonrası eğim −20·P dB/dekad ile dikleşir!</span>
        </div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-bwp]').forEach((b) => {
        b.addEventListener('click', () => { bwP = parseInt(b.dataset.bwp, 10); renderButterworth(); });
      });
      document.getElementById('l6Wg').addEventListener('input', (e) => { bwWg = parseInt(e.target.value, 10); renderButterworth(); });
    }

    function syncTabBtns() {
      mount.querySelectorAll('.lab-preset-btn[data-l6tab]').forEach((b) => {
        b.classList.toggle('active', b.dataset.l6tab === tab);
      });
      if (tab === 'opamp') renderOpamp();
      else renderButterworth();
    }

    mount.querySelectorAll('.lab-preset-btn[data-l6tab]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.dataset.l6tab; syncTabBtns(); });
    });

    syncTabBtns();
  }

  /* ---------- 13. LAB 7: FOURIER SERIES & GIBBS PHENOMENON (#lab-fourier-gibbs) ---------- */
  function initLabFourierGibbs() {
    const mount = document.getElementById('lab-fourier-gibbs');
    if (!mount) return;

    let N = 7;
    let ratio = 0.25; // T1 / T

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 7: Fourier-Reihen &amp; Gibbs-Phänomen Sentezleyici (V06 F.46–55 • V07 F.11–18)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Üst: İdeal kare dalga s_p(t) &amp; N harmonikli kısmi toplam s<sub>p,N</sub>(t) • Alt: Ayrık tayf S_p(k) ve si-zarfı</div>
          </div>
          <span class="slide-badge">LAB 7</span>
        </div>
        <div class="lab-controls">
          <span>Harmonik N:</span>
          ${[1, 3, 7, 19, 79].map((nv) => `<button type="button" class="lab-preset-btn ${nv === N ? 'active' : ''}" data-l7n="${nv}">N = ${nv}</button>`).join('')}
          <label class="lab-slider-row">
            <span>N: <code id="l7NVal">${N}</code></span>
            <input type="range" id="l7N" min="1" max="79" step="1" value="${N}" />
          </label>
        </div>
        <div class="lab-controls">
          <span>Darbe Genişliği Oranı T₁/T:</span>
          ${[
            { r: 0.0625, lbl: 'T₁ = T/16' },
            { r: 0.125, lbl: 'T₁ = T/8' },
            { r: 0.25, lbl: 'T₁ = T/4 (%50 Kare)' },
            { r: 0.375, lbl: 'T₁ = 3T/8' },
          ].map((o) => `<button type="button" class="lab-preset-btn ${o.r === ratio ? 'active' : ''}" data-l7r="${o.r}">${o.lbl}</button>`).join('')}
        </div>
        <div class="lab-svg-wrap" id="l7TopWrap"></div>
        <div class="lab-svg-wrap" id="l7BotWrap"></div>
        <div class="lab-readout" id="l7Readout"></div>
      </div>
    `;

    const nSl = document.getElementById('l7N');
    const nLbl = document.getElementById('l7NVal');
    const topWrap = document.getElementById('l7TopWrap');
    const botWrap = document.getElementById('l7BotWrap');
    const readout = document.getElementById('l7Readout');

    function spCoeff(k, r) {
      if (k === 0) return 2 * r;
      return Math.sin(Math.PI * k * 2 * r) / (Math.PI * k);
    }

    function render() {
      nLbl.textContent = N;
      nSl.value = N;
      mount.querySelectorAll('.lab-preset-btn[data-l7n]').forEach((b) => {
        b.classList.toggle('active', parseInt(b.dataset.l7n, 10) === N);
      });
      mount.querySelectorAll('.lab-preset-btn[data-l7r]').forEach((b) => {
        b.classList.toggle('active', Math.abs(parseFloat(b.dataset.l7r) - ratio) < 1e-6);
      });

      const coeffs = [spCoeff(0, ratio)];
      for (let k = 1; k <= N; k++) coeffs.push(spCoeff(k, ratio));

      const evalApprox = (t) => {
        let sum = coeffs[0];
        for (let k = 1; k <= N; k++) {
          sum += 2 * coeffs[k] * Math.cos(2 * Math.PI * k * t);
        }
        return sum;
      };
      const evalIdeal = (t) => {
        let u = t - Math.round(t);
        return Math.abs(u) <= ratio ? 1 : 0;
      };

      // Sample time over [-1, 1] (2 periods)
      const W = 640, H = 200, pL = 44, pR = 18, pT = 20, pB = 26;
      const tMin = -1.0, tMax = 1.0, yMin = -0.22, yMax = 1.24;
      const mx = (t) => pL + ((t - tMin) / (tMax - tMin)) * (W - pL - pR);
      const my = (y) => H - pB - ((y - yMin) / (yMax - yMin)) * (H - pT - pB);

      const idSet = new Set();
      for (let i = 0; i <= 400; i++) idSet.add(tMin + (i / 400) * (tMax - tMin));
      [-1 + ratio, -ratio, ratio, 1 - ratio].forEach((c) => {
        idSet.add(c - 1e-4); idSet.add(c); idSet.add(c + 1e-4);
      });
      const idXs = Array.from(idSet).sort((a, b) => a - b);
      const idYs = idXs.map(evalIdeal);

      const appXs = [], appYs = [];
      let maxVal = -999;
      for (let i = 0; i <= 500; i++) {
        const tv = tMin + (i / 500) * (tMax - tMin);
        const yv = evalApprox(tv);
        if (yv > maxVal) maxVal = yv;
        appXs.push(tv); appYs.push(yv);
      }
      const overshootPct = Math.max(0, (maxVal - 1) * 100);

      topWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <line x1="${pL}" y1="${my(1)}" x2="${W - pR}" y2="${my(1)}" stroke="var(--border)" stroke-dasharray="4,3"/>
          <line x1="${pL}" y1="${my(0)}" x2="${W - pR}" y2="${my(0)}" stroke="var(--text)" stroke-width="1.3"/>
          <line x1="${mx(0)}" y1="${pT}" x2="${mx(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.3"/>
          ${[-1, -0.5, 0, 0.5, 1].map((tv) => `<text x="${mx(tv)}" y="${H - 8}" text-anchor="middle" font-size="10" fill="var(--text-muted)">${tv}T</text>`).join('')}
          <polyline points="${makePolylinePoints(idXs, idYs, mx, my)}" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="5,3"/>
          <polyline points="${makePolylinePoints(appXs, appYs, mx, my)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.6"/>
          <text x="${W - pR}" y="14" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--rwth-blue)">Tepe = ${fmtNum(maxVal, 4)} (Gibbs Aşımı: +%${fmtNum(overshootPct, 2)})</text>
        </svg>
      `;

      // Bottom SVG: Spectrum S_p(k) for k = -12..12 + dashed si envelope
      const kMax = 12;
      const mxs = (k) => pL + ((k + kMax) / (2 * kMax)) * (W - pL - pR);
      const sMax = Math.max(0.45, 2 * ratio * 1.15);
      const mys = (v) => H - pB - ((v - (-0.25 * sMax)) / (1.35 * sMax)) * (H - pT - pB);

      const envXs = [], envYs = [];
      for (let i = 0; i <= 220; i++) {
        const kv = -kMax + (i / 220) * (2 * kMax);
        envXs.push(kv);
        envYs.push(2 * ratio * sincPi(Math.PI * kv * 2 * ratio));
      }
      let stems = '';
      for (let k = -kMax; k <= kMax; k++) {
        const sk = spCoeff(k, ratio);
        const px = mxs(k), y0 = mys(0), yk = mys(sk);
        const active = Math.abs(k) <= N;
        stems += `<line x1="${px}" y1="${y0}" x2="${px}" y2="${yk}" stroke="${active ? 'var(--accent-cyan)' : 'var(--border)'}" stroke-width="${active ? 2.8 : 1.5}"/>`;
        stems += `<circle cx="${px}" cy="${yk}" r="${active ? 3.8 : 2.5}" fill="${active ? 'var(--rwth-blue)' : 'var(--text-muted)'}"/>`;
        if (k % 2 === 0) stems += `<text x="${px}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">${k}</text>`;
      }

      botWrap.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
          <line x1="${pL}" y1="${mys(0)}" x2="${W - pR}" y2="${mys(0)}" stroke="var(--text)" stroke-width="1.3"/>
          <line x1="${mxs(0)}" y1="${pT}" x2="${mxs(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.3"/>
          <polyline points="${makePolylinePoints(envXs, envYs, mxs, mys)}" fill="none" stroke="#d97706" stroke-width="1.5" stroke-dasharray="5,3"/>
          ${stems}
          <text x="${W - pR}" y="14" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--accent-cyan)">S_p(k) Spektrumu (k = −12 … +12) | Turuncu: 2(T₁/T)·si Zarfı</text>
        </svg>
      `;

      const Ls = 2 * ratio;
      let Lsn = coeffs[0] * coeffs[0];
      for (let k = 1; k <= N; k++) Lsn += 2 * coeffs[k] * coeffs[k];
      const Le = Math.max(0, Ls - Lsn);

      readout.innerHTML = `
        <div>
          <strong>DC (S_p(0)):</strong> ${fmtNum(coeffs[0], 4)} &nbsp;|&nbsp;
          <strong>Toplam Güç L_s:</strong> ${fmtNum(Ls, 4)} &nbsp;|&nbsp;
          <strong>Parseval Gücü L<sub>s,${N}</sub>:</strong> ${fmtNum(Lsn, 5)} (%${fmtNum((Lsn / Ls) * 100, 2)}) &nbsp;|&nbsp;
          <strong>Hata Gücü L<sub>e,${N}</sub>:</strong> ${fmtNum(Le, 5)}<br>
          <span style="font-family:var(--font-sans)">N = 79 olsa bile hata gücü L_e → 0 olur ama sıçrama kenarındaki Gibbs aşımı ~%8.95'te SABİT kalır! T₁/T küçüldükçe tayfın genişlediğine dikkat et.</span>
        </div>
      `;
    }

    nSl.addEventListener('input', () => { N = parseInt(nSl.value, 10); render(); });
    mount.querySelectorAll('.lab-preset-btn[data-l7n]').forEach((b) => {
      b.addEventListener('click', () => { N = parseInt(b.dataset.l7n, 10); render(); });
    });
    mount.querySelectorAll('.lab-preset-btn[data-l7r]').forEach((b) => {
      b.addEventListener('click', () => { ratio = parseFloat(b.dataset.l7r); render(); });
    });

    render();
  }

  /* ---------- 14. LAB 8: FOURIER RECT <-> SI & DUALITY (#lab-fourier-rect-si) ---------- */
  function initLabFourierRectSi() {
    const mount = document.getElementById('lab-fourier-rect-si');
    if (!mount) return;

    let mode = 'rectTime'; // 'rectTime' or 'idealLp'
    let T = 1.0;
    let t0 = 0.0;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 8: rect(t/T) ∘─● |T|·si(πTf) Benzerlik, Öteleme &amp; Dualite Labı (V08 F.24–26)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Zaman genişliği T büyüyünce frekans bant genişliği 1/T nasıl daralır? (veya tam tersi: İdeal Alçak Geçiren!)</div>
          </div>
          <span class="slide-badge">LAB 8</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-l8m="rectTime">Mod A: Zaman Darbesi rect((t−t₀)/T)</button>
          <button type="button" class="lab-preset-btn" data-l8m="idealLp">Mod B: Dualite — İdeal Tiefpass S(f)=rect(f·T)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Genişlik Parametresi T: <code id="l8TVal">1.00</code></span>
            <input type="range" id="l8T" min="0.4" max="3.6" step="0.2" value="1.0" />
          </label>
          <label class="lab-slider-row">
            <span>Zaman Ötelemesi t₀: <code id="l8ShVal">0.00</code></span>
            <input type="range" id="l8Sh" min="-1.5" max="1.5" step="0.25" value="0" />
          </label>
        </div>
        <div class="grid-3" id="l8Grid"></div>
        <div class="lab-readout" id="l8Readout"></div>
      </div>
    `;

    const tSl = document.getElementById('l8T');
    const shSl = document.getElementById('l8Sh');
    const tLbl = document.getElementById('l8TVal');
    const shLbl = document.getElementById('l8ShVal');
    const gridEl = document.getElementById('l8Grid');
    const readout = document.getElementById('l8Readout');

    function wrapPi(ang) {
      let a = ((ang + Math.PI) % (2 * Math.PI));
      if (a < 0) a += 2 * Math.PI;
      return a - Math.PI;
    }

    function render() {
      tLbl.textContent = T.toFixed(2);
      shLbl.textContent = (t0 >= 0 ? '+' : '') + t0.toFixed(2);
      mount.querySelectorAll('.lab-preset-btn[data-l8m]').forEach((b) => {
        b.classList.toggle('active', b.dataset.l8m === mode);
      });

      const W = 280, H = 185, pL = 34, pR = 12, pT = 22, pB = 26;

      // 1) Time plot
      const tMin = -3.6, tMax = 3.6;
      const mxt = (x) => pL + ((x - tMin) / (tMax - tMin)) * (W - pL - pR);
      let timeFn, magFn, phaseFn, yMaxT, yMaxF;

      if (mode === 'rectTime') {
        timeFn = (t) => (Math.abs((t - t0) / T) <= 0.5 ? 1 : 0);
        magFn = (f) => Math.abs(T * sincPi(Math.PI * T * f));
        phaseFn = (f) => {
          const val = sincPi(Math.PI * T * f);
          if (Math.abs(val) < 1e-3) return NaN;
          const base = val < 0 ? Math.PI : 0;
          return wrapPi(base - 2 * Math.PI * f * t0);
        };
        yMaxT = 1.25;
        yMaxF = Math.max(1.2, T * 1.15);
      } else {
        timeFn = (t) => (1 / T) * sincPi((Math.PI * (t - t0)) / T);
        magFn = (f) => (Math.abs(f * T) <= 0.5 ? 1 : 0);
        phaseFn = (f) => (Math.abs(f * T) <= 0.5 ? wrapPi(-2 * Math.PI * f * t0) : NaN);
        yMaxT = Math.max(1.2, (1 / T) * 1.18);
        yMaxF = 1.25;
      }

      const myt = (y) => H - pB - ((y - (-0.35 * yMaxT)) / (1.45 * yMaxT)) * (H - pT - pB);
      const tSet = new Set();
      for (let i = 0; i <= 260; i++) tSet.add(tMin + (i / 260) * (tMax - tMin));
      if (mode === 'rectTime') {
        [t0 - T / 2, t0 + T / 2].forEach((c) => {
          if (c >= tMin && c <= tMax) { tSet.add(c - 1e-4); tSet.add(c); tSet.add(c + 1e-4); }
        });
      }
      const tXs = Array.from(tSet).sort((a, b) => a - b);
      const tYs = tXs.map(timeFn);

      const timeSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:8px">
          <div style="font-weight:800;font-size:12px;color:var(--rwth-blue);margin-bottom:3px">1) Zaman Sinyali s(t)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxt(0)}" y1="${pT}" x2="${mxt(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <polyline points="${makePolylinePoints(tXs, tYs, mxt, myt)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" fill="var(--text-muted)">t ∈ [−3.6, 3.6]</text>
          </svg>
        </div>
      `;

      // 2) Magnitude |S(f)|
      const fMin = -3.2, fMax = 3.2;
      const mxf = (f) => pL + ((f - fMin) / (fMax - fMin)) * (W - pL - pR);
      const myf = (y) => H - pB - ((y + 0.08 * yMaxF) / (1.18 * yMaxF)) * (H - pT - pB);
      const fSet = new Set();
      for (let i = 0; i <= 260; i++) fSet.add(fMin + (i / 260) * (fMax - fMin));
      if (mode === 'idealLp') {
        const fc = 0.5 / T;
        [-fc, fc].forEach((c) => {
          if (c >= fMin && c <= fMax) { fSet.add(c - 1e-4); fSet.add(c); fSet.add(c + 1e-4); }
        });
      }
      const fXs = Array.from(fSet).sort((a, b) => a - b);
      const fYs = fXs.map(magFn);
      const bwX = mode === 'rectTime' ? 1 / T : 0.5 / T;
      const bwLine = bwX <= fMax
        ? `<line x1="${mxf(bwX)}" y1="${pT}" x2="${mxf(bwX)}" y2="${myf(0)}" stroke="#d97706" stroke-dasharray="3,3"/><text x="${mxf(bwX) + 3}" y="${pT + 10}" font-size="9" font-weight="700" fill="#d97706">${fmtNum(bwX, 2)} Hz</text>`
        : '';

      const magSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:8px">
          <div style="font-weight:800;font-size:12px;color:var(--rwth-blue);margin-bottom:3px">2) Genlik Spektrumu |S(f)|</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myf(0)}" x2="${W - pR}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${bwLine}
            <polyline points="${makePolylinePoints(fXs, fYs, mxf, myf)}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5"/>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" fill="var(--accent-cyan)">Tepe = ${fmtNum(mode === 'rectTime' ? T : 1, 2)}</text>
          </svg>
        </div>
      `;

      // 3) Phase φ(f) ∈ (-π, π]
      const myp = (p) => H - pB - ((p + Math.PI * 1.15) / (2.3 * Math.PI)) * (H - pT - pB);
      let phaseDots = '';
      for (let i = 0; i <= 180; i++) {
        const fv = fMin + (i / 180) * (fMax - fMin);
        const ph = phaseFn(fv);
        if (Number.isFinite(ph)) {
          phaseDots += `<circle cx="${mxf(fv).toFixed(1)}" cy="${myp(ph).toFixed(1)}" r="1.6" fill="#dc2626"/>`;
        }
      }

      const phSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:8px">
          <div style="font-weight:800;font-size:12px;color:var(--rwth-blue);margin-bottom:3px">3) Faz φ(f) ∈ (−π, π]</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myp(Math.PI)}" x2="${W - pR}" y2="${myp(Math.PI)}" stroke="var(--border)" stroke-dasharray="3,3"/>
            <line x1="${pL}" y1="${myp(-Math.PI)}" x2="${W - pR}" y2="${myp(-Math.PI)}" stroke="var(--border)" stroke-dasharray="3,3"/>
            <line x1="${pL}" y1="${myp(0)}" x2="${W - pR}" y2="${myp(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${phaseDots}
            <text x="${pL + 2}" y="${myp(Math.PI) - 3}" font-size="8.5" fill="var(--text-muted)">+π</text>
            <text x="${pL + 2}" y="${myp(-Math.PI) + 10}" font-size="8.5" fill="var(--text-muted)">−π</text>
          </svg>
        </div>
      `;

      gridEl.innerHTML = timeSvg + magSvg + phSvg;

      if (mode === 'rectTime') {
        readout.innerHTML = `
          <div>
            <strong>Çift (3.78 + 3.64):</strong> rect((t − ${fmtNum(t0, 2)}) / ${fmtNum(T, 2)}) ∘─● ${fmtNum(T, 2)}·si(${fmtNum(T, 2)}πf)·e^(−j2πf·(${fmtNum(t0, 2)}))<br>
            <strong>Tepe S(0):</strong> |T| = ${fmtNum(T, 2)} &nbsp;|&nbsp;
            <strong>İlk Sıfır Geçişi:</strong> f = ±1/T = ±${fmtNum(1 / T, 2)} Hz &nbsp;|&nbsp;
            <span style="font-family:var(--font-sans)">si işareti negatife düştüğü lobelerde φ(f)'de ±π sıçraması görülür!</span>
          </div>
        `;
      } else {
        readout.innerHTML = `
          <div>
            <strong>İdeal Alçak Geçiren Dualitesi (3.80):</strong> (1/${fmtNum(T, 2)})·si(π(t − ${fmtNum(t0, 2)})/${fmtNum(T, 2)}) ∘─● rect(${fmtNum(T, 2)}f)·e^(−j2πf·(${fmtNum(t0, 2)}))<br>
            <strong>Kesim Frekansı:</strong> |f| ≤ 1/(2T) = ${fmtNum(0.5 / T, 2)} Hz &nbsp;|&nbsp;
            <span style="font-family:var(--font-sans)">Zaman alanında si fonksiyonu t &lt; 0 için sıfır olmadığından İdeal Tiefpass Kausal DEĞİLDİR!</span>
          </div>
        `;
      }
    }

    tSl.addEventListener('input', () => { T = parseFloat(tSl.value); render(); });
    shSl.addEventListener('input', () => { t0 = parseFloat(shSl.value); render(); });
    mount.querySelectorAll('.lab-preset-btn[data-l8m]').forEach((b) => {
      b.addEventListener('click', () => { mode = b.dataset.l8m; render(); });
    });

    render();
  }

  /* ---------- 14B. LAB 9: STFT PENCERELEME & HİLBERT ANALİTİK SİNYAL (#lab-stft-hilbert) ---------- */
  function initLabStftHilbert() {
    const mount = document.getElementById('lab-stft-hilbert');
    if (!mount) return;

    let tab = 'stft';
    let winType = 'hann';
    let T0 = 1.2;
    let f0 = 1.5;
    let hilbKind = 'rect';

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 9: STFT Pencereleme (Rect/Hann/Gauß) &amp; Hilbert Analitik Sinyal s₊(t) (V09 F.29–45)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Kısa zamanlı tayf pencereleme T₀ ödünleşimi veya sağ taraflı analitik sinyal s₊(t) &amp; tek yanlı S₊(f) görünümü</div>
          </div>
          <span class="slide-badge">LAB 9</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-l9tab="stft">Sekme A: STFT (Rect / Hann / Gauß-Gabor)</button>
          <button type="button" class="lab-preset-btn" data-l9tab="hilbert">Sekme B: Hilbert &amp; Analitik Sinyal s₊(t)</button>
        </div>
        <div id="l9Body"></div>
      </div>
    `;

    const bodyEl = document.getElementById('l9Body');

    function renderStft() {
      const winFn = (tau) => {
        if (winType === 'rect') return Math.abs(tau) <= T0 / 2 ? 1 : 0;
        if (winType === 'hann') return Math.abs(tau) <= T0 / 2 ? 0.5 * (1 + Math.cos((2 * Math.PI * tau) / T0)) : 0;
        return Math.exp(-Math.PI * Math.pow(tau / T0, 2));
      };
      const specW = (f) => {
        if (winType === 'rect') return T0 * sincPi(Math.PI * T0 * f);
        if (winType === 'hann') {
          return T0 * (0.5 * sincPi(Math.PI * T0 * f) + 0.25 * sincPi(Math.PI * T0 * (f + 1 / T0)) + 0.25 * sincPi(Math.PI * T0 * (f - 1 / T0)));
        }
        return T0 * Math.exp(-Math.PI * Math.pow(T0 * f, 2));
      };

      const W = 310, H = 205, pL = 36, pR = 14, pT = 22, pB = 26;
      const tMin = -2.0, tMax = 2.0;
      const mxt = (t) => pL + ((t - tMin) / (tMax - tMin)) * (W - pL - pR);
      const myt = (y) => H - pB - ((y - (-1.18)) / 2.36) * (H - pT - pB);

      const tSet = new Set();
      for (let i = 0; i <= 260; i++) tSet.add(tMin + (i / 260) * (tMax - tMin));
      if (winType === 'rect') {
        [-T0 / 2, T0 / 2].forEach((c) => {
          if (c >= tMin && c <= tMax) { tSet.add(c - 1e-4); tSet.add(c); tSet.add(c + 1e-4); }
        });
      }
      const tXs = Array.from(tSet).sort((a, b) => a - b);
      const wYs = tXs.map(winFn);
      const stYs = tXs.map((t) => Math.cos(2 * Math.PI * f0 * t) * winFn(t));

      const leftSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">1) Pencere w(τ) &amp; s_T(τ,0) = cos(2πf₀τ)·w(τ)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxt(0)}" y1="${pT}" x2="${mxt(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <polyline points="${makePolylinePoints(tXs, wYs, mxt, myt)}" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>
            <polyline points="${makePolylinePoints(tXs, stYs, mxt, myt)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.4"/>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--text-muted)">Turuncu: w(τ) | Mavi: s_T(τ,0)</text>
          </svg>
        </div>
      `;

      const fMin = -4.0, fMax = 4.0;
      const mxf = (f) => pL + ((f - fMin) / (fMax - fMin)) * (W - pL - pR);
      const yMaxF = Math.max(0.8, T0 * 0.65);
      const myf = (y) => H - pB - ((y + 0.08 * yMaxF) / (1.22 * yMaxF)) * (H - pT - pB);
      const fXs = [], stfYs = [];
      for (let i = 0; i <= 260; i++) {
        const fv = fMin + (i / 260) * (fMax - fMin);
        fXs.push(fv);
        stfYs.push(Math.abs(0.5 * (specW(fv + f0) + specW(fv - f0))));
      }

      const rightSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) STFT Genlik Tayfı |S_T(f,0)| (f₀ = ${f0.toFixed(2)} Hz)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myf(0)}" x2="${W - pR}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(f0)}" y1="${pT}" x2="${mxf(f0)}" y2="${myf(0)}" stroke="#15803d" stroke-dasharray="3,3"/>
            <line x1="${mxf(-f0)}" y1="${pT}" x2="${mxf(-f0)}" y2="${myf(0)}" stroke="#15803d" stroke-dasharray="3,3"/>
            <polyline points="${makePolylinePoints(fXs, stfYs, mxf, myf)}" fill="none" stroke="var(--accent-cyan)" stroke-width="2.5"/>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Ana Lob Genişliği ≈ ${winType === 'rect' ? fmtNum(2 / T0, 2) : fmtNum(4 / T0, 2)} Hz</text>
          </svg>
        </div>
      `;

      const winMeta = {
        rect: {
          name: 'Rechteckfenster rect(τ/T₀)',
          reconstruct: 'Evet ✓ (T ≤ T₀ ile ∑ w(τ−nT)=c)',
          note: 'Dar ana lob (2/T₀) fakat yüksek yan loblar ve negatif si sızıntısı (spektral yayılma)!',
        },
        hann: {
          name: 'Raised Cosine / Hann cos²(πτ/T₀)·rect(τ/T₀)',
          reconstruct: 'Evet ✓ (%50 örtüşme T = T₀/2 ile ∑ w(τ−nT) ≡ 1!)',
          note: 'Yan loblar hızlı bastırılır; hem temiz spektrum hem tam geri çatma sağlar (V09 F.41, 3.115)!',
        },
        gauss: {
          name: 'Gauß-Fenster (Gabor-Transformation) e^(−π(τ/T₀)²)',
          reconstruct: 'HAYIR ✗ (∑ w(τ−nT) sabit c olmaz — geri çatılamaz!)',
          note: 'Sıfırı ve yan lobu yoktur, 1/T₀² den hızlı söner; ancak Gabor ile ayrık kesitlerden tam geri çatma mümkün değildir (V09 F.42–43)!',
        },
      };

      const wm = winMeta[winType];
      bodyEl.innerHTML = `
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn ${winType === 'rect' ? 'active' : ''}" data-l9w="rect">Rechteck (rect)</button>
          <button type="button" class="lab-preset-btn ${winType === 'hann' ? 'active' : ''}" data-l9w="hann">Raised Cosine / Hann</button>
          <button type="button" class="lab-preset-btn ${winType === 'gauss' ? 'active' : ''}" data-l9w="gauss">Gauß (Gabor)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Pencere Süresi T₀: <code>${T0.toFixed(1)} s</code></span>
            <input type="range" id="l9T0" min="0.4" max="3.0" step="0.2" value="${T0}" />
          </label>
          <label class="lab-slider-row">
            <span>Sinyal Frekansı f₀: <code>${f0.toFixed(2)} Hz</code></span>
            <input type="range" id="l9F0" min="0.5" max="3.0" step="0.25" value="${f0}" />
          </label>
        </div>
        <div class="grid-2">${leftSvg}${rightSvg}</div>
        <div class="lab-readout">
          <strong>Seçili Pencere:</strong> ${wm.name} &nbsp;|&nbsp;
          <strong>Geri Çatma (∑w=c):</strong> ${wm.reconstruct}<br>
          <span style="font-family:var(--font-sans)"><strong>Süre–Frekans Ödünleşimi:</strong> T₀ büyüdükçe frekans tepeleri keskinleşir (daha iyi spektral doğruluk), ancak zamandaki ani değişimler bulanıklaşır! ${wm.note}</span>
        </div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-l9w]').forEach((b) => {
        b.addEventListener('click', () => { winType = b.dataset.l9w; renderStft(); });
      });
      document.getElementById('l9T0').addEventListener('input', (e) => { T0 = parseFloat(e.target.value); renderStft(); });
      document.getElementById('l9F0').addEventListener('input', (e) => { f0 = parseFloat(e.target.value); renderStft(); });
    }

    function renderHilbert() {
      const W = 310, H = 205, pL = 36, pR = 14, pT = 22, pB = 26;
      const tMin = -2.2, tMax = 2.2;
      const mxt = (t) => pL + ((t - tMin) / (tMax - tMin)) * (W - pL - pR);
      const myt = (y) => H - pB - ((y - (-1.15)) / 2.3) * (H - pT - pB);

      let rePts = '', imPts = '', extraT = '', specSvg = '', infoHtml = '';

      if (hilbKind === 'rect') {
        const tsRe = [], ysRe = [];
        for (let i = 0; i <= 240; i++) {
          const tv = tMin + (i / 240) * (tMax - tMin);
          tsRe.push(tv); ysRe.push(Math.abs(tv) <= 0.5 ? 0.5 : 0);
        }
        rePts = makePolylinePoints(tsRe, ysRe, mxt, myt);

        const segs = [[-2.2, -0.53], [-0.47, 0.47], [0.53, 2.2]];
        let imPolys = '';
        segs.forEach(([a, b]) => {
          const xs = [], ys = [];
          for (let i = 0; i <= 80; i++) {
            const tv = a + (i / 80) * (b - a);
            const val = (1 / (2 * Math.PI)) * Math.log(Math.abs((tv + 0.5) / (tv - 0.5)));
            xs.push(tv);
            ys.push(Math.max(-1.12, Math.min(1.12, val)));
          }
          imPolys += `<polyline points="${makePolylinePoints(xs, ys, mxt, myt)}" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>`;
        });
        extraT = `${imPolys}<line x1="${mxt(-0.5)}" y1="${pT}" x2="${mxt(-0.5)}" y2="${H - pB}" stroke="#dc2626" stroke-dasharray="3,3"/><line x1="${mxt(0.5)}" y1="${pT}" x2="${mxt(0.5)}" y2="${H - pB}" stroke="#dc2626" stroke-dasharray="3,3"/>`;

        const fMin = -3.0, fMax = 3.0;
        const mxf = (f) => pL + ((f - fMin) / (fMax - fMin)) * (W - pL - pR);
        const myf = (y) => H - pB - ((y + 0.35) / 1.55) * (H - pT - pB);
        const fXs = [], fOrig = [], fPos = [];
        for (let i = 0; i <= 240; i++) {
          const fv = fMin + (i / 240) * (fMax - fMin);
          const sv = sincPi(Math.PI * fv);
          fXs.push(fv); fOrig.push(sv); fPos.push(fv >= 0 ? sv : 0);
        }
        specSvg = `
          <div class="lab-svg-wrap" style="margin:0;padding:10px">
            <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) Tek Yanlı Spektrum S₊(f) = S(f)·ε(f) (f &lt; 0 Sıfır!)</div>
            <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
              <line x1="${pL}" y1="${myf(0)}" x2="${W - pR}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.2"/>
              <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
              <polyline points="${makePolylinePoints(fXs, fOrig, mxf, myf)}" fill="none" stroke="var(--text-muted)" stroke-width="1.6" stroke-dasharray="4,3"/>
              <polyline points="${makePolylinePoints(fXs, fPos, mxf, myf)}" fill="none" stroke="#15803d" stroke-width="2.6"/>
              <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="#15803d">Yeşil: S₊(f) | Gri: Çift Yanlı S(f)</text>
            </svg>
          </div>
        `;
        infoHtml = `<strong>Analitik Dikdörtgen (V09 F.32):</strong> s₊(t) = ½·rect(t) + j/(2π)·ln|(t+½)/(t−½)|. Dikdörtgenin köşelerinde (t = ±0,5) sanal kısım logaritmik olarak ±∞'a sıçrar, ancak f &lt; 0 frekansları tamamen sıfırlanır!`;
      } else {
        const xs = [], ysRe = [], ysIm = [];
        for (let i = 0; i <= 240; i++) {
          const tv = tMin + (i / 240) * (tMax - tMin);
          xs.push(tv);
          ysRe.push(0.5 * Math.cos(2 * Math.PI * 1.0 * tv));
          ysIm.push(0.5 * Math.sin(2 * Math.PI * 1.0 * tv));
        }
        rePts = makePolylinePoints(xs, ysRe, mxt, myt);
        extraT = `<polyline points="${makePolylinePoints(xs, ysIm, mxt, myt)}" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>`;

        const fMin = -2.0, fMax = 2.0;
        const mxf = (f) => pL + ((f - fMin) / (fMax - fMin)) * (W - pL - pR);
        const myf = (y) => H - pB - ((y + 0.1) / 0.8) * (H - pT - pB);
        specSvg = `
          <div class="lab-svg-wrap" style="margin:0;padding:10px">
            <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) S₊(f) = ½·δ(f − F) (Negatif −F Yok Edildi!)</div>
            <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
              <line x1="${pL}" y1="${myf(0)}" x2="${W - pR}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.2"/>
              <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
              <line x1="${mxf(-1)}" y1="${myf(0)}" x2="${mxf(-1)}" y2="${myf(0.5)}" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="3,3"/>
              <circle cx="${mxf(-1)}" cy="${myf(0.5)}" r="3.5" fill="var(--text-muted)"/>
              <line x1="${mxf(1)}" y1="${myf(0)}" x2="${mxf(1)}" y2="${myf(0.5)}" stroke="#15803d" stroke-width="3"/>
              <circle cx="${mxf(1)}" cy="${myf(0.5)}" r="4.5" fill="#15803d"/>
              <text x="${mxf(-1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" fill="var(--text-muted)">−F (yok)</text>
              <text x="${mxf(1)}" y="${H - 8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">+F (½)</text>
            </svg>
          </div>
        `;
        infoHtml = `<strong>Hilbert Allpass (V09 F.34–36):</strong> cos(2πFt) * 1/(πt) = sin(2πFt) ⇒ s₊(t) = ½cos(2πFt) + j·½sin(2πFt) = ½e^(+j2πFt)! Mavi reel, turuncu 90° kaymış sanal bileşendir ve s(t) = 2·Re{s₊(t)} ile tam geri alınır.`;
      }

      const timeSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">1) Analitik Sinyal: Mavi Re{s₊(t)}, Turuncu Im{s₊(t)}</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxt(0)}" y1="${pT}" x2="${mxt(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${extraT}
            <polyline points="${rePts}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
          </svg>
        </div>
      `;

      bodyEl.innerHTML = `
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn ${hilbKind === 'rect' ? 'active' : ''}" data-l9h="rect">s(t) = rect(t) → ½rect + j/(2π)ln|...|</button>
          <button type="button" class="lab-preset-btn ${hilbKind === 'cos' ? 'active' : ''}" data-l9h="cos">s(t) = cos(2πFt) → ½e^(+j2πFt)</button>
        </div>
        <div class="grid-2">${timeSvg}${specSvg}</div>
        <div class="lab-readout">${infoHtml}</div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-l9h]').forEach((b) => {
        b.addEventListener('click', () => { hilbKind = b.dataset.l9h; renderHilbert(); });
      });
    }

    function syncTabs() {
      mount.querySelectorAll('.lab-preset-btn[data-l9tab]').forEach((b) => b.classList.toggle('active', b.dataset.l9tab === tab));
      if (tab === 'stft') renderStft();
      else renderHilbert();
    }
    mount.querySelectorAll('.lab-preset-btn[data-l9tab]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.dataset.l9tab; syncTabs(); });
    });
    syncTabs();
  }

  /* ---------- 14C. LAB 10: ABTASTTHEOREM & ALIASING SIMÜLATÖRÜ (#lab-sampling-aliasing) ---------- */
  function initLabSamplingAliasing() {
    const mount = document.getElementById('lab-sampling-aliasing');
    if (!mount) return;

    let F1 = 0.75;
    let R = 1.0;
    let phiDeg = 0;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 10: Abtasttheorem &amp; Aliasing Simülatörü (V10 F.27–43)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sol: Zaman sinyali cos(2πF₁t + φ), örnekler s(nT) &amp; geri çatılan s̃(t) • Sağ: Periyodik tayf S_a(f) ve [−R/2, R/2] süzgeci</div>
          </div>
          <span class="slide-badge">LAB 10</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn" data-l10p="over">Überabtastung (F₁=0.4, R=2.0)</button>
          <button type="button" class="lab-preset-btn active" data-l10p="v10">V10 F.34 Alias (F₁=3R/4 = 0.75, R=1)</button>
          <button type="button" class="lab-preset-btn" data-l10p="half">Tuzak F₁ = R/2 (φ=60°)</button>
          <button type="button" class="lab-preset-btn" data-l10p="high">Yüksek Alias (F₁=1.25, R=1)</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Sinyal Frekansı F₁: <code id="l10FVal">0.75 Hz</code></span>
            <input type="range" id="l10F" min="0.1" max="1.5" step="0.05" value="0.75" />
          </label>
          <label class="lab-slider-row">
            <span>Örnekleme Hızı R = 1/T: <code id="l10RVal">1.0 Hz</code></span>
            <input type="range" id="l10R" min="0.6" max="2.4" step="0.1" value="1.0" />
          </label>
          <label class="lab-slider-row">
            <span>Faz φ: <code id="l10PVal">0°</code></span>
            <input type="range" id="l10P" min="0" max="180" step="15" value="0" />
          </label>
        </div>
        <div class="grid-2" id="l10Grid"></div>
        <div class="lab-readout" id="l10Readout"></div>
      </div>
    `;

    const fSl = document.getElementById('l10F');
    const rSl = document.getElementById('l10R');
    const pSl = document.getElementById('l10P');
    const fLbl = document.getElementById('l10FVal');
    const rLbl = document.getElementById('l10RVal');
    const pLbl = document.getElementById('l10PVal');
    const gridEl = document.getElementById('l10Grid');
    const readout = document.getElementById('l10Readout');

    function render() {
      fLbl.textContent = `${F1.toFixed(2)} Hz`;
      rLbl.textContent = `${R.toFixed(1)} Hz`;
      pLbl.textContent = `${phiDeg}°`;
      fSl.value = F1; rSl.value = R; pSl.value = phiDeg;

      const T = 1 / R;
      const phi = (phiDeg * Math.PI) / 180;
      const nyq = R / 2;

      const kFold = Math.round(F1 / R);
      const fSigned = F1 - kFold * R;
      const fAlias = Math.abs(fSigned);
      const isHalfTrap = Math.abs(Math.abs(fSigned) - nyq) < 0.015;
      const isZeroTrap = fAlias < 0.015;
      const isOk = F1 < nyq - 0.015;

      const evalOrig = (t) => Math.cos(2 * Math.PI * F1 * t + phi);
      const evalRec = (t) => {
        if (isZeroTrap) return Math.cos(phi);
        if (isHalfTrap) return Math.cos(phi) * Math.cos(Math.PI * R * t);
        if (fSigned >= 0) return Math.cos(2 * Math.PI * fAlias * t + phi);
        return Math.cos(2 * Math.PI * fAlias * t - phi);
      };

      const W = 310, H = 205, pL = 32, pR = 14, pT = 22, pB = 26;
      const tMin = -2.2, tMax = 2.2;
      const mxt = (t) => pL + ((t - tMin) / (tMax - tMin)) * (W - pL - pR);
      const myt = (y) => H - pB - ((y + 1.2) / 2.4) * (H - pT - pB);

      const tXs = [], origYs = [], recYs = [];
      for (let i = 0; i <= 260; i++) {
        const tv = tMin + (i / 260) * (tMax - tMin);
        tXs.push(tv); origYs.push(evalOrig(tv)); recYs.push(evalRec(tv));
      }

      let sampleMarks = '';
      const nMin = Math.ceil(tMin / T), nMax = Math.floor(tMax / T);
      for (let n = nMin; n <= nMax; n++) {
        const tn = n * T;
        const yn = evalOrig(tn);
        sampleMarks += `<line x1="${mxt(tn)}" y1="${myt(0)}" x2="${mxt(tn)}" y2="${myt(yn)}" stroke="var(--rwth-blue)" stroke-width="1.6"/>`;
        sampleMarks += `<circle cx="${mxt(tn)}" cy="${myt(yn)}" r="3.8" fill="var(--rwth-blue)"/>`;
      }

      const recCol = isOk ? '#15803d' : '#dc2626';
      const timeSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">1) Zaman: Örnekler s(nT) &amp; Geri Çatılan s̃(t)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myt(0)}" x2="${W - pR}" y2="${myt(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxt(0)}" y1="${pT}" x2="${mxt(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <polyline points="${makePolylinePoints(tXs, origYs, mxt, myt)}" fill="none" stroke="var(--text-muted)" stroke-width="1.8" stroke-dasharray="5,3"/>
            <polyline points="${makePolylinePoints(tXs, recYs, mxt, myt)}" fill="none" stroke="${recCol}" stroke-width="2.5"/>
            ${sampleMarks}
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="${recCol}">Gri: cos(2πF₁t+φ) | Kalın: s̃(t)</text>
          </svg>
        </div>
      `;

      const fLim = Math.max(2.6, R * 1.6);
      const mxf = (f) => pL + ((f + fLim) / (2 * fLim)) * (W - pL - pR);
      const myf = (y) => H - pB - ((y + 0.08) / 1.25) * (H - pT - pB);
      let fStems = '';
      for (let k = -2; k <= 2; k++) {
        [-F1 + k * R, F1 + k * R].forEach((fk) => {
          if (Math.abs(fk) > fLim) return;
          const inside = Math.abs(fk) <= nyq + 1e-4;
          const isOrig = k === 0;
          const col = inside ? (isOk ? '#15803d' : '#dc2626') : (isOrig ? 'var(--rwth-blue)' : '#94a3b8');
          fStems += `<line x1="${mxf(fk)}" y1="${myf(0)}" x2="${mxf(fk)}" y2="${myf(0.85)}" stroke="${col}" stroke-width="${inside ? 2.6 : 1.7}"/>`;
          fStems += `<circle cx="${mxf(fk)}" cy="${myf(0.85)}" r="${inside ? 4 : 3}" fill="${col}"/>`;
        });
      }

      const pbX0 = mxf(-nyq), pbX1 = mxf(nyq);
      const freqSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) Frekans: Periyodik S_a(f) &amp; [−R/2, R/2] Süzgeci</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${pbX0}" y="${myf(1.0)}" width="${pbX1 - pbX0}" height="${myf(0) - myf(1.0)}" fill="${isOk ? 'rgba(21,128,61,0.12)' : 'rgba(220,38,38,0.12)'}" stroke="${recCol}" stroke-dasharray="4,3"/>
            <line x1="${pL}" y1="${myf(0)}" x2="${W - pR}" y2="${myf(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${fStems}
            <text x="${pbX0}" y="${H - 8}" text-anchor="middle" font-size="9" fill="${recCol}">−R/2</text>
            <text x="${pbX1}" y="${H - 8}" text-anchor="middle" font-size="9" fill="${recCol}">+R/2</text>
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="${recCol}">Nyquist R/2 = ${nyq.toFixed(2)} Hz</text>
          </svg>
        </div>
      `;

      gridEl.innerHTML = timeSvg + freqSvg;
      let statusTxt = '';
      if (isOk) {
        statusTxt = `<span style="color:var(--accent-green);font-weight:800">Überabtastung ✓ (F₁ &lt; R/2)</span> — İdeal alçak geçiren orijinal F₁ = ${F1.toFixed(2)} Hz sinyalini sıfır bozulmayla geri çatar!`;
      } else if (isHalfTrap) {
        statusTxt = `<span style="color:var(--accent-red);font-weight:800">Kritik Tuzak F₁ = R/2! (V10 F.40)</span> — Örnekler (−1)ⁿ·cos(${phiDeg}°) = (−1)ⁿ·${fmtNum(Math.cos(phi), 3)}! Genlik cos(φ) kadar bozulur ve φ=90° iken sinyal tamamen YOK olur!`;
      } else {
        statusTxt = `<span style="color:var(--accent-red);font-weight:800">ALİASİNG ✗ (F₁ &gt; R/2)</span> — Spektral kopya [−R/2, R/2] içine katlandı: Sahte frekans F̃₁ = <strong>${fAlias.toFixed(2)} Hz</strong>!`;
      }
      readout.innerHTML = `
        <div>
          <strong>F₁ / R:</strong> ${F1.toFixed(2)} / ${R.toFixed(1)} = ${fmtNum(F1 / R, 3)} &nbsp;|&nbsp;
          <strong>Nyquist Sınırı R/2:</strong> ${nyq.toFixed(2)} Hz &nbsp;|&nbsp;
          <strong>Geri Çatılan F̃₁:</strong> ${fAlias.toFixed(2)} Hz<br>
          <span style="font-family:var(--font-sans)">${statusTxt}</span>
        </div>
      `;
    }

    const presets = {
      over: { f: 0.4, r: 2.0, p: 0 },
      v10: { f: 0.75, r: 1.0, p: 0 },
      half: { f: 0.5, r: 1.0, p: 60 },
      high: { f: 1.25, r: 1.0, p: 0 },
    };
    mount.querySelectorAll('.lab-preset-btn[data-l10p]').forEach((b) => {
      b.addEventListener('click', () => {
        const pr = presets[b.dataset.l10p];
        if (!pr) return;
        F1 = pr.f; R = pr.r; phiDeg = pr.p;
        mount.querySelectorAll('.lab-preset-btn[data-l10p]').forEach((x) => x.classList.toggle('active', x === b));
        render();
      });
    });
    fSl.addEventListener('input', () => { F1 = parseFloat(fSl.value); render(); });
    rSl.addEventListener('input', () => { R = parseFloat(rSl.value); render(); });
    pSl.addEventListener('input', () => { phiDeg = parseInt(pSl.value, 10); render(); });
    render();
  }

  /* ---------- 14D. LAB 11: 1. DERECE IIR DTFT & DFT / RADIX-2 FFT (#lab-iir-dft-fft) ---------- */
  function initLabIirDftFft() {
    const mount = document.getElementById('lab-iir-dft-fft');
    if (!mount) return;

    let tab = 'iir';
    let bCoef = 0.5;
    let iirMode = 'impulse';
    let dftM = 20;
    let dftN1 = 2;

    mount.innerHTML = `
      <div class="lab-card">
        <div class="card-header" style="margin-bottom:10px;padding-bottom:8px">
          <div>
            <div class="card-title" style="font-size:16px">Canlı Laboratuvar 11: 1. Derece IIR &amp; DTFT (TP↔HP) / Periyodik Rect DFT &amp; Radix-2 FFT (V12 F.17–43)</div>
            <div style="font-size:12.5px;color:var(--text-muted)">Sekme A: g(n) = s(n) + b·g(n−1) dürtü/faltung &amp; periyodik DTFT • Sekme B: Periyodik ayrık rect DFT (M=10,20,40 zero-padding) &amp; FFT</div>
          </div>
          <span class="slide-badge">LAB 11</span>
        </div>
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn active" data-l11tab="iir">Sekme A: IIR 1. Derece &amp; DTFT (TP ↔ HP)</button>
          <button type="button" class="lab-preset-btn" data-l11tab="dft">Sekme B: Periyodik Rect DFT &amp; Radix-2 FFT</button>
        </div>
        <div id="l11Body"></div>
      </div>
    `;

    const bodyEl = document.getElementById('l11Body');

    function renderIir() {
      const W = 310, H = 200, pL = 36, pR = 14, pT = 22, pB = 26;
      const nMax = 14;
      const Mrect = 4;
      const evalStem = (n) => {
        if (n < 0) return 0;
        if (iirMode === 'impulse') return Math.pow(bCoef, n);
        if (Math.abs(1 - bCoef) < 1e-6) return n < Mrect ? n + 1 : Mrect;
        if (n < Mrect) return (1 - Math.pow(bCoef, n + 1)) / (1 - bCoef);
        return (Math.pow(bCoef, n - Mrect + 1) - Math.pow(bCoef, n + 1)) / (1 - bCoef);
      };

      const stems = [];
      let yLo = -0.2, yHi = 1.2;
      for (let n = 0; n <= nMax; n++) {
        const v = evalStem(n);
        stems.push(v);
        if (v < yLo) yLo = v - 0.15;
        if (v > yHi) yHi = v + 0.15;
      }

      const mxn = (n) => pL + (n / nMax) * (W - pL - pR);
      const myn = (y) => H - pB - ((y - yLo) / (yHi - yLo)) * (H - pT - pB);
      let stemLines = '';
      for (let n = 0; n <= nMax; n++) {
        const px = mxn(n), py = myn(stems[n]);
        stemLines += `<line x1="${px}" y1="${myn(0)}" x2="${px}" y2="${py}" stroke="var(--rwth-blue)" stroke-width="2.2"/>`;
        stemLines += `<circle cx="${px}" cy="${py}" r="3.8" fill="var(--rwth-blue)"/>`;
        if (n % 2 === 0) stemLines += `<text x="${px}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">${n}</text>`;
      }

      const leftSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">${iirMode === 'impulse' ? '1) Dürtü Yanıtı h(n) = bⁿε(n)' : '1) M=4 Dikdörtgen Faltung g(n) (4.34–35)'}</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myn(0)}" x2="${W - pR}" y2="${myn(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxn(0)}" y1="${pT}" x2="${mxn(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${stemLines}
          </svg>
        </div>
      `;

      const fMin = -1.0, fMax = 1.0;
      const mxf = (f) => pL + ((f - fMin) / (fMax - fMin)) * (W - pL - pR);
      const magPeak = 1 / (1 - Math.abs(bCoef));
      const magMin = 1 / (1 + Math.abs(bCoef));
      const mym = (y) => H - pB - (y / (magPeak * 1.15)) * (H - pT - pB);
      const myp = (ph) => H - pB - ((ph + 1.65) / 3.3) * (H - pT - pB);

      const fXs = [], magYs = [], phYs = [];
      for (let i = 0; i <= 240; i++) {
        const fv = fMin + (i / 240) * (fMax - fMin);
        const den = 1 - 2 * bCoef * Math.cos(2 * Math.PI * fv) + bCoef * bCoef;
        fXs.push(fv);
        magYs.push(1 / Math.sqrt(den));
        phYs.push(Math.atan2(-bCoef * Math.sin(2 * Math.PI * fv), 1 - bCoef * Math.cos(2 * Math.PI * fv)));
      }

      const rightSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) Periyodik DTFT: |H_a(f)| (mavi) &amp; φ_a(f) (turuncu)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <rect x="${mxf(-0.5)}" y="${pT}" width="${mxf(0.5) - mxf(-0.5)}" height="${H - pT - pB}" fill="rgba(0,152,161,0.08)"/>
            <line x1="${pL}" y1="${mym(0)}" x2="${W - pR}" y2="${mym(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxf(0)}" y1="${pT}" x2="${mxf(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <polyline points="${makePolylinePoints(fXs, magYs, mxf, mym)}" fill="none" stroke="var(--rwth-blue)" stroke-width="2.5"/>
            <polyline points="${makePolylinePoints(fXs, phYs, mxf, myp)}" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3"/>
            <text x="${mxf(-0.5)}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">−½</text>
            <text x="${mxf(0.5)}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">+½</text>
          </svg>
        </div>
      `;

      const phiExt = Math.atan(Math.abs(bCoef) / Math.sqrt(Math.max(1e-6, 1 - bCoef * bCoef)));
      const fType = bCoef > 0.02 ? 'Tiefpass (0 &lt; b &lt; 1)' : bCoef < -0.02 ? 'Hochpass (−1 &lt; b &lt; 0, f−½ ötelemesi!)' : 'Bozulmasız δ(n) (b = 0)';

      bodyEl.innerHTML = `
        <div class="lab-controls">
          <button type="button" class="lab-preset-btn ${Math.abs(bCoef - 0.7) < 0.01 ? 'active' : ''}" data-l11b="0.7">Tiefpass (b = +0.7)</button>
          <button type="button" class="lab-preset-btn ${Math.abs(bCoef - 0.5) < 0.01 ? 'active' : ''}" data-l11b="0.5">Tiefpass (b = +0.5)</button>
          <button type="button" class="lab-preset-btn ${Math.abs(bCoef + 0.7) < 0.01 ? 'active' : ''}" data-l11b="-0.7">Hochpass (b = −0.7)</button>
          <button type="button" class="lab-preset-btn ${iirMode === 'impulse' ? 'active' : ''}" data-l11m="impulse">h(n) = bⁿε(n)</button>
          <button type="button" class="lab-preset-btn ${iirMode === 'conv' ? 'active' : ''}" data-l11m="conv">M=4 Rect Faltung</button>
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Geri Besleme Katsayısı b: <code>${bCoef >= 0 ? '+' : ''}${bCoef.toFixed(2)}</code></span>
            <input type="range" id="l11B" min="-0.85" max="0.85" step="0.05" value="${bCoef}" />
          </label>
        </div>
        <div class="grid-2">${leftSvg}${rightSvg}</div>
        <div class="lab-readout">
          <strong>Filtre Tipi:</strong> ${fType} &nbsp;|&nbsp;
          <strong>Tepe 1/(1−|b|):</strong> ${fmtNum(magPeak, 2)} &nbsp;|&nbsp;
          <strong>Dip 1/(1+|b|):</strong> ${fmtNum(magMin, 2)} &nbsp;|&nbsp;
          <strong>Maks. Faz |φ|ₘₐₓ:</strong> ±${fmtNum((phiExt * 180) / Math.PI, 1)}° (±${fmtNum(phiExt, 3)} rad)<br>
          <span style="font-family:var(--font-sans)">b işaret değiştirince (−1)ⁿ·h(n) dürtü yanıtı salınır ve |H_a(f)| tayfı tam f = 1/2 kadar kayarak Tiefpass ↔ Hochpass dönüşür (V12 F.26–27)!</span>
        </div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-l11b]').forEach((b) => {
        b.addEventListener('click', () => { bCoef = parseFloat(b.dataset.l11b); renderIir(); });
      });
      bodyEl.querySelectorAll('.lab-preset-btn[data-l11m]').forEach((b) => {
        b.addEventListener('click', () => { iirMode = b.dataset.l11m; renderIir(); });
      });
      document.getElementById('l11B').addEventListener('input', (e) => { bCoef = parseFloat(e.target.value); renderIir(); });
    }

    function renderDft() {
      const W = 310, H = 200, pL = 36, pR = 14, pT = 22, pB = 26;
      const half = Math.floor(dftM / 2);
      const mxn = (n) => pL + ((n + half) / dftM) * (W - pL - pR);
      const myn = (y) => H - pB - ((y + 0.1) / 1.25) * (H - pT - pB);

      let timeStems = '';
      for (let n = -half; n <= half; n++) {
        const modN = ((n % dftM) + dftM) % dftM;
        const distZero = Math.min(modN, dftM - modN);
        const val = distZero <= dftN1 ? 1 : 0;
        const px = mxn(n);
        timeStems += `<line x1="${px}" y1="${myn(0)}" x2="${px}" y2="${myn(val)}" stroke="var(--rwth-blue)" stroke-width="1.8"/>`;
        timeStems += `<circle cx="${px}" cy="${myn(val)}" r="2.6" fill="var(--rwth-blue)"/>`;
      }

      const timeSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">1) Periyodik Rect s_d(n) (M=${dftM}, 2N₁+1=${2 * dftN1 + 1} Bir)</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myn(0)}" x2="${W - pR}" y2="${myn(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxn(0)}" y1="${pT}" x2="${mxn(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            ${timeStems}
            <text x="${mxn(-half)}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">−${half}</text>
            <text x="${mxn(half)}" y="${H - 8}" text-anchor="middle" font-size="9" fill="var(--text-muted)">+${half}</text>
          </svg>
        </div>
      `;

      const sd0 = 2 * dftN1 + 1;
      const evalSdMag = (k) => {
        if (k % dftM === 0) return sd0;
        const den = Math.sin((Math.PI * k) / dftM);
        if (Math.abs(den) < 1e-8) return sd0;
        return Math.abs(Math.sin((2 * Math.PI * k * (dftN1 + 0.5)) / dftM) / den);
      };

      const myk = (y) => H - pB - ((y + 0.1 * sd0) / (1.22 * sd0)) * (H - pT - pB);
      let specStems = '';
      for (let k = -half; k <= half; k++) {
        const px = mxn(k);
        const mag = evalSdMag(k);
        specStems += `<line x1="${px}" y1="${myk(0)}" x2="${px}" y2="${myk(mag)}" stroke="var(--accent-cyan)" stroke-width="1.9"/>`;
        specStems += `<circle cx="${px}" cy="${myk(mag)}" r="2.7" fill="var(--accent-cyan)"/>`;
      }
      const envXs = [], envYs = [];
      for (let i = 0; i <= 200; i++) {
        const kv = -half + (i / 200) * dftM;
        envXs.push(kv);
        envYs.push(evalSdMag(kv));
      }

      const specSvg = `
        <div class="lab-svg-wrap" style="margin:0;padding:10px">
          <div style="font-weight:800;font-size:12.5px;color:var(--rwth-blue);margin-bottom:4px">2) DFT Genlik |S_d(k)| &amp; Zarf (S_d(0) = ${sd0})</div>
          <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
            <line x1="${pL}" y1="${myk(0)}" x2="${W - pR}" y2="${myk(0)}" stroke="var(--text)" stroke-width="1.2"/>
            <line x1="${mxn(0)}" y1="${pT}" x2="${mxn(0)}" y2="${H - pB}" stroke="var(--text)" stroke-width="1.2"/>
            <polyline points="${makePolylinePoints(envXs, envYs, mxn, myk)}" fill="none" stroke="#d97706" stroke-width="1.4" stroke-dasharray="4,3"/>
            ${specStems}
            <text x="${W - pR}" y="14" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--accent-cyan)">Zero-Padding: M büyüdükçe örnekler sıklaşır!</text>
          </svg>
        </div>
      `;

      const dftMult = dftM * dftM;
      const fftMult = Math.round(dftM * Math.log2(dftM));
      const spd = dftMult / Math.max(1, fftMult);

      bodyEl.innerHTML = `
        <div class="lab-controls">
          <span>Blok Uzunluğu M (V12 F.37):</span>
          ${[8, 10, 16, 20, 32, 40].map((mv) => `<button type="button" class="lab-preset-btn ${dftM === mv ? 'active' : ''}" data-l11dftm="${mv}">M = ${mv}</button>`).join('')}
        </div>
        <div class="lab-controls">
          <label class="lab-slider-row">
            <span>Yarı Genişlik N₁ (2N₁+1 = ${sd0} bir): <code>${dftN1}</code></span>
            <input type="range" id="l11N1" min="1" max="3" step="1" value="${dftN1}" />
          </label>
        </div>
        <div class="grid-2">${timeSvg}${specSvg}</div>
        <div class="lab-readout">
          <strong>DFT Formülü:</strong> S_d(k) = sin(2πk(N₁+½)/M) / sin(πk/M), tepe S_d(0) = ${sd0}, S_d(1) = ${fmtNum(evalSdMag(1), 3)} &nbsp;|&nbsp;
          <strong>M=${dftM} Çarpma:</strong> DFT M² = ${dftMult} vs FFT ≈ M·lb(M) = ${fftMult} (<strong>${fmtNum(spd, 2)}× hızlı</strong>; M=1024 → 102.4×, M=4096 → 341.3×)!
        </div>
      `;

      bodyEl.querySelectorAll('.lab-preset-btn[data-l11dftm]').forEach((b) => {
        b.addEventListener('click', () => { dftM = parseInt(b.dataset.l11dftm, 10); renderDft(); });
      });
      document.getElementById('l11N1').addEventListener('input', (e) => { dftN1 = parseInt(e.target.value, 10); renderDft(); });
    }

    function syncTabs() {
      mount.querySelectorAll('.lab-preset-btn[data-l11tab]').forEach((b) => b.classList.toggle('active', b.dataset.l11tab === tab));
      if (tab === 'iir') renderIir();
      else renderDft();
    }
    mount.querySelectorAll('.lab-preset-btn[data-l11tab]').forEach((b) => {
      b.addEventListener('click', () => { tab = b.dataset.l11tab; syncTabs(); });
    });
    syncTabs();
  }

  /* ---------- 15. DETECTOR ENGINE (28 PATTERNS — V01–V12) ---------- */
  function initDetector() {
    const mount = document.getElementById('detector-mount');
    if (!mount) return;

    const ITEMS = [
      {
        id: 1, cat: 'v01', badge: 'V01 F.19–21 • Dönüşüm',
        title: '1. s(a·t + b) / s₂(1 − t) Grafik Dönüşümü',
        cue: 'Soruda s(2t−1), s₂(1−t), rect((t−t₀)/T) varsa',
        recipe: '1) İç ifadeye τ = a·t + b yaz. 2) Eski aralığın iki ucunu t için çöz (a &lt; 0 ise eşitsizlik yönü döner!). 3) Rampa formülünü τ = a·t + b koyarak güncelle.',
        trap: 's(1−t) çiziminde "önce yansıtıp sonra sağa mı sola mı kaydırayım?" hatası yapma — τ = 1−t çözümü %100 hatasızdır!',
        casio: 'Kritik köşeleri τ_köşe = a·t + b çözerek bul; Lab 1 ile şekli hemen gör.',
        sec: 'sec-et3-v01-signals',
      },
      {
        id: 2, cat: 'v01', badge: 'V01 F.34–38 • LTI Testi',
        title: '2. Linearität &amp; Zeitinvarianz (LTI Testi)',
        cue: 'g(t) = ... verilip "Ist das System linear / zeitinvariant?" sorulursa',
        recipe: '1) Sıfır testi: s=0 ⇒ g=0 mı? (s(t)+5 elenir!). 2) Tr{a₁s₁+a₂s₂} = a₁g₁+a₂g₂ kontrol et. 3) Tr{s(t−t₀)} ile g(t−t₀) karşılaştır.',
        trap: 's(t)+5 lineer DEĞİLDİR! s(2t), s(−t), t·s(t) ve s(t)cos(2πFt) ise lineerdir ama ZEİTVARİANT sistemlerdir!',
        casio: 'Rastgele iki sayı s₁=2, s₂=3 seçip hızlıca sayısal sağlamasını yap.',
        sec: 'sec-et3-v01-rc-lti',
      },
      {
        id: 3, cat: 'v01', badge: 'V01 F.23–30 • Frekans Yanıtı',
        title: '3. RC H(F), Kompleks Fazör &amp; 4-Bölgeli Faz φ(F)',
        cue: 'H(F), u₁(t)=B·cos(2πFt+φ), Re{H}, Im{H}, |H(F)| sorulursa',
        recipe: '1) H(F) paydasını eşleniğiyle çarpıp Re{H} ve Im{H} ayır. 2) |H| = √(Re²+Im²). 3) Re{H} &lt; 0 ise arctan(Im/Re) yetmez, Q2: +π, Q3: −π ekle!',
        trap: 'arctan(-3/-4) yazdığında hesap makinesi +0,927 rad verir ama sayı 3. bölgededir (−2,214 rad olmalı)!',
        casio: 'MODE 2 (CMPLX) ▶r∠θ veya COMP modunda SHIFT + Pol(Re, Im) kullan! (Senaryo 0 &amp; 1)',
        sec: 'sec-et3-v01-rc-lti',
      },
      {
        id: 4, cat: 'v02', badge: 'V01 F.45–49 • V02 F.11–14',
        title: '4. Faltung: rect * rect veya rect * h_RC(t)',
        cue: 'g(t) = s(t) * h(t) veya ∫ s(τ)h(t−τ) dτ hesabı sorulursa',
        recipe: '1) h(τ) çiz, ters çevir h(−τ), t kaydır h(t−τ). 2) Örtüşme sınırlarının değiştiği kritik t aralıklarını ayır. 3) Her bölgede integrali al ve sınırda sürekliliği kontrol et.',
        trap: 'İntegral değişkeni τ\'dur! t içeren terimleri (e^(-t/RC) gibi) integral dışına çıkarmayı unutma.',
        casio: 'Sınır noktalarındaki formüllerin aynı değeri verdiğini kontrol et; Lab 3 ile izle.',
        sec: 'sec-et3-v02-faltung',
      },
      {
        id: 5, cat: 'v02', badge: 'V02 F.21–26 • Dirac',
        title: '5. Dirac Ölçekleme δ(bt+c) &amp; Siebeigenschaft',
        cue: '∫ f(t)·δ(bt+c) dt veya s(t)·δ(t−T) çarpımı görürsen',
        recipe: '1) b parantezine al: δ(b(t + c/b)) = (1/|b|)·δ(t + c/b). 2) Mutlak değer |b| koy (b &lt; 0 olsa bile pozitif!). 3) Eleme kuralıyla t = −c/b değerini koy.',
        trap: 's(t)·δ(t−T) = s(T)·δ(t−T) çarpımında δ(t−T) kalır; s(t) * δ(t−T) = s(t−T) faltungunda δ yok olur!',
        casio: 'Üstel/trig değerleri hesaplayıp kesirli tam ifadeyi kontrol et.',
        sec: 'sec-et3-v02v03-dirac',
      },
      {
        id: 6, cat: 'v02', badge: 'V03 F.9–15 • Türev &amp; İntegral',
        title: '6. Basamak Yanıtından Dürtü Yanıtı (h_ε ↔ h) &amp; δ\'(t)',
        cue: 'h_ε(t) verilip h(t) sorulursa veya d/dt [f(t)ε(t)] varsa',
        recipe: '1) h(t) = d/dt h_ε(t). 2) Çarpım türevi: f\'(t)ε(t) + f(t)δ(t). 3) İkinci terime Siebeigenschaft uygula: f(0)δ(t). f(0)=0 ise Dirac terimi iptal olur!',
        trap: 'f(0) ≠ 0 olan sistemlerde f(0)·δ(t) darbesi h(t) içinde hayatta kalır; asla çarpım türevini atlama!',
        casio: 'h_ε(0+) sıçraması varsa h(t) içinde δ(t) olduğunu hemen tahmin et.',
        sec: 'sec-et3-v02v03-dirac',
      },
      {
        id: 7, cat: 'v02', badge: 'V03 F.16–18 • Sistem Özelliği',
        title: '7. Kausalität (Nedensellik) &amp; BIBO-Stabilität Testi',
        cue: '"Ist das System kausal / BIBO-stabil?" sorusu gelirse',
        recipe: '1) Kausal: t &lt; 0 için h(t) = 0 mı? 2) BIBO: ∫<sub>-∞</sub><sup>∞</sup> |h(τ)| dτ &lt; ∞ sonlu mu? 3) Laplace p-düzleminde: σ = 0 sanal ekseni KB içinde mi?',
        trap: 'Differentiator (h(t)=δ\'(t)) kausaldır ama BIBO-İNSTABİLDİR!',
        casio: 'Üstel integrallerde ∞ sınırının yakınsaması için üstel katsayı işaretini kontrol et.',
        sec: 'sec-et3-v02v03-dirac',
      },
      {
        id: 8, cat: 'v03', badge: 'V03 F.19–28 • V04 F.1–10',
        title: '8. Laplace Dönüşümü (L₁ / L₂) &amp; KB (ROC) Hesabı',
        cue: 'S(p) = L{s(t)} ve Konvergenzbereich (KB) sorulursa',
        recipe: '1) Sağ taraflı e^(-bt)ε(t) → +1/(p+b), Re{p} &gt; −Re{b}. 2) Sol taraflı e^(-bt)ε(−t) → −1/(p+b), Re{p} &lt; −Re{b}. 3) Toplam KB = alt KB KESİŞİMİ!',
        trap: 'Antikausal terimin başındaki EKSİ işaretini (−1/(p+b)) ve cos(ωt) Euler açılımını unutma!',
        casio: 'Re{b} karmaşık ise sadece reel kısmı KB sınırını belirler.',
        sec: 'sec-et3-v03v04-laplace',
      },
      {
        id: 9, cat: 'v03', badge: 'V04 F.11–18 • Pol-Nullstellen',
        title: '9. Produktform, H₀, Pol-Sıfır &amp; ∞ Kutupları',
        cue: 'H(p) rasyonel fonksiyonunun Polstellen, Nullstellen, H₀, ∞ analizi',
        recipe: '1) Pay = 0 → Nullstellen, Payda = 0 → Polstellen. 2) Baş katsayı oranı H₀ = β_m / α_n. 3) Pay − Payda derece farkı ∞\'daki kutup/sıfır sayısını verir.',
        trap: 'H₀ değerini unutma! Örn. 1/(1+pRC) için H₀ = 1/(RC) öne çekilir!',
        casio: 'MODE 5 → 3 (EQN) ile 2. derece kökleri anında bul (Senaryo 2).',
        sec: 'sec-et3-v03v04-laplace',
      },
      {
        id: 10, cat: 'v03', badge: 'V04 F.19–22 • Eindeutigkeit',
        title: '10. Eindeutigkeit: Aynı S(p) İçin 4 KB Durumu (R/R, L/L, L/R, R/L)',
        cue: 'S(p) verilip "Mögliche Zeitsignale / Konvergenzbereiche" sorulursa',
        recipe: '1) PBZ yap. 2) Kutup gerçek kısımlarına göre yarı düzlem/şerit kombinasyonlarını kur. 3) Boş kesişim (R/L: ∅) için "Signal existiert nicht" yaz!',
        trap: 'Antikausal (L) seçilen her kutup teriminin dönüşümde ekstra bir (−) işareti aldığını unutma!',
        casio: 'CALC ile PBZ kalıntılarını doğrula; Lab 4 ile 4 durumu görsel kontrol et.',
        sec: 'sec-et3-v04-eindeutig',
      },
      {
        id: 11, cat: 'v04', badge: 'V04 F.23–24, 32–44 • DGL &amp; PBZ',
        title: '11. DGL\'den H(p) → PBZ (Zuhaltemethode) → h(t)',
        cue: 'DGL veya devre şemasından H(p) ve h(t) istenirse',
        recipe: '1) d^n/dt^n ↔ p^n ile H(p) yaz. 2) Q=P ise A₀ = lim<sub>p→∞</sub> H(p) = H₀ ayır! 3) Zuhaltemethode A_i = [H(p)(p−p_P,i)]<sub>p=p_P,i</sub>.',
        trap: 'Q=P durumunda A₀·δ(t) terimini ayırmadan PBZ yaparsan çözüm yanlış çıkar!',
        casio: 'CALC tuşu + X ile kalıntıları saniyede doğrula (Senaryo 3).',
        sec: 'sec-et3-v04-rlc',
      },
      {
        id: 12, cat: 'v04', badge: 'V04 F.25–44 • RLC Devresi',
        title: '12. Seri RLC: ω₀, ξ, Polkreis &amp; Fall I / II / III',
        cue: 'R-L-C seri devresi, Kriech/Grenz/Schwingfall, u₂(t), i(t), h(t)',
        recipe: '1) a = R/(2L), ω₀ = 1/√(LC), ξ = a/ω₀. 2) ξ&gt;1: Fall I (sinh); ξ=1: Fall II (t·e^(-at)); ξ&lt;1: Fall III (sin/cos). 3) i(t) = C·du₂/dt = C·B·h(t)!',
        trap: 'i(t) = C·B·h(t) ilişkisini sağlama olarak kullan; R=0 osilatörü BIBO-instabildir!',
        casio: 'MODE 5 → 3 ile Lp²+Rp+1/C=0 köklerini bul; Lab 5 ile görselleştir.',
        sec: 'sec-et3-v04-rlc',
      },
      {
        id: 13, cat: 'v05', badge: 'V05 F.26–33 • İleri PBZ',
        title: '13. Tekrarlı Kutup k-ten Grades &amp; Formelsammlung PBZ',
        cue: 'Paydada (p−p_P)^k (ör. (p+α)²) veya eşlenik kompleks (p+α)²+ω₀² varsa',
        recipe: '1) (p−p_P)^k için ∑ⱼ₌₁^k A<sub>i,j</sub>/(p−p_P)^j aç. 2) A<sub>i,j</sub> = 1/(k−j)! lim d<sup>k−j</sup>/dp<sup>k−j</sup>[H(p)(p−p_P)^k]. 3) Formelsammlung: 1/(p+α)^n ↔ tⁿ⁻¹/(n−1)! e<sup>-αt</sup>ε(t)!',
        trap: 'Tekrarlı kutupta basit Zuhaltemethode SADECE en yüksek kuvvet A<sub>i,k</sub> için çalışır; A<sub>i,1</sub> için türev veya katsayı karşılaştırma şarttır!',
        casio: 'Eşlenik çiftlerde (p+α)²+ω₀² tablosunu kullan: payda p+α → cos, payda ω₀ → sin!',
        sec: 'sec-et3-v05-laplace-stab',
      },
      {
        id: 14, cat: 'v05', badge: 'V05 F.31, 34–39 • Koeffizienten &amp; Stabilite',
        title: '14. Koeffizientenvergleich PBZ &amp; p-Düzlemi Stabilite (ξ ≤ 0)',
        cue: 'PBZ\'yi dağıtarak p², p¹, p⁰ katsayılarını eşleme veya ξ≤0 stabilite analizi sorulursa',
        recipe: '1) A₀ + A₁/(p−p₁) + A₂/(p−p₂) paydasını eşitle, pay polinomu katsayılarını eşitlik olarak yaz. 2) Stabilite: kausal ise tüm σ_P &lt; 0; R=0 veya ξ≤0 ise BIBO-instabil!',
        trap: 'Kausal sistemde σ_P = 0 (j2πf ekseni) üzerindeki tekil/çift kutuplar bile SİSTEMİ İNSTABİL yapar!',
        casio: 'Katsayı karşılaştırmadan çıkan 2×2 veya 3×3 sistemi MODE 5 → 1/2 ile çöz! (Senaryo 4)',
        sec: 'sec-et3-v05-laplace-stab',
      },
      {
        id: 15, cat: 'v06', badge: 'V05 F.40–45 • V06 F.9–21',
        title: '15. Geri Besleme, Direkt/Kaskaden/Parallel Form &amp; Q&gt;P Tuzağı',
        cue: 'Blok diyagram H₁(p), H₂(p) geri besleme veya Direkt/Kaskat/Paralel dönüşümü sorulursa',
        recipe: '1) Negatif geri besleme: H(p) = H₁/(1 + H₁H₂). 2) H(p) → çarpım (Kaskat), PBZ (Paralel), DGL+1/p zinciri (Direkt). 3) Direkt formda türevlerin elenmesi için Q ≤ P şartını kontrol et!',
        trap: 'Q &gt; P (pay derecesi &gt; payda derecesi) ise saf türev alıcı olmadan sistem gerçeklenemez!',
        casio: 'Kurzzeit-Integrator H(p) = (1/p)(1−e<sup>-pT₀</sup>) için p=0\'da 0/0 iptalini unutma (stabil!).',
        sec: 'sec-et3-v06-synth-opamp',
      },
      {
        id: 16, cat: 'v06', badge: 'V06 F.22–29 • OpAmp',
        title: '16. OpAmp Devresi → H(p) &amp; Impulsantwort h(t)',
        cue: 'Üçgen OpAmp şeması (Z_R=R, Z_C=1/(pC), U₂=v·U₁, v→∞) verilip H(p) sorulursa',
        recipe: '1) İdeal OpAmp: I₁⁻ = I₁⁺ = 0 ve v→∞ ⇒ U₁⁺ ≈ U₁⁻ ("virtueller Kurzschluss"). 2) Empedans oranı yaz: −Z_fb / Z_in (invertierend) veya 1 + Z_fb/Z_1 (nicht-invertierend). 3) h(t)\'ye dön!',
        trap: 'OpAmp-Integrator (−1/(pRC)) ve Differentiator (−pRC) çıkışında EKSİ (−) işareti olduğunu asla unutma!',
        casio: 'Aktif 2. derece filtre düğüm denklemleri için MODE 5 → 1; Lab 6 Sekme A ile şemayı gör.',
        sec: 'sec-et3-v06-synth-opamp',
      },
      {
        id: 17, cat: 'v06', badge: 'V06 F.30–32 • Butterworth',
        title: '17. Butterworth Filtre Tasarımı (P = 1, 2, 3 &amp; R = √(2L/C))',
        cue: '"Butterworth-Tiefpass" mertebe P, ω_g kesim frekansı veya R,L,C değerleri sorulursa',
        recipe: '1) LHP yarım çember yarıçapı ω_g; kutuplar 180°/P aralıklı! 2) P=1: ω_g=1/(RC). P=2: ω_g=1/√(LC), R=√(2L/C) (ξ=1/√2). P=3: p³+2ω_gp²+2ω_g²p+ω_g³. 3) Tüm sıfırlar ∞\'dadır!',
        trap: 'P=2 için kutuplar sanal eksenle değil negatif reel eksenle ±45° yapar (toplam 90° aralıklı); R=2√(L/C) değil √(2L/C)\'dir!',
        casio: 'P=2 veya P=3 payda köklerini MODE 5 → 3/4 ile doğrula; Lab 6 Sekme B ile çiz!',
        sec: 'sec-et3-v06-synth-opamp',
      },
      {
        id: 18, cat: 'v07', badge: 'V06 F.34–55 • V07 F.2–26',
        title: '18. Fourier-Reihen S_p(k), Parseval Gücü &amp; Gibbs-Phänomen',
        cue: 'Periyodik sinyal s_p(t), S_p(k), b_k = −2Im{S_p}, Parseval L_s veya Gibbs aşımı sorulursa',
        recipe: '1) Sinüzoidse Euler ile katsayı karşılaştır; kare/parçalı ise S_p(k) = (1/T)∫ s_p(t)e<sup>-j2πkFt</sup>dt (k=0\'ı ayrı çöz!). 2) Parseval: L_s = ∑|S_p(k)|². 3) LTI çıkış: G_p(k) = S_p(k)·H(kF).',
        trap: 'sin(2πkFt) katsayısı b_k = −2·Im{S_p(k)} eksi işaretlidir! Ve Gibbs aşımı (~%8.95) N→∞ ile YOK OLMAZ!',
        casio: 'MODE 1 (R) modunda ∫dx ile S_p(k) ve L_s integralini saniyede doğrula (Senaryo 5); Lab 7 ile gör!',
        sec: 'sec-et3-v06v07-fourier-series',
      },
      {
        id: 19, cat: 'v07', badge: 'V07 F.27–51 • V08 F.2–26',
        title: '19. Fourier-Transformation (rect ↔ si, Dualität, Ähnlichkeit, Öteleme)',
        cue: 'S(f) = F{s(t)}, si-fonksiyonu, bant genişliği, simetri veya enerji dönüşümü sorulursa',
        recipe: '1) rect(t/T) ∘─● |T|·si(πTf) (ilk sıfır ±1/T). 2) Zaman ötelemesi s(t−t₀) → ·e<sup>-j2πft₀</sup>. 3) Dualite: s(t)∘─●S(f) ⇒ S(t)∘─●s(−f). 4) s(t) reel+çift ise S(f) reel+çifttir!',
        trap: 'Ähnlichkeit s(bt) → (1/|b|)·S(f/b) mutlak değerli |b| ister! İdeal alçak geçiren h(t)=si(πt) kausal DEĞİLDİR!',
        casio: 'Lab 8 ile T ve t₀ oynayarak |S(f)| ve faz sıçramalarını canlı test et!',
        sec: 'sec-et3-v07v08-fourier-trans',
      },
      {
        id: 20, cat: 'v07', badge: 'V08 F.27–39 • Singuläre Signale',
        title: '20. Tekil Sinyaller: cos/sin δ-Spektrumu, Scha Ш(t) &amp; Basamak ε(t)',
        cue: 'cos(2πFt), sin(2πFt), sabit c, Dirac tarağı Ш(t) veya ε(t)\'nin Fourier dönüşümü sorulursa',
        recipe: '1) e<sup>±j2πFt</sup> ∘─● δ(f∓F). 2) cos → ½[δ(f+F)+δ(f−F)], sin → (j/2)[δ(f+F)−δ(f−F)]. 3) ∑δ(t−nT) ∘─● (1/T)∑δ(f−k/T). 4) ε(t) ∘─● 1/(j2πf) + ½δ(f)!',
        trap: 'sin(2πFt)\'de f=−F\'de +j/2, f=+F\'de −j/2 vardır! Ve ε(t) dönüşümünde türevden kaybolan c·δ(f) DC terimini sakın unutma!',
        casio: 'Periyodik sinyal spektrumu için daima S_p(f) = ∑ S_p(k)δ(f−kF) bağlantısını kullan.',
        sec: 'sec-et3-v07v08-fourier-trans',
      },
      {
        id: 21, cat: 'v09', badge: 'V09 F.16–22 • Sprung, İntegrasyon & sgn',
        title: '21. Basamak S_ε(f), Fourier İntegrasyon Teoremi & Signum',
        cue: 'ε(t), sgn(t), geschalteter Cosinus ε(t)cos(2πFt) veya ∫<sub>-∞</sub>^t s(τ)dτ FT\'si sorulursa',
        recipe: '1) ε(t) ∘─● ½δ(f) − j/(2πf) ve sgn(t) = 2ε(t)−1 ∘─● −j/(πf). 2) İntegrasyon (3.102): ∫s(τ)dτ ∘─● S(f)/(j2πf) + ½S(0)δ(f). 3) Çarpım ε(t)·cos için FT faltung s₁*s₂ uygula!',
        trap: 'İntegrasyon Teoreminde S(f) içinde f=0 noktasında Dirac darbesi VARSA bu teorem KULLANILAMAZ (δ(f)·δ(f) tanımsızdır)!',
        casio: 'f ≠ 0 noktalarındaki kompleks S(f) değerlerini CMPLX modunda anında doğrula.',
        sec: 'sec-et3-v09-hilbert-stft',
      },
      {
        id: 22, cat: 'v09', badge: 'V09 F.23–37 • Hilbert & Analitik Sinyal',
        title: '22. Hilbert Dönüşümü, Analitik Sinyal s₊(t) & Allpass',
        cue: '"Kausale Funktion", Re{S}↔Im{S}, s₊(t), Hilbert-Allpass veya Tab. 3.4 (4 temel sinyal ayrışımı: Çift/Tek, Reel/Sanal, Analitik, Nedensel/Antinedensel) ayrışımı sorulursa',
        recipe: '1) Kausal h(t) için Im{S} = −Re{S} * 1/(πf) ve Re{S} = Im{S} * 1/(πf). 2) Analitik: S₊(f) = S(f)ε(f) ●─∘ s₊(t) = ½s(t) + (j/2)s(t)*(1/(πt)). 3) Allpass h(t)=1/(πt): |H|=1, φ=−(π/2)sgn(f) ⇒ cos(2πFt) → sin(2πFt)!',
        trap: 'Çift Hilbert uygulaması (1/(πf)) * (1/(πf)) = −δ(f) Eksi verir! Reel s(t) için s(t) = 2·Re{s₊(t)} ve s₋(t) = s₊*(t)\'dir!',
        casio: 'Lab 9 Sekme B ile rect(t) için ±½ kenarındaki logaritmik sıçramayı ve tek yanlı S₊(f)\'yi gör.',
        sec: 'sec-et3-v09-hilbert-stft',
      },
      {
        id: 23, cat: 'v09', badge: 'V09 F.38–45 • STFT & Gabor',
        title: '23. STFT Pencereleme (Rect, Hann, Gauß-Gabor) & Geri Çatma',
        cue: 'Kurzzeit-FT s_T(τ,t)=s(τ)w(τ−t), Raised Cosine (Hann), Gabor veya ∑w(τ−nT)=c sorulursa',
        recipe: '1) S_T(f,t) = S(f) * [W(f)e^(-j2πft)]. 2) T₀ büyürse frekans çözünürlüğü artar, zaman çözünürlüğü düşer. 3) ∑ w(τ−nT) = c sağlanırsa sinyal geri çatılır!',
        trap: 'Gauß penceresi (Gabor) sıfır/yan lob üretmez ama ∑ w(τ−nT) = c şartını SAĞLAMADIĞI için ayrık STFT\'den geri çatılamaz!',
        casio: 'Lab 9 Sekme A ile Rect/Hann/Gauß spektrum yan loblarını ve T₀ etkisini test et.',
        sec: 'sec-et3-v09-hilbert-stft',
      },
      {
        id: 24, cat: 'v09', badge: 'V10 F.15–54 • PN-Bode & Abtasttheorem',
        title: '24. PN-Bode (Allpass), Örnekleme R ≥ 2f_g & Aliasing |kR−F₁|',
        cue: 'PN vektör açısı θ₁−θ₂, Bode dB, Abtastrate R=1/T, Nyquist veya Aliasing F̃₁ sorulursa',
        recipe: '1) H(p)=(p−a)/(p+a) ⇒ |H|=1, φ(f>0)=π−2arctan(2πf/a). 2) Aliasing olmaması için R ≥ 2f_g (T ≤ 1/(2f_g)). 3) F₁ > R/2 ise |kR − F₁| ≤ R/2 sağlayan sahte F̃₁\'i bul!',
        trap: 'İdeal örnekleme tek başına ZEİTVARİANT\'tır (LTI için TP–Abtastung–TP gerekir)! Ve tam F₁ = R/2 noktasında cos(πRt+φ) genliği cos(φ) ile bozulur!',
        casio: '20·log|H| ve Pol(−a, ω) açıları için Senaryo 8; Aliasing görseli için Lab 10!',
        sec: 'sec-et3-v10-pn-sampling',
      },
      {
        id: 25, cat: 'v11', badge: 'V11 F.31–36 • Zaman Ayrık & Periyodiklik',
        title: '25. Kronecker δ(n), ε(n) & Ayrık Periyodiklik (F/R ∈ ℚ)',
        cue: 'δ(n), ε(n), aⁿε(n) veya "Ist s(n) = cos(...) periodisch / Periode N?" sorulursa',
        recipe: '1) Kronecker δ(n) bir dağılım değildir (n=0\'da 1); δ(n)=ε(n)−ε(n−1). 2) Argümanı 2π(F/R)n formuna getir. 3) F/R = p/q ∈ ℚ en sade kesirse periyot N = q\'dur; irrasyonelse PERİYODİK DEĞİLDİR!',
        trap: 'cos(n) veya sin(√2 n) ifadelerinde F/R irrasyonel olduğu için (1/(2π) ∉ ℚ) ayrık dizi ASLA periyodik değildir!',
        casio: 'Sadeleşmeyen p/q paydasını bulmak için Casio kesir sadeleştirmesiyle N=q kontrolü yap.',
        sec: 'sec-et3-v11-lsi-firiir',
      },
      {
        id: 26, cat: 'v11', badge: 'V11 F.37–45 • V12 F.17–19 • LSI, FIR/IIR',
        title: '26. Fark Denklemi (FIR vs IIR), h(n)=bⁿε(n) & Ayrık Faltung',
        cue: 'g(n) = ∑a_q s(n−q) + ∑b_p g(n−p), FIR/IIR bellek sayısı veya M uzunluklu rect * bⁿε(n) varsa',
        recipe: '1) P=0 ise FIR (non-rekursiv), P≥1 ise IIR (rekursiv); bellek Q+P. 2) g(n)=s(n)+bg(n−1) ⇒ h(n)=bⁿε(n) (|b|&lt;1 stabil!). 3) M\'li rect faltungu: 0≤n&lt;M için (1−bⁿ⁺¹)/(1−b); n≥M için (b<sup>n−M+1</sup>−bⁿ⁺¹)/(1−b)!',
        trap: 'Ayrık fark denklemi katsayıları (a_q, b_p) sürekli DGL katsayılarına EŞİT DEĞİLDİR! Ve bⁿ ile sürekli e<sup>-bt</sup> içindeki b\'ler aynı sayı değildir!',
        casio: 'Lab 11 Sekme A\'da M=4 rect faltung çubuklarını canlı kontrol et!',
        sec: 'sec-et3-v11-lsi-firiir',
      },
      {
        id: 27, cat: 'v11', badge: 'V12 F.20–29 • DTFT (TP ↔ HP)',
        title: '27. DTFT (T=1), IIR 1. Derece |H_a(f)| & TP ↔ HP Kayması',
        cue: 'S_a(f) = ∑s(n)e^(−j2πfn), H_a(f)=1/(1−be^(−j2πf)), 0&lt;b&lt;1 vs −1&lt;b&lt;0 sorulursa',
        recipe: '1) DTFT periyodu 1\'dir ([−1/2, 1/2]). 2) |H_a(f)| = 1/√(1−2b cos(2πf)+b²): tepe 1/(1−|b|), dip 1/(1+|b|). 3) Faz ekstremleri cos(2πf)=b noktasında ±arctan(|b|/√(1−b²))!',
        trap: '0 &lt; b &lt; 1 Tiefpass iken, −1 &lt; b &lt; 0 yapınca h(n) (−1)ⁿ ile çarpılır ve H_a(f) tam f = 1/2 kayarak HOCHPASS olur!',
        casio: 'MODE 2 (CMPLX, R) ile 1/(1−b∠(-2πf)) hesabı için Senaryo 9\'u izle!',
        sec: 'sec-et3-v12-dtft-dft-fft',
      },
      {
        id: 28, cat: 'v11', badge: 'V12 F.31–43 • DFT, Zero-Padding & FFT',
        title: '28. DFT (Periyodik Rect), Zero-Padding & Radix-2 FFT Hızı',
        cue: 'S_d(k)=∑s_d(n)W_M<sup>nk</sup>, 2N₁+1 dikdörtgeni, M=10,20,40 veya FFT çarpma sayısı M lb M sorulursa',
        recipe: '1) Zaman & frekans ikisi de ayrık+periyodik (M örnek). 2) Periyodik rect: S_d(k)=sin(2πk(N₁+½)/M)/sin(kπ/M), S_d(0)=2N₁+1. 3) Radix-2 FFT (M=2^L): S_d = S<sub>d,1</sub> + W_M^k S<sub>d,2</sub> ⇒ O(M·lb M)!',
        trap: 'L uzunluklu sinyalde M < L seçilirse periyodik örtüşme (Zeit-Aliasing) olur! Zero-padding (M↑) spektrum zarfını DEĞİŞTİRMEZ, sadece frekans örneklerini sıklaştırır!',
        casio: 'W_M<sup>nk</sup> = 1∠(−2πnk/M) kontrolü (Senaryo 9) & Lab 11 Sekme B!',
        sec: 'sec-et3-v12-dtft-dft-fft',
      },
    ];

    mount.innerHTML = `
      <div class="detector-filter">
        <input type="search" id="detSearch" class="sidebar-search" style="margin:0;max-width:300px" placeholder="Örn: δ(bt), PBZ, Hilbert, Aliasing, IIR, DFT, FFT..." />
        <button type="button" class="scenario-btn active" data-dcat="all">Tümü (28)</button>
        <button type="button" class="scenario-btn" data-dcat="v01">V01 Sinyaller &amp; LTI</button>
        <button type="button" class="scenario-btn" data-dcat="v02">V02–V03 Faltung &amp; Dirac</button>
        <button type="button" class="scenario-btn" data-dcat="v03">V03–V04 Laplace &amp; KB</button>
        <button type="button" class="scenario-btn" data-dcat="v04">V04 RLC &amp; PBZ</button>
        <button type="button" class="scenario-btn" data-dcat="v05">V05 İleri PBZ &amp; Stab.</button>
        <button type="button" class="scenario-btn" data-dcat="v06">V06 Sentez, OpAmp &amp; BW</button>
        <button type="button" class="scenario-btn" data-dcat="v07">V06–V08 Fourier</button>
        <button type="button" class="scenario-btn" data-dcat="v09">V09–V10 Hilbert, PN &amp; Örn.</button>
        <button type="button" class="scenario-btn" data-dcat="v11">V11–V12 LSI, DTFT &amp; DFT/FFT</button>
      </div>
      <div class="detector-grid" id="detGrid"></div>
    `;

    const search = document.getElementById('detSearch');
    const grid = document.getElementById('detGrid');
    let activeCat = 'all';

    function render() {
      const q = normTr((search.value || '').trim());
      const filtered = ITEMS.filter((it) => {
        if (activeCat !== 'all' && it.cat !== activeCat) return false;
        if (!q) return true;
        return normTr(it.title + ' ' + it.cue + ' ' + it.recipe + ' ' + it.trap + ' ' + it.badge).includes(q);
      });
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
            <div class="casio-tip" style="margin:6px 0 0;padding:8px 11px;font-size:12.5px"><strong>Casio / İpucu:</strong> ${it.casio}</div>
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

  /* ---------- 16. GLOSSARY (165+ TERMS) & 3D FLASHCARDS ---------- */
  function initGlossaryAndFlashcards() {
    const fcMount = document.getElementById('flashcard-mount');
    const glMount = document.getElementById('glossary-mount');
    if (!fcMount && !glMount) return;

    const CATS = {
      sig: 'Sinyaller',
      lti: 'LTI & Faltung',
      dirac: 'Dirac & Operatörler',
      laplace: 'Laplace & KB',
      rlc: 'RLC & PBZ',
      synth: 'Sentez & OpAmp',
      fourier: 'Fourier Analizi',
      hilbert_samp: 'Hilbert, STFT & Örn.',
      discrete_dft: 'Zaman Ayrık, DTFT & DFT',
    };

    const TERMS = [
      // Sinyaller (14)
      { cat: 'sig', de: 'Signal s(t)', tr: 'Sinyal (İşaret)', note: 'Zamana veya konuma bağlı fiziksel büyüklük; sistem teorisinde genelde boyutsuzdur (V01 F.13).' },
      { cat: 'sig', de: 'Eingangssignal s(t) / u₁(t)', tr: 'Giriş Sinyali', note: 'Sisteme uygulanan girdi. RWTH IENT notasyonunda s(t) (veya devre gerilimi u₁(t)) kullanılır.' },
      { cat: 'sig', de: 'Ausgangssignal g(t) / u₂(t)', tr: 'Çıkış Sinyali', note: 'Sistemin ürettiği tepki sinyali.' },
      { cat: 'sig', de: 'System / Teilsystem', tr: 'Sistem / Alt Sistem', note: 'Giriş ve çıkış sinyalleri arasında g(t) = Tr{s(t)} dönüşümünü yapan soyut yapı (V01 F.14–15).' },
      { cat: 'sig', de: 'Elementarsignale', tr: 'Temel Sinyaller', note: 'sin(2πt), ε(t), rect(t), Gauß e^(-πt²), Λ(t) ve e^(j2πFt) yapı taşları (V01 F.16–22).' },
      { cat: 'sig', de: 'Sprungfunktion ε(t)', tr: 'Birim Basamak Fonksiyonu', note: 't &lt; 0 için 0, t ≥ 0 için 1. RWTH\'da u(t) DEĞİL ε(t) kullanılır!' },
      { cat: 'sig', de: 'Rechteckimpuls rect(t)', tr: 'Dikdörtgen Darbe', note: '|t| ≤ 1/2 için 1, |t| &gt; 1/2 için 0 (genişlik = 1, alan = 1).' },
      { cat: 'sig', de: 'Dreieck-Impuls Λ(t)', tr: 'Üçgen Darbe', note: '|t| ≤ 1 için 1 − |t|, |t| &gt; 1 için 0 (taban genişliği = 2, tepe = 1).' },
      { cat: 'sig', de: 'Gauß-Impuls e^(-πt²)', tr: 'Gauss Darbesi', note: 'Çan eğrisi; toplam alanı ∫ e^(-πt²) dt = 1 olan pürüzsüz temel sinyal (V01 F.18).' },
      { cat: 'sig', de: 'Dehnung (Zeitdehnung)', tr: 'Zaman Ölçekleme (Uzatma/Sıkıştırma)', note: 's(a·t): |a| &gt; 1 ise sıkışır, 0 &lt; |a| &lt; 1 ise genişler.' },
      { cat: 'sig', de: 'Verschiebung (Zeitverschiebung)', tr: 'Zaman Ötelemesi (Kaydırma)', note: 's(t − t₀): t₀ &gt; 0 sağa (gecikme), t₀ &lt; 0 sola kaydırır.' },
      { cat: 'sig', de: 'Zeitspiegelung s(−t)', tr: 'Zaman Yansıtması (Simetri)', note: 't = 0 eksenine göre ayna görüntüsü (negatif ölçekleme a = −1).' },
      { cat: 'sig', de: 'Eulersche Formeln', tr: 'Euler Formülleri', note: 'e^(jα) = cos α + j sin α; cos = (e^(jα)+e^(-jα))/2; sin = (e^(jα)−e^(-jα))/(2j).' },
      { cat: 'sig', de: 'Spannungszeiger / Effektivwertzeiger', tr: 'Gerilim Fazörü / Etkin Değer Fazörü', note: 'u = B·e^(jφ) tepe fazörü; U = u/√2 etkin (RMS) fazör (V01 F.25).' },

      // LTI & Faltung (15)
      { cat: 'lti', de: 'Frequenzgang H(F)', tr: 'Frekans Yanıtı / Transfer Fonksiyonu', note: 'H(F) = |H(F)|·e^(jφ(F)). Sinüzoidal/üstel girişin genlik ve faz değişimi (V01 F.23).' },
      { cat: 'lti', de: 'Betragsfunktion |H(F)|', tr: 'Genlik Fonksiyonu', note: '|H(F)| = √(Re² + Im²) = √(H·H*). Çift fonksiyondur.' },
      { cat: 'lti', de: 'Phasenfunktion φ(F)', tr: 'Faz Fonksiyonu', note: 'φ(F) = arctan(Im/Re) ± k(F)π, burada k(F) = 1 − ε(Re{H(F)}). 4 bölge kuralına dikkat!' },
      { cat: 'lti', de: 'Stationäre Anregung', tr: 'Kararlı Hal (Sürekli) Uyartım', note: 't = −∞\'dan beri süren sinüzoidal uyartım (geçici rejim sönmüş).' },
      { cat: 'lti', de: 'Instationäre Vorgänge / Schaltvorgang', tr: 'Geçici Rejim / Anahtarlama Olayı', note: 't = 0 anında anahtar kapatılması gibi başlangıç koşullu DGL çözümü (V01 F.31–33).' },
      { cat: 'lti', de: 'Tiefpass (RC-Tiefpass)', tr: 'Alçak Geçiren Filtre (RC)', note: 'H(F) = 1/(1 + j2πFRC); yüksek frekansları zayıflatır.' },
      { cat: 'lti', de: 'Zeitkonstante τ = RC', tr: 'Zaman Sabiti Tau', note: 'RC devresinin karakteristik şarj süresi; 1τ\'da %63.2, 5τ\'da %99.3 dolar.' },
      { cat: 'lti', de: 'Linearität (Superposition)', tr: 'Doğrusallık (Süperpozisyon)', note: 'Tr{∑ a_i s_i(t)} = ∑ a_i Tr{s_i(t)}. 0 giriş → 0 çıkış şarttır!' },
      { cat: 'lti', de: 'Zeitinvarianz', tr: 'Zamanla Değişmezlik', note: 'Tr{s(t − t₀)} = g(t − t₀). Sistem parametreleri zamanla değişmez.' },
      { cat: 'lti', de: 'LTI-System (Linear Time-Invariant)', tr: 'Doğrusal Zamanla Değişmeyen Sistem', note: 'Hem lineer hem zeitinvariant sistem; h(t) ile tam tanımlanır.' },
      { cat: 'lti', de: 'Faltung / Faltungsintegral (s * h)', tr: 'Konvolüsyon / Evrişim İntegrali', note: 'g(t) = ∫<sub>-∞</sub><sup>∞</sup> s(τ)·h(t − τ) dτ. LTI sistemlerin temel zaman alanı formülü.' },
      { cat: 'lti', de: 'Faltungsalgebra', tr: 'Konvolüsyon Cebiri', note: 'Komütatif (s*h=h*s), Asosyatif (f*s)*h=f*(s*h), Distribütif f*(s+h)=f*s+f*h.' },
      { cat: 'lti', de: 'Reihenschaltung (Kettenschaltung)', tr: 'Seri (Kaskat) Bağlantı', note: 'İki LTI sistem arka arkaya: h_ges = h₁ * h₂ ⇔ H_ges(p) = H₁(p)·H₂(p).' },
      { cat: 'lti', de: 'Parallelschaltung', tr: 'Paralel Bağlantı', note: 'Çıkışlar toplanır: h_ges = h₁ + h₂ (Distribütif yasa).' },
      { cat: 'lti', de: 'Verzerrungsfreies System', tr: 'Bozulmasız Sistem', note: 'h(t) = δ(t) iken s(t) * δ(t) = s(t); δ(t) faltungun birim elemanıdır.' },

      // Dirac & Operatörler (14)
      { cat: 'dirac', de: 'Dirac-Impuls δ(t)', tr: 'Dirac Dürtü (İmpuls) Fonksiyonu', note: 'T₀ → 0 limitinde rect(t/T₀)/T₀; alanı 1\'dir, sadece Faltung integrali içinde tanımlıdır (V02 F.21).' },
      { cat: 'dirac', de: 'Impulsantwort h(t)', tr: 'Dürtü (İmpuls) Yanıtı', note: 'Sistemin s(t) = δ(t) girişine verdiği çıkış yanıtı: h(t) = Tr{δ(t)}.' },
      { cat: 'dirac', de: 'Sprungantwort h_ε(t)', tr: 'Basamak Yanıtı', note: 'Sistemin s(t) = ε(t) girişine verdiği çıkış: h_ε(t) = ∫<sub>-∞</sub>^t h(τ)dτ.' },
      { cat: 'dirac', de: 'Gewichteter Dirac-Impuls a·δ(t)', tr: 'Ağırlıklı Dirac Darbesi', note: 'Alanı a olan Dirac darbesi: [a·δ(t)] * s(t) = a·s(t).' },
      { cat: 'dirac', de: 'Gedehnter Dirac-Impuls δ(bt)', tr: 'Ölçeklenmiş Dirac Darbesi', note: 'δ(bt) = (1/|b|)·δ(t) (b ≠ 0). Ölçekleme alanı 1/|b| ile değiştirir!' },
      { cat: 'dirac', de: 'Verschobener Dirac-Impuls δ(t−t₀)', tr: 'Ötelenmiş Dirac Darbesi', note: 'δ(t−t₀) * s(t) = s(t−t₀) — sadece sinyali geciktirir.' },
      { cat: 'dirac', de: 'Ideales Laufzeitglied / Totzeitglied', tr: 'İdeal Gecikme / Ölü Zaman Elemanı', note: 'h(t) = δ(t − t₀) olan kayıpsız geciktirme sistemi (V02 F.24).' },
      { cat: 'dirac', de: 'Siebeigenschaft', tr: 'Eleme (Süzme) Özelliği', note: 's(t)·δ(t−T) = s(T)·δ(t−T) ve ∫ s(τ)δ(τ−T)dτ = s(T). Diğer tüm anlar sıfırlanır!' },
      { cat: 'dirac', de: 'Verallgemeinerte Differentiation', tr: 'Genelleştirilmiş Türev', note: 'Süreksiz fonksiyonların türevinde sıçrama büyüklüğü · δ(t) doğar: d/dt [a·ε(t)] = a·δ(t).' },
      { cat: 'dirac', de: 'Integrator', tr: 'İntegral Alıcı Sistem', note: 'h(t) = ε(t) ⇒ g(t) = ∫<sub>-∞</sub>^t s(τ)dτ. Kausal ama BIBO-instabildir!' },
      { cat: 'dirac', de: 'Differentiator', tr: 'Türev Alıcı Sistem', note: 'h(t) = δ\'(t) ⇒ g(t) = s\'(t). Kausal ama BIBO-instabildir!' },
      { cat: 'dirac', de: 'Doppelimpuls δ\'(t)', tr: 'Çift Dürtü (Dirac Türevi)', note: 'lim<sub>T₀→0</sub> (1/T₀)[δ(t+T₀/2) − δ(t−T₀/2)]; s(t) * δ\'(t) = s\'(t) (V03 F.14–15).' },
      { cat: 'dirac', de: 'Kausalität', tr: 'Nedensellik', note: 'Tüm t &lt; 0 için h(t) = 0 olması koşulu: sistem gelecekteki girişe önceden tepki vermez.' },
      { cat: 'dirac', de: 'BIBO-Stabilität', tr: 'Sınırlı Giriş–Sınırlı Çıkış Kararlılığı', note: 'Bounded Input, Bounded Output: ∫<sub>-∞</sub><sup>∞</sup> |h(τ)| dτ &lt; ∞ olmalıdır (V03 F.17).' },

      // Laplace & KB (13)
      { cat: 'laplace', de: 'Eigenfunktion e^(pt)', tr: 'Özfonksiyon', note: 'LTI sisteme girince şekli değişmeden sadece kompleks bir sayıyla çarpılıp çıkan sinyal: e^(pt) * h(t) = H(p)e^(pt).' },
      { cat: 'laplace', de: 'Komplexe Frequenz p = σ + j2πf', tr: 'Kompleks Frekans Değişkeni p', note: 'RWTH IENT\'de Laplace değişkeni p\'dir (σ reel sönüm/büyüme, 2πf = ω açısal frekans).' },
      { cat: 'laplace', de: 'Laplace-Übertragungsfunktion H(p)', tr: 'Laplace Transfer Fonksiyonu', note: 'H(p) = ∫<sub>-∞</sub><sup>∞</sup> h(t)e^(-pt) dt = G(p)/S(p).' },
      { cat: 'laplace', de: 'Zweiseitige Laplace-Transformation ℒ₂', tr: 'İki Taraflı Laplace Dönüşümü', note: '∫<sub>-∞</sub><sup>∞</sup> s(t)e^(-pt) dt. Kausal olmayan ve iki taraflı sinyalleri de kapsar; KB zorunludur!' },
      { cat: 'laplace', de: 'Einseitige Laplace-Transformation ℒ₁', tr: 'Tek Taraflı Laplace Dönüşümü', note: '∫₀<sup>∞</sup> s(t)e^(-pt) dt. Yalnızca kausal (t ≥ 0) sinyallere uygulanır.' },
      { cat: 'laplace', de: 'Konvergenzbereich (KB / ROC)', tr: 'Yakınsama Bölgesi', note: 'Laplace integralinin yakınsadığı (sonlu olduğu) p = σ + j2πf noktalarının kümesi. Sınırı daima dikeydir!' },
      { cat: 'laplace', de: 'Kausales / Rechtsseitiges Signal', tr: 'Nedensel / Sağ Taraflı Sinyal', note: 't &lt; 0 için sıfır (·ε(t)); KB en sağdaki kutbun sağındadır (Re{p} &gt; σ_max).' },
      { cat: 'laplace', de: 'Antikausales / Linksseitiges Signal', tr: 'Antinedensel / Sol Taraflı Sinyal', note: 't &gt; 0 için sıfır (·ε(−t)); KB en soldaki kutbun solundadır (Re{p} &lt; σ_min).' },
      { cat: 'laplace', de: 'Zweiseitiges Signal (Streifen-KB)', tr: 'İki Taraflı Sinyal (Şerit KB)', note: 'Hem t&lt;0 hem t&gt;0\'da var; KB iki kutup arasında dikey bir şerittir: σ₁ &lt; Re{p} &lt; σ₂.' },
      { cat: 'laplace', de: 'Eindeutigkeit', tr: 'Tekillik (Birebir Eşleme)', note: 'KB bilinmeden S(p)\'den tek bir s(t) bulunamaz! KB verilince ters dönüşüm tekildir (V04 F.19–23).' },
      { cat: 'laplace', de: 'Inverse Laplace-Transformation', tr: 'Ters Laplace Dönüşümü', note: 's(t) = (1/(2πj)) ∫<sub>σ−j∞</sub><sup>σ+j∞</sup> S(p)e^(pt) dp. Sınavda PBZ + eşleme tablosu kullanılır.' },
      { cat: 'laplace', de: 'Differentiationstheorem', tr: 'Laplace Türev Teoremi', note: 'd^n s(t)/dt^n ↔ p^n · S(p); ayrıca δ\'(t) ↔ p (V04 F.24).' },
      { cat: 'laplace', de: 'Integrationstheorem', tr: 'Laplace İntegral Teoremi', note: '∫<sub>-∞</sub>^t s(τ)dτ = s(t)*ε(t) ↔ (1/p)·S(p), KB: Re{p} &gt; 0 ∩ KB_s.' },

      // RLC & PBZ (15)
      { cat: 'rlc', de: 'Polstelle p_P,r (Pol)', tr: 'Kutup Noktası', note: 'Payda polinomunun kökü: H(p) → ∞ olur. Zaman alanındaki e^(p_P t) davranışını belirler; asla KB içinde olamaz!' },
      { cat: 'rlc', de: 'Nullstelle p_N,q', tr: 'Sıfır Noktası', note: 'Pay polinomunun kökü: H(p) = 0 olur. e^(p_N t) bileşenini bastırır, ağırlıkları değiştirir.' },
      { cat: 'rlc', de: 'Produktform H(p)', tr: 'Çarpım Formu', note: 'H(p) = H₀ · ∏(p − p_N,q) / ∏(p − p_P,r). Kutuplar, sıfırlar ve H₀ katsayısı ile tam gösterim (2.15).' },
      { cat: 'rlc', de: 'Konjugiert-komplexe Pole', tr: 'Eşlenik Kompleks Kutuplar', note: 'Reel katsayılı sistemlerde kompleks kutuplar daima −α ± jω₀ çifti halinde gelir (V05 F.32–33).' },
      { cat: 'rlc', de: 'Partialbruchzerlegung (PBZ)', tr: 'Basit Kesirlere Ayırma', note: 'H(p) = A₀ + ∑ A_i/(p − p_P,i) biçimine getirip kolayca ters Laplace alma yöntemi (V04–V05).' },
      { cat: 'rlc', de: 'Zuhaltemethode', tr: 'Kapatma (Parmak) Yöntemi', note: 'A_i = lim<sub>p→p_P,i</sub> [H(p)·(p − p_P,i)]. İlgili çarpanı kapatıp p = p_P,i koyarak A_i bulma!' },
      { cat: 'rlc', de: 'Polstelle k-ten Grades', tr: 'k-Katlı (Tekrarlı) Kutup', note: '(p−p_P)^k için A<sub>i,j</sub> = 1/(k−j)! · lim d<sup>k−j</sup>/dp<sup>k−j</sup>[H(p)(p−p_P)^k] ve tⁿ⁻¹/(n−1)!·e<sup>-αt</sup>ε(t) (V05 F.26–30).' },
      { cat: 'rlc', de: 'Koeffizientenvergleich', tr: 'Katsayı Karşılaştırma Yöntemi', note: 'PBZ kesirlerini ortak paydada toplayıp p², p¹, p⁰ katsayılarını eşitleyerek A_i bulma (V05 F.31).' },
      { cat: 'rlc', de: 'Abklingkonstante a = R/(2L)', tr: 'Sönüm Sabiti a', note: 'RLC devresinde üstel sönüm hızını belirler: e^(-at).' },
      { cat: 'rlc', de: 'Eigenfrequenz ω₀ = 1/√(LC)', tr: 'Doğal (Rezonans) Açısal Frekans ω₀', note: 'Kayıpsız (R=0) salınım frekansı ve Polkreis yarıçapı.' },
      { cat: 'rlc', de: 'Dämpfungsfaktor ξ = a/ω₀', tr: 'Sönüm Oranı / Faktörü ξ', note: 'ξ = (R/2)√(C/L). ξ&gt;1 Kriechfall, ξ=1 Grenzfall, ξ&lt;1 Schwingfall, ξ=0 Oszillator.' },
      { cat: 'rlc', de: 'Aperiodischer Kriechfall (Fall I)', tr: 'Aşırı Sönümlü Durum (ξ &gt; 1)', note: 'İki farklı negatif reel kutup (−a ± b); aşım olmadan sinh(bt) ile yavaş oturur.' },
      { cat: 'rlc', de: 'Aperiodischer Grenzfall (Fall II)', tr: 'Kritik Sönümlü Durum (ξ = 1)', note: 'Çakışık çift kutup (b = 0); de l\'Hospital ile t·e^(-at) gelir — aşımsız en hızlı yerleşme!' },
      { cat: 'rlc', de: 'Schwingfall (Fall III) &amp; Polkreis', tr: 'Az Sönümlü Salınımlı Durum (ξ &lt; 1) &amp; Kutup Çemberi', note: 'Kutuplar −a ± jβ yarıçapı ω₀ olan çember üzerindedir (cos θ = ξ); e^(-at)sin(βt) ile salınır.' },
      { cat: 'rlc', de: 'Ungedämpfter Oszillator (R = 0)', tr: 'Kayıpsız Osilatör (BIBO-İnstabil!)', note: 'R = 0 iken kutuplar tam j2πf ekseni üzerindedir (σ=0 ∉ KB) ⇒ rezonansta genlik patlar (V05 F.36)!' },

      // Sentez & OpAmp (22 — V05 F.40-45 + V06 F.9-32)
      { cat: 'synth', de: 'Systemsynthese / Realisierung', tr: 'Sistem Sentezi / Gerçekleştirme', note: 'Verilen H(p) transfer fonksiyonunu P, I, D, T blokları veya elektrik/OpAmp devreleriyle kurma (V05–V06).' },
      { cat: 'synth', de: 'Rückkopplung (Gegenkopplung)', tr: 'Geri Besleme (Negatif Geri Besleme)', note: 'G(p) = H₁(p)[S(p) − H₂(p)G(p)] ⇒ H(p) = H₁(p)/(1 + H₁(p)H₂(p)) (Eq. 2.52–2.53).' },
      { cat: 'synth', de: 'Direktform (Polynomform)', tr: 'Doğrudan Form (Polinom Formu)', note: 'H(p) = (∑ a_k p^k)/(∑ b_i p^i); integratör zinciriyle Q ≤ P iken türev alıcılar elenir (V06 F.16–19).' },
      { cat: 'synth', de: 'Kaskadenform (Produktform)', tr: 'Kaskat (Seri) Gerçekleme', note: 'H(p) = H₁(p)·H₂(p)… çarpanlarının arka arkaya bağlanması (V05 F.43–44).' },
      { cat: 'synth', de: 'Parallelform', tr: 'Paralel Gerçekleme (PBZ)', note: 'H(p) = ∑ A_i/(p−p_P,i) basit kesirlerinin paralel toplanması (V05 F.43–44).' },
      { cat: 'synth', de: 'Elimination der Differentiatoren', tr: 'Türev Alıcıların Elenmesi', note: 's\'(t) sinyali zaten 1/p integratörünün girişinde mevcut olduğu için araya paralel çıkış dalları ekleme; Q &gt; P ise imkansız! (V06 F.19)' },
      { cat: 'synth', de: 'P-, I-, D-, T-Glieder', tr: 'Oransal, İntegral, Türev &amp; Gecikme Elemanları', note: 'P: kazanç, I: 1/p, D: p, T (Laufzeitelement): h_T(t)=δ(t−T) ⇔ e<sup>-pT</sup> (V06 F.20).' },
      { cat: 'synth', de: 'Kurzzeit-Integrator', tr: 'Kısa Süreli İntegratör', note: 'h(t) = rect(t/T₀ − ½) = ε(t) − ε(t−T₀) ↔ H(p) = (1/p)(1−e<sup>-pT₀</sup>). p=0\'da kutup-sıfır sadeleşir (BIBO-stabil! V06 F.21).' },
      { cat: 'synth', de: 'Komplexe Impedanzen (Z_R, Z_C, Z_L)', tr: 'Laplace Empedansları', note: 'Z_R = R, Z_C = 1/(pC), Z_L = pL (V06 F.22, Eq. 2.58–2.60).' },
      { cat: 'synth', de: 'Operationsverstärker (OpAmp / OPV)', tr: 'İşlemsel Yükselteç (OpAmp)', note: 'U₂ = v·U₁, idealde açık çevrim kazancı v → ∞, giriş akımları I₁⁻ = I₁⁺ = 0 (V06 F.23).' },
      { cat: 'synth', de: 'Leerlaufverstärkung (v → ∞)', tr: 'Açık Çevrim (Boşta) Kazancı', note: 'İdeal OpAmp\'ta v → ∞ olduğu için negatif geri beslemede U₁ = U₂/v → 0 (sanal kısa devre).' },
      { cat: 'synth', de: 'Sättigung (±U_B)', tr: 'Doyum Bölgesi (Besleme Gerilimi Sınırı)', note: 'OpAmp çıkışı ±U_B besleme raylarının dışına çıkamaz; aşılırsa sinyal kırpılır (V06 F.23).' },
      { cat: 'synth', de: 'Invertierender Verstärker', tr: 'Eviren (Tersleyen) OpAmp', note: 'H(p) ≈ −R₂/R₁; giriş sinyali −R₁ üzerinden \'−\' ucuna gelir, faz 180° döner (V06 F.24–25).' },
      { cat: 'synth', de: 'Nicht-invertierender Verstärker', tr: 'Evirmeyen OpAmp', note: 'H(p) ≈ 1 + R₂/R₁; giriş \'+\' ucuna gider, faz korunur ve kazanç ≥ 1\'dir (V06 F.26).' },
      { cat: 'synth', de: 'OpAmp-Integrator', tr: 'Aktif OpAmp İntegral Alıcı', note: 'Geri beslemede C, girişte R: H(p) ≈ −1/(pRC) ↔ h(t) = −(1/RC)ε(t) (V06 F.27).' },
      { cat: 'synth', de: 'OpAmp-Differentiator', tr: 'Aktif OpAmp Türev Alıcı', note: 'Girişte C, geri beslemede R: H(p) ≈ −pRC ↔ h(t) = −RC·δ\'(t) (V06 F.28).' },
      { cat: 'synth', de: 'Aktives Filter 2. Ordnung', tr: '2. Derece Aktif OpAmp Filtre', note: 'Bobinsiz (sadece R, C ve OpAmp ile!) 2 kutuplu filtre: H(p) ≈ −(1/(RC₁RC₂))/(p² + (3/(RC₁))p + 1/(RC₁RC₂)) (V06 F.29).' },
      { cat: 'synth', de: 'Butterworth-Tiefpassfilter', tr: 'Kausale Butterworth Alçak Geçiren Filtre', note: 'Tüm sıfırlar ∞\'da, P adet kutup sol yarı çemberde (r = ω_g) 180°/P eşit açıyla dizilir; |H(jω)| = 1/√(1+(ω/ω_g)<sup>2P</sup>) (V06 F.30–32).' },
      { cat: 'synth', de: 'Grenz-(Kreis-)frequenz ω_g', tr: 'Kesim Açısal Frekansı (−3 dB Noktası)', note: 'Butterworth filtrede |H(jω_g)| = 1/√2 ≈ 0.7071 olduğu Polkreis yarıçapı.' },
      { cat: 'synth', de: 'Butterworth P = 2 (R = √(2L/C))', tr: '2. Derece Butterworth RLC Şartı', note: 'Kutuplar ±45°: H(p) = ω_g²/(p² + √2·ω_g·p + ω_g²), ξ = 1/√2 ⇒ R = √(2L/C) (V06 F.31).' },
      { cat: 'synth', de: 'Butterworth P = 3 (Eq. 5.74)', tr: '3. Derece Butterworth Polinomu', note: 'Kutuplar −ω_g, −ω_g·e<sup>±jπ/3</sup> (60° aralık): H(p) = ω_g³/(p³ + 2ω_g p² + 2ω_g² p + ω_g³) (V06 F.32).' },
      { cat: 'synth', de: 'Realisierbarkeit (Q ≤ P)', tr: 'Fiziksel Gerçeklenebilirlik Koşulu', note: 'Pay derecesi Q, payda derecesi P\'den büyükse (Q &gt; P) saf türev alıcı olmadan gerçeklenemez (A₀ → ∞).' },

      // Fourier Analizi (30 — V06 Teil 2 + V07 + V08)
      { cat: 'fourier', de: 'Fourier-Reihe s_p(t)', tr: 'Fourier Serisi (Periyodik Sinyal Açılımı)', note: 's_p(t) = ∑<sub>k=-∞</sub><sup>∞</sup> S_p(k) e<sup>j2πkFt</sup>, burada temel frekans F = 1/T (V06 F.36).' },
      { cat: 'fourier', de: 'Grundfrequenz F = 1/T &amp; Harmonische', tr: 'Temel Frekans &amp; Harmonikler (f_k = kF)', note: 'Periyot T için ortak ana frekans F = 1/T ve tam katları k·F.' },
      { cat: 'fourier', de: 'Gleichanteil S_p(0)', tr: 'DC Bileşeni / Ortalama Değer', note: 'k = 0 katsayısı: S_p(0) = (1/T)∫₀ᵀ s_p(t)dt; zaman ortalaması (V06 F.38).' },
      { cat: 'fourier', de: 'Konjugierte Symmetrie S_p(−k) = S_p*(k)', tr: 'Eşlenik Simetri (Reel Periyodik Sinyal)', note: 's_p(t) reel ise S_p(−k) = S_p*(k), dolayısıyla a_k = 2·Re{S_p(k)} ve b_k = −2·Im{S_p(k)}!' },
      { cat: 'fourier', de: 'Orthogonalität (e<sup>j2πkFt</sup>)', tr: 'Dikgenlik (Ortogonallik) Özelliği', note: '∫₀ᵀ e<sup>j2π(k−n)Ft</sup> dt = T (k=n ise), 0 (k≠n ise) — S_p(k) formülünün kanıtı (V06 F.43–44).' },
      { cat: 'fourier', de: 'Fourier-Reihenkoeffizient S_p(k)', tr: 'Kompleks Fourier Seri Katsayısı', note: 'S_p(k) = (1/T)∫<sub>t₁</sub><sup>t₁+T</sup> s_p(t) e<sup>-j2πkFt</sup> dt (Eq. 3.15–3.20).' },
      { cat: 'fourier', de: 'Parseval-Theorem (L_s)', tr: 'Parseval Güç Teoremi', note: 'L_s = (1/T)∫₀ᵀ |s_p(t)|² dt = ∑<sub>k=-∞</sub><sup>∞</sup> |S_p(k)|²; elektriksel güç = (1/R)∑|U_p(k)|² [VA] (Eq. 3.29).' },
      { cat: 'fourier', de: 'Approximationsfehler L<sub>e,N</sub>', tr: 'Kısmi Toplam Yaklaşım Hata Gücü', note: 'L<sub>e,N</sub> = ∑<sub>k=N+1</sub>^∞ [|S_p(k)|² + |S_p(−k)|²] → N→∞ iken L_s sonluysa 0\'a gider (Eq. 3.31–3.33).' },
      { cat: 'fourier', de: 'Gibbs-Phänomen', tr: 'Gibbs Fenomeni (Sıçrama Aşımı)', note: 'Süreksizlik kenarlarında sonlu N toplamında oluşan ~%8.95 taşma; N→∞ olsa da genliği yok olmaz! (V06 F.52–55).' },
      { cat: 'fourier', de: 'Phaseneinfluss im LTI-System', tr: 'LTI Sistemde Faz Yanıtının Şekil Etkisi', note: '|H(f)|=1 olsa bile farklı φ(f) eğrileri periyodik çıkış dalga şeklini tamamen değiştirir (V07 F.25).' },
      { cat: 'fourier', de: 'Periodisches Äquivalent', tr: 'Periyodik Eşdeğer', note: 'Sonlu bir darbeyi T &gt; 2T₁ periyoduyla tekrarlayarak T→∞ limitiyle Fourier dönüşümüne geçme köprüsü (V07 F.27–29).' },
      { cat: 'fourier', de: 'Fourier-Transformation ℱ{s(t)}', tr: 'Fourier Dönüşümü (Analiz)', note: 'S(f) = ∫<sub>-∞</sub><sup>∞</sup> s(t) e<sup>-j2πft</sup> dt; aperiodik enerji sinyallerinin sürekli tayfı (Eq. 3.39).' },
      { cat: 'fourier', de: 'Inverse Fourier-Transformation ℱ⁻¹', tr: 'Ters Fourier Dönüşümü (Sentez)', note: 's(t) = ∫<sub>-∞</sub><sup>∞</sup> S(f) e<sup>j2πft</sup> df (Eq. 3.40).' },
      { cat: 'fourier', de: 'Zeitsieb vs Frequenzsieb', tr: 'Zaman Süzgeci vs Frekans Süzgeci', note: 'Faltung s*δ (zaman dürtülerine bölme = Zeitsieb) vs Fourier dönüşümü (e<sup>j2πft</sup> harmoniklere bölme = Frequenzsieb, V07 F.30).' },
      { cat: 'fourier', de: 'Korrespondenzsymbol (∘─● / ●─∘)', tr: 'Fourier Eşleme Sembolü', note: 's(t) ∘─● S(f) zaman→frekans dönüşümünü, S(f) ●─∘ s(t) ters dönüşümü gösterir (Eq. 3.42).' },
      { cat: 'fourier', de: 'Gerade / Ungerade Zerlegung', tr: 'Çift / Tek Bileşen Ayrışımı', note: 'Reel: s_g = ½[s(t)+s(−t)] ∘─● Re{S}, s_u = ½[s(t)−s(−t)] ∘─● jIm{S}. Kompleks: s*(−t) kullanılır (V07 F.34–41).' },
      { cat: 'fourier', de: 'Hermitische Symmetrie S(−f) = S*(f)', tr: 'Hermitik (Eşlenik-Çift) Spektrum', note: 'Her reel zaman sinyali s(t) için S(−f) = S*(f) geçerlidir (genlik çift, faz tek!) (Eq. 3.55).' },
      { cat: 'fourier', de: 'Ähnlichkeitstheorem (s(bt))', tr: 'Benzerlik / Zaman Ölçekleme Teoremi', note: 's(bt) ∘─● (1/|b|)·S(f/b) ve s(t/T) ∘─● |T|·S(Tf). Zamanda daralan spektrumda genişler! (Eq. 3.61–3.62).' },
      { cat: 'fourier', de: 'Zeitverschiebungssatz (s(t−t₀))', tr: 'Zaman Öteleme Teoremi', note: 's(t−t₀) ∘─● e<sup>-j2πft₀</sup>·S(f); genlik değişmez, doğrusal faz eğimi (−2πft₀) eklenir (Eq. 3.64).' },
      { cat: 'fourier', de: 'Differentiationssatz (d^n/dt^n)', tr: 'Fourier Türev Teoremi', note: 'd^n s(t)/dt^n ∘─● (j2πf)^n·S(f); Differentiator H(f) = j2πf (Eq. 3.66–3.67).' },
      { cat: 'fourier', de: 'Multiplikationssatz (s₁·s₂)', tr: 'Çarpma ↔ Frekans Faltung Teoremi', note: 's₁(t)·s₂(t) ∘─● S₁(f) * S₂(f) ve tersi s₁*s₂ ∘─● S₁·S₂ (Eq. 3.75 / 3.44).' },
      { cat: 'fourier', de: 'Dualität / Symmetrietheorem', tr: 'Dualite (Simetri) Teoremi', note: 's(t) ∘─● S(f) ise S(t) ∘─● s(−f) (veya S(−t) ∘─● s(f)) (V07 F.49–50, Eq. 3.68–3.71).' },
      { cat: 'fourier', de: 'Modulationssatz (s(t)·e<sup>j2πf₀t</sup>)', tr: 'Modülasyon (Frekans Öteleme) Teoremi', note: 's(t)·e<sup>j2πf₀t</sup> ∘─● S(f − f₀) (Eq. 3.73).' },
      { cat: 'fourier', de: 'si-Funktion si(x) = sin(x)/x', tr: 'Kardinal Sinüs (si) Fonksiyonu', note: 'rect(t) ∘─● si(πf) = sin(πf)/(πf); lim<sub>x→0</sub> si(x)=1; rect(t/T) ∘─● |T|·si(πTf) sıfırları f = ±k/T (V08 F.24–25).' },
      { cat: 'fourier', de: 'Idealer Tiefpass (H(f) = rect(f))', tr: 'İdeal Tuğla Duvar Alçak Geçiren', note: 'si(πt/T) ∘─● |T|·rect(Tf); h(t) tüm t&lt;0 için sıfırdan farklı olduğu için NEDENSEL DEĞİLDİR (V08 F.26)!' },
      { cat: 'fourier', de: 'Singuläre Funktionen (cos, sin, c)', tr: 'Tekil Fonksiyon Spektrumları', note: 'c ∘─● cδ(f); cos(2πFt) ∘─● ½[δ(f+F)+δ(f−F)]; sin(2πFt) ∘─● (j/2)[δ(f+F)−δ(f−F)] (V08 F.27–31).' },
      { cat: 'fourier', de: 'Scha-Funktion Ш(t) (Dirac-Impulsfolge)', tr: 'Şa (Dirac Tarak) Fonksiyonu', note: 'Ш(t) = ∑<sub>n=-∞</sub>^∞ δ(t−n) ∘─● Ш(f) = ∑ δ(f−n); T aralıklıysa ∑ δ(t−nT) ∘─● (1/T)∑ δ(f−k/T) (V08 F.33–36).' },
      { cat: 'fourier', de: 'Spektrum eines periodischen Signals', tr: 'Periyodik Sinyalin Fourier Dönüşümü', note: 'S_p(f) = ∑<sub>k=-∞</sub>^∞ S_p(k) δ(f − kF), burada S_p(k) = F·S(kF) (Eq. 3.90, V08 F.32/37).' },
      { cat: 'fourier', de: 'Fourier-Transformierte von ε(t)', tr: 'Birim Basamağın Fourier Dönüşümü', note: 'S_ε(f) = 1/(j2πf) + c·δ(f) (standart c = ½); türev alma DC bileşeni kaybettiği için +c·δ(f) şarttır (V08 F.39)!' },
      { cat: 'fourier', de: 'Bandbegrenzung / Zeit-Bandbreite', tr: 'Bant Sınırlama &amp; Süre-Bant Ödünleşimi', note: 'Zaman darbesi kısaldıkça (T↓) spektrumu genişler (1/T↑) ve ikisi aynı anda sonlu olamaz.' },

      // Hilbert, STFT, PN-Bode & Örnekleme (22 — V09 + V10)
      { cat: 'hilbert_samp', de: 'Sprungfunktion S_ε(f) = ½δ(f) − j/(2πf)', tr: 'Birim Basamağın Kesin Fourier Dönüşümü', note: 'ε_g(t) = ½ olduğundan c = ½ çıkar: Re{S_ε} = ½δ(f), Im{S_ε} = −1/(2πf) (Eq. 3.100, V09 F.16).' },
      { cat: 'hilbert_samp', de: 'Geschaltete Cosinus/Sinus ε(t)cos(2πFt)', tr: 'Anahtarlanmış (Başlatmalı) Sinüzoid', note: 'S(f) = ¼[δ(f−F)+δ(f+F)] − j/(4π)[1/(f−F)+1/(f+F)] (Eq. 3.101, V09 F.17–20).' },
      { cat: 'hilbert_samp', de: 'Integrationstheorem der FT', tr: 'Fourier İntegrasyon Teoremi', note: '∫<sub>-∞</sub>^t s(τ)dτ ∘─● S(f)/(j2πf) + ½S(0)δ(f); f=0 noktasında S(f)\'de Dirac olmamalıdır! (Eq. 3.102).' },
      { cat: 'hilbert_samp', de: 'Vorzeichenfunktion sgn(t) = 2ε(t)−1', tr: 'İşaret (Signum) Fonksiyonu', note: 't&lt;0 için −1, t=0 için 0, t&gt;0 için +1; sgn(t) ∘─● −j/(πf) (Eq. 3.103–3.104, V09 F.22).' },
      { cat: 'hilbert_samp', de: 'Hilbert-Transformation (Re ↔ Im)', tr: 'Hilbert Dönüşümü', note: 'Kausal sinyalde s_u = s_g·sgn(t) olduğu için Re{S} = Im{S}*(1/(πf)) ve Im{S} = −Re{S}*(1/(πf)) (Eq. 3.105).' },
      { cat: 'hilbert_samp', de: 'Analytisches Signal s₊(t)', tr: 'Analitik Sinyal (Sağ Yanlı Tayf)', note: 'S₊(f) = S(f)·ε(f) (f&lt;0 sıfır!) ●─∘ s₊(t) = ½s(t) + (j/2)s(t)*(1/(πt)); s(t) = 2·Re{s₊(t)} (Eq. 3.106–109).' },
      { cat: 'hilbert_samp', de: 'Komplementäre analytische Komponente s₋(t)', tr: 'Tamamlayıcı Sol Yanlı Analitik Bileşen', note: 'S₋(f) = S(f)ε(−f); reel sinyalde s₋(t) = s₊*(t) ve s(t) = s₊(t)+s₋(t) (Eq. 3.110–111).' },
      { cat: 'hilbert_samp', de: 'Hilbert-Operator / Allpass h(t) = 1/(πt)', tr: 'Hilbert 90° Faz Kaydırıcı (Allpass)', note: 'H(f) = −j·sgn(f) ⇒ |H|=1, φ=−(π/2)sgn(f); cos(2πFt) * 1/(πt) = sin(2πFt) (Eq. 3.112).' },
      { cat: 'hilbert_samp', de: 'Signalzerlegung (Tab. 3.4)', tr: 'Sinyalin 4 Temel Ayrışımı', note: 'Çift/Tek, Reel/Sanal, Analitik (s₊/s₋) ve Nedensel/Antinedensel (sₖ₊/sₖ₋) ayrışımları (V09 F.37).' },
      { cat: 'hilbert_samp', de: 'Kurzzeit-Fourier-Transformation (STFT)', tr: 'Kısa Zamanlı Fourier Dönüşümü', note: 's_T(τ,t) = s(τ)w(τ−t) ∘─● S_T(f,t) = S(f)*[W(f)e^(-j2πft)] (Eq. 3.113–114, V09 F.38–40).' },
      { cat: 'hilbert_samp', de: 'Fensterfunktion w(τ) (Rechteck / Hann)', tr: 'Pencere Fonksiyonu &amp; Raised Cosine', note: 'Hann (3.115): ½(1+cos(2πτ/T₀))rect(τ/T₀); yan lobları bastırır ve ∑w(τ−nT)=c ile tam geri çatılır!' },
      { cat: 'hilbert_samp', de: 'Gabor-Transformation (Gauß-Fenster)', tr: 'Gabor (Gauss Pencereli) Dönüşüm', note: 'w(τ) = e^(-π(τ/T₀)²): yan lob ve sıfırı yok ama ∑w(τ−nT)=c sağlamadığı için tam geri çatılamaz (V09 F.42–43)!' },
      { cat: 'hilbert_samp', de: 'Spektrogramm / Zeit-Frequenz-Auflösung', tr: 'Spektrogram &amp; Süre–Frekans Ödünleşimi', note: 'T₀↑ ⇒ frekans çözünürlüğü keskinleşir, zaman çözünürlüğü düşer (konuşma analizi, V09 F.44–45).' },
      { cat: 'hilbert_samp', de: 'Bode-Diagramm aus PN-Diagramm', tr: 'Kutup-Sıfır Diyagramından Bode Çizimi', note: '|H(f)| vektör boyları oranı, φ(f) = ∑∠(j2πf−p_N) − ∑∠(j2πf−p_P); kesim −3,01 dB, eğim −20·(P−Q) dB/Dek (V10 F.15–20).' },
      { cat: 'hilbert_samp', de: 'Allpass-System H(p) = (p−a)/(p+a)', tr: 'Tüm Geçiren (Allpass) Sistem', note: 'Sağda sıfır (+a), solda simetrik kutup (−a) ⇒ her frekansta |H(f)|≡1, yalnızca fazı π→0 döndürür (V10 F.21).' },
      { cat: 'hilbert_samp', de: 'Abtastung (Real vs. Ideal) s_a(t)', tr: 'Örnekleme (Gerçek Darbeli vs İdeal Dirac)', note: 'Gerçek: rect(t/T₀) ile çarpım (4.1); İdeal: s_a(t) = s(t)∑δ(t−nT) ∘─● (1/T)∑S(f−k/T) (Eq. 4.2–4.4).' },
      { cat: 'hilbert_samp', de: 'Abtastrate R = 1/T &amp; Nyquist-Rate (2f_g)', tr: 'Örnekleme Hızı R &amp; Nyquist Sınırı', note: 'Hataya düşmeden geri çatma koşulu: R ≥ 2f_g (yani T ≤ 1/(2f_g), V10 F.28, Eq. 4.5).' },
      { cat: 'hilbert_samp', de: 'Über- / Kritische / Unterabtastung', tr: 'Aşırı / Kritik / Eksik Örnekleme', note: 'R &gt; 2f_g güvenli boşluk; R = 2f_g teğet (kritik); R &lt; 2f_g tayf çakışması ve geri döndürülemez bozulma!' },
      { cat: 'hilbert_samp', de: 'Aliasing (Fremdfrequenzen / Unterabtastung)', tr: 'Aliasing (Sahte Frekans Örtüşmesi)', note: 'F₁ &gt; R/2 iken [−R/2, R/2] içine F̃₁ = |kR − F₁| sahte frekansı katlanır; doğrusal olmayan bozulmadır (V10 F.32–41).' },
      { cat: 'hilbert_samp', de: 'Rekonstruktionsfilter H_TP(f) = T·rect(f/(2f_g))', tr: 'İdeal Geri Çatma Alçak Geçireni', note: 'si(π(t−nT)/T) interpolasyonu yapar; TP–Örnekleme–TP zinciri R ≥ 2f_g iken LTI\'dır ama örnekleme tek başına zeitvariant\'tır!' },
      { cat: 'hilbert_samp', de: 'Spektrumabtastung S_p(f)', tr: 'Frekans Alanı Örnekleme (Zaman Periyodikleşmesi)', note: 'S_p(f) = S(f)∑δ(f−kF) ●─∘ s_p(t) = (1/F)∑s(t−n/F); T=1/F zaman sınırlı sinyal S(kF) ile tam taşınır (Eq. 4.9–4.12).' },
      { cat: 'hilbert_samp', de: 'Diskrete Faltung Herleitung (4.14–4.15)', tr: 'Ayrık Konvolüsyon Türetimi (si*si = T·si)', note: 'Bant sınırlı sinyallerde g(n) = ∑<sub>m=-∞</sub>^∞ s(m)h(n−m) = s(n)*h(n) (V10 F.50–54).' },

      // Zaman Ayrık, LSI, FIR/IIR, DTFT & DFT/FFT (24 — V11 + V12)
      { cat: 'discrete_dft', de: 'Zeitdiskretes Signal s(n)', tr: 'Zaman Ayrık Sinyal (Sayı Dizisi)', note: 'n ∈ ℤ tam sayı indisiyle tanımlı örnek dizisi s(n) (T=1 normalize edilmiş, V10 F.23 / V11 F.31).' },
      { cat: 'discrete_dft', de: 'Wertdiskret / Wertkontinuierlich', tr: 'Değer Ayrık (Kuantalanmış) / Değer Sürekli', note: 'Genlik ekseni sınıflandırması; dijital sistemlerde hem zaman hem değer ayrıktır (V10 F.23).' },
      { cat: 'discrete_dft', de: 'Einheitsimpuls / Kronecker-Delta δ(n)', tr: 'Birim Dürtü / Kronecker Deltası', note: 'n=0 için 1, n≠0 için 0; bir DAĞILIM DEĞİLDİR! Ayrık faltungun birim elemanı: s(n)*δ(n)=s(n) (Eq. 4.16–17).' },
      { cat: 'discrete_dft', de: 'Einheitssprung ε(n) &amp; δ(n)=ε(n)−ε(n−1)', tr: 'Ayrık Birim Basamak &amp; İlk Fark', note: 'ε(n) = ∑<sub>-∞</sub>^n δ(m); n≥0 için 1, n&lt;0 için 0 (Eq. 4.19, V11 F.32).' },
      { cat: 'discrete_dft', de: 'Diskrete Exponential- &amp; Rechteckfolge', tr: 'Ayrık Üstel (aⁿε(n)) &amp; Dikdörtgen Dizi', note: 'aⁿε(n) ve ε(n+M)−ε(n−M−1) (−M ≤ n ≤ M arası 1) (Eq. 4.20–4.21, V11 F.33).' },
      { cat: 'discrete_dft', de: 'Zeitdiskrete Periodizität (F/R ∈ ℚ)', tr: 'Zaman Ayrık Periyodiklik Koşulu', note: 'cos(2π(F/R)n) yalnız F/R = p/q ∈ ℚ ise N=q ile periyodiktir; cos(n) irrasyonel olduğundan PERİYODİK DEĞİLDİR (V11 F.34–36)!' },
      { cat: 'discrete_dft', de: 'Virtuelle Grundfrequenz', tr: 'Sanal Ayrık Temel Frekans', note: 'Örn. cos(3πn/5) için F/R=3/10 ⇒ N=10 örnekte tam tekrar için sanal temel frekans 1/10\'dur (V11 F.35).' },
      { cat: 'discrete_dft', de: 'LSI-System (Verschiebungsinvarianz)', tr: 'Doğrusal Öteleme Değişmez Sistem', note: 'Linear ve Tr{s(n−m)}=g(n−m); tamamen dürtü yanıtı h(n)=Tr{δ(n)} ile tanımlanır (Eq. 4.23–24).' },
      { cat: 'discrete_dft', de: 'Differenzenbildung &amp; Akkumulation', tr: 'Fark Alma (Türev Benzeri) &amp; Biriktirme (İntegral Benzeri)', note: 'g(n)=s(n)−s(n−1) (4.27) ve ∑<sub>-∞</sub>^n s(m) = s(n)*ε(n) (4.28); bant sınırlı olmadıklarından tam karşılık değillerdir!' },
      { cat: 'discrete_dft', de: 'Differenzengleichung (4.30–4.31)', tr: 'Fark Denklemi (Ayrık Sistem Denklemi)', note: 'g(n) = ∑<sub>q=0</sub>^Q a_q s(n−q) + ∑ₚ₌₁^P b_p g(n−p); ayrık a_q, b_p katsayıları sürekli DGL\'den farklıdır (V11 F.40–41).' },
      { cat: 'discrete_dft', de: 'FIR (Finite Impulse Response / Nicht-rekursiv)', tr: 'Sonlu Dürtü Yanıtlı (Özyinelemesiz) Filtre', note: 'P=0 (çıktı geri beslemesi yok); Q adet bellek kullanır, daima BIBO-stabildir (V11 F.42).' },
      { cat: 'discrete_dft', de: 'IIR (Infinite Impulse Response / Rekursiv)', tr: 'Sonsuz Dürtü Yanıtlı (Özyinelemeli) Filtre', note: 'P ≥ 1 çıktı geri beslemeli; Q+P bellek (V11 F.43–44). 1. derecede g(n)=s(n)+b·g(n−1) ⇒ h(n)=bⁿε(n)!' },
      { cat: 'discrete_dft', de: 'Abtastwert-Speicher (Verzögerungsglied)', tr: 'Örnek Belleği / Birim Gecikme Elemanı (T)', note: 'Donanım blok diyagramında bir örnek geciktiren (n → n−1) temel dijital bellek bloğu (V11 F.42–44).' },
      { cat: 'discrete_dft', de: 'Diskrete Faltung IIR × Rechteck (4.34–4.35)', tr: '1. Derece IIR ile M\'li Dikdörtgen Faltungu', note: '0≤n&lt;M: (1−bⁿ⁺¹)/(1−b); n≥M: (b<sup>n−M+1</sup>−bⁿ⁺¹)/(1−b) (V12 F.18–19).' },
      { cat: 'discrete_dft', de: 'DTFT (Fourier-Transformation zeitdiskreter Signale)', tr: 'Zaman Ayrık Fourier Dönüşümü (Periyodik!)', note: 'T=1 normlu: S_a(f) = ∑ s(n)e^(-j2πfn) (periyot 1), ters dönüşüm ∫<sub>-1/2</sub><sup>1/2</sup> S_a(f)e<sup>j2πfn</sup> df (Eq. 4.36–4.39).' },
      { cat: 'discrete_dft', de: 'IIR 1. Ord. DTFT H_a(f) = 1/(1−b·e^(-j2πf))', tr: '1. Derece IIR Frekans Yanıtı (|b| &lt; 1)', note: '|H_a| = 1/√(1−2b cos(2πf)+b²); tepe 1/(1−|b|), dip 1/(1+|b|), faz ekstremleri cos(2πf)=b noktasında (V12 F.22–25)!' },
      { cat: 'discrete_dft', de: 'Diskreter Tiefpass vs. Hochpass ((−1)ⁿ Kayması)', tr: 'Ayrık Alçak Geçiren vs Yüksek Geçiren', note: '0&lt;b&lt;1 Tiefpass; −1&lt;b&lt;0 iken (−1)ⁿ çarpanı tayfı f=½ kadar kaydırıp Hochpass yapar (V12 F.26–27)!' },
      { cat: 'discrete_dft', de: 'DTFT Faltungssatz G_a(f) = S_a(f)·H_a(f)', tr: 'DTFT Konvolüsyon Teoremi', note: 'g(n) = s(n)*h(n) ⇔ periyodik tayfların çarpımı G_a(f) = S_a(f)·H_a(f) (Eq. 4.42, V12 F.29).' },
      { cat: 'discrete_dft', de: 'Diskrete Fourier-Transformation (DFT)', tr: 'Ayrık Fourier Dönüşümü (M Örnek)', note: 'Zaman ve frekans hem ayrık hem M periyodik: S_d(k) = ∑ₙ₌₀<sup>M-1</sup> s_d(n)e^(-j2πnk/M) (Eq. 4.44, V12 F.33–39).' },
      { cat: 'discrete_dft', de: 'Inverse DFT (IDFT) &amp; Skalierungen', tr: 'Ters DFT &amp; Genlik Ölçeklemeleri', note: 's_d(n) = (1/M)∑ S_d(k)e^(j2πnk/M) (4.45); alternatif simetrik ölçekleme her iki yönde 1/√M kullanır (V12 F.34).' },
      { cat: 'discrete_dft', de: 'DFT der periodischen Rechteckfunktion', tr: 'Periyodik Ayrık Dikdörtgen DFT Formülü', note: '2N₁+1 adet 1 için S_d(k) = sin(2πk(N₁+½)/M)/sin(kπ/M) ve S_d(0) = 2N₁+1 (V12 F.35–37).' },
      { cat: 'discrete_dft', de: 'Zero-Padding (Nullen-Ergänzung M ↑)', tr: 'Sıfır Ekleme (M=10, 20, 40 Spektrum Sıklaştırma)', note: 'Blok sonuna sıfır ekleyip M büyütmek sürekli zarfı değiştirmez, frekans ızgarasını sıklaştırır (V12 F.37).' },
      { cat: 'discrete_dft', de: 'Fast Fourier Transform (FFT / Cooley-Tukey)', tr: 'Hızlı Fourier Dönüşümü (Radix-2)', note: 'M=2^L iken çift/tek Polyphasen ayrışımı ile S_d(k) = S<sub>d,1</sub>(k)+W_M^k S<sub>d,2</sub>(k); karmaşıklığı M² → M·lb(M)\'ye düşürür!' },
      { cat: 'discrete_dft', de: 'Drehfaktor / Twiddle-Faktor W_M = e^(-j2π/M)', tr: 'DFT / FFT Döndürme Faktörü', note: 'W_M<sup>nk</sup> = e^(-j2πnk/M) ve periyodiklik W<sub>M/2</sub><sup>nM/2</sup> = 1 FFT simetrisini doğurur (Eq. 4.47–49, V12 F.40–41).' },
    ];

    if (fcMount) {
      let fcCat = 'all';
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
                <div class="fc-hint">Çevirmek için karta tıkla (veya Space tuşuna bas)</div>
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
        fcCat = cat;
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
          <input type="search" id="glossSearch" class="sidebar-search" style="margin:0;max-width:330px" placeholder="Almanca veya Türkçe terim ara..." />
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
                <th style="width:24%">Türkçe Karşılığı</th>
                <th style="width:16%">Kategori</th>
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

  /* ---------- 17. LIVE RANDOM PROBLEM GENERATOR (8 GENERATORS — V01–V08) ---------- */
  function initPracticeGenerator() {
    const mount = document.getElementById('practice-gen-mount');
    if (!mount) return;

    function pick(arr) {
      return arr[Math.floor(Math.random() * arr.length)];
    }

    function genTransform() {
      const a = pick([-2, -1, 1, 2]);
      const b = pick([-2, -1, 1, 2]);
      const p1a = (0 - b) / a, p1b = (1 - b) / a;
      const p2a = (1 - b) / a, p2b = (2 - b) / a;
      const fLo = Math.min(p1a, p1b), fHi = Math.max(p1a, p1b);
      const rLo = Math.min(p2a, p2b), rHi = Math.max(p2a, p2b);
      const bTxt = b > 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
      const aTxt = a === 1 ? '' : a === -1 ? '−' : `${a}`;
      return {
        tag: 'V01 F.21 • Zaman Dönüşümü',
        q: `s₂(t) yamuğu ([0,1]'de 1, [1,2]'de 2−t) için <strong>g(t) = s₂(${aTxt}t ${bTxt})</strong> sinyalinin düz ve rampa aralıklarını bulunuz.`,
        sol: `
          <ol>
            <li>Değişken değiştirme: τ = ${a}t ${bTxt}.</li>
            <li>Düz kısım (0 ≤ τ ≤ 1): <strong>t ∈ [${fmtNum(fLo, 2)}, ${fmtNum(fHi, 2)}]</strong> üzerinde g(t) = 1.</li>
            <li>Rampa kısmı (1 ≤ τ ≤ 2): <strong>t ∈ [${fmtNum(rLo, 2)}, ${fmtNum(rHi, 2)}]</strong> üzerinde g(t) = ${2 - b} ${-a >= 0 ? '+ ' + Math.abs(a) : '− ' + Math.abs(a)}t.</li>
            <li>${a < 0 ? 'a &lt; 0 olduğu için sinyal ters yöne çevrilmiştir!' : 'a &gt; 0 olduğu için yön korundu.'}</li>
          </ol>
        `,
      };
    }

    function genRcFreq() {
      const Rk = pick([1, 2, 4, 5]);
      const Cu = pick([1, 2, 5, 10]);
      const f = pick([50, 100, 200, 500]);
      const tau = Rk * 1000 * Cu * 1e-6;
      const x = 2 * Math.PI * f * tau;
      const mag = 1 / Math.sqrt(1 + x * x);
      const phiRad = -Math.atan(x);
      const phiDeg = (phiRad * 180) / Math.PI;
      return {
        tag: 'V01 F.27–30 • RC Frekans Yanıtı',
        q: `R = ${Rk} kΩ ve C = ${Cu} µF olan RC alçak geçiren filtreye F = ${f} Hz frekanslı işaret veriliyor. <strong>|H(F)|</strong> ve <strong>φ(F)</strong> değerlerini hesaplayınız.`,
        sol: `
          <ol>
            <li>τ = RC = <strong>${fmtNum(tau * 1000, 2)} ms</strong>, boyutsuz terim 2πFRC = <strong>${fmtNum(x, 4)}</strong>.</li>
            <li>Genlik: |H(F)| = 1 / √(1 + ${fmtNum(x, 4)}²) = <strong>${fmtNum(mag, 4)}</strong>.</li>
            <li>Faz (4. Bölge): φ(F) = −arctan(${fmtNum(x, 4)}) = <strong>${fmtNum(phiRad, 4)} rad (${fmtNum(phiDeg, 2)}°)</strong>.</li>
          </ol>
        `,
      };
    }

    function genDirac() {
      const b = pick([-4, -3, -2, 2, 3, 4]);
      const t0 = pick([-2, -1, 1, 2, 3]);
      const c = -b * t0;
      const k1 = pick([1, 2, 3]);
      const k2 = pick([2, 4, 5, 7]);
      const m = pick([-1, 1, 2]);
      const cTxt = c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`;
      const expArg = m * t0;
      const val = (k1 * Math.exp(expArg) + k2) / Math.abs(b);
      return {
        tag: 'V02 F.23–26 • Dirac İntegrali',
        q: `I = ∫<sub>−∞</sub><sup>∞</sup> (${k1}·e<sup>${m}t</sup> + ${k2}) · δ(${b}t ${cTxt}) dt integralinin tam değerini bulunuz.`,
        sol: `
          <ol>
            <li>Ortak parantez: ${b}(t ${t0 >= 0 ? '− ' + t0 : '+ ' + Math.abs(t0)}).</li>
            <li>Ölçekleme kuralı: <strong>1/|${b}| = 1/${Math.abs(b)}</strong> öne gelir.</li>
            <li>Siebeigenschaft (t = ${t0}): I = (${k1}·e<sup>${expArg}</sup> + ${k2}) / ${Math.abs(b)} ≈ <strong>${fmtNum(val, 4)}</strong>.</li>
          </ol>
        `,
      };
    }

    function genLaplaceRoc() {
      const p1 = pick([1, 2]);
      const p2 = p1 + pick([1, 2, 3]);
      const A = pick([2, 3, 4, 6]);
      const c1 = A / (p2 - p1);
      const rocType = pick(['R/R', 'L/L', 'L/R', 'R/L']);
      let kb = '', ans = '';
      if (rocType === 'R/R') {
        kb = `σ &gt; −${p1}`;
        ans = `s(t) = ${fmtNum(c1, 2)}·(e<sup>−${p1}t</sup> − e<sup>−${p2}t</sup>)·ε(t) [Kausal, BIBO-Stabil ✓]`;
      } else if (rocType === 'L/L') {
        kb = `σ &lt; −${p2}`;
        ans = `s(t) = ${fmtNum(c1, 2)}·(−e<sup>−${p1}t</sup> + e<sup>−${p2}t</sup>)·ε(−t) [Antikausal, Instabil ✗]`;
      } else if (rocType === 'L/R') {
        kb = `−${p2} &lt; σ &lt; −${p1}`;
        ans = `s(t) = −${fmtNum(c1, 2)}·e<sup>−${p1}t</sup>·ε(−t) − ${fmtNum(c1, 2)}·e<sup>−${p2}t</sup>·ε(t) [Zweiseitig, Instabil ✗]`;
      } else {
        kb = `σ &gt; −${p1} ∩ σ &lt; −${p2} = ∅`;
        ans = `<strong>Signal existiert nicht!</strong> Kesişim kümesi boş (∅) olduğu için zaman sinyali yoktur!`;
      }
      return {
        tag: 'V04 F.19–22 • Eindeutigkeit',
        q: `S(p) = ${A} / ((p + ${p1})(p + ${p2})) dönüşümü için <strong>${rocType}</strong> KB durumu (${kb}) verilirse s(t) ne olur?`,
        sol: `
          <ol>
            <li>Zuhaltemethode PBZ: A₁ = <strong>${fmtNum(c1, 2)}</strong>, A₂ = <strong>−${fmtNum(c1, 2)}</strong>.</li>
            <li>S(p) = ${fmtNum(c1, 2)}/(p+${p1}) − ${fmtNum(c1, 2)}/(p+${p2}).</li>
            <li>KB (${kb}) eşlemesi: <strong>${ans}</strong></li>
          </ol>
        `,
      };
    }

    function genRlc() {
      const combos = [
        { R: 300, LmH: 50, CuF: 10 },
        { R: 200, LmH: 100, CuF: 10 },
        { R: 60, LmH: 100, CuF: 10 },
        { R: 120, LmH: 100, CuF: 25 },
        { R: 250, LmH: 80, CuF: 20 },
      ];
      const c = pick(combos);
      const L = c.LmH * 1e-3, C = c.CuF * 1e-6;
      const a = c.R / (2 * L);
      const w0 = 1 / Math.sqrt(L * C);
      const xi = a / w0;
      const disc = a * a - w0 * w0;
      let regime = '', poles = '';
      if (Math.abs(xi - 1) < 1e-4) {
        regime = 'Fall II: Aperiodischer Grenzfall (ξ = 1)';
        poles = `Çift kutup p₁,₂ = −${fmtNum(a, 1)}`;
      } else if (disc > 0) {
        const b = Math.sqrt(disc);
        regime = 'Fall I: Aperiodischer Kriechfall (ξ &gt; 1)';
        poles = `p₁ = ${fmtNum(-a + b, 1)}, p₂ = ${fmtNum(-a - b, 1)}`;
      } else {
        const beta = Math.sqrt(-disc);
        regime = 'Fall III: Schwingfall (ξ &lt; 1)';
        poles = `p₁,₂ = −${fmtNum(a, 1)} ± j·${fmtNum(beta, 1)}`;
      }
      return {
        tag: 'V04 F.25–44 • RLC Sınıflandırma',
        q: `Seri RLC devresinde R = ${c.R} Ω, L = ${c.LmH} mH, C = ${c.CuF} µF verilmiştir. <strong>a, ω₀, ξ</strong> değerlerini, sönüm rejimini ve kutupları bulunuz.`,
        sol: `
          <ol>
            <li>a = R/(2L) = <strong>${fmtNum(a, 1)} s⁻¹</strong>, ω₀ = 1/√(LC) = <strong>${fmtNum(w0, 1)} rad/s</strong>.</li>
            <li>ξ = a/ω₀ = <strong>${fmtNum(xi, 3)}</strong> ⇒ <strong>${regime}</strong>.</li>
            <li>Kutuplar: <strong>${poles}</strong>.</li>
          </ol>
        `,
      };
    }

    function genOpampBw() {
      const wg = pick([500, 1000, 2000, 5000]);
      const LmH = pick([10, 20, 40]);
      const L = LmH * 1e-3;
      const C = 1 / (wg * wg * L);
      const R = Math.sqrt((2 * L) / C);
      const R1k = pick([1, 2, 5]);
      const R2k = R1k * pick([2, 3, 4, 5]);
      const invGain = -(R2k / R1k);
      return {
        tag: 'V06 F.24–32 • OpAmp &amp; Butterworth P = 2',
        q: `(a) R₁ = ${R1k} kΩ, R₂ = ${R2k} kΩ olan <strong>invertierend</strong> ve <strong>nicht-invertierend</strong> OpAmp kazançlarını yazınız. (b) ω_g = ${wg} rad/s için P = 2 kausale Butterworth RLC devresinde L = ${LmH} mH seçilirse <strong>C</strong> ve <strong>R</strong> değerleri kaçtır?`,
        sol: `
          <ol>
            <li>OpAmp: Invertierend = −R₂/R₁ = <strong>${fmtNum(invGain, 1)}</strong>; Nicht-invertierend = 1 + R₂/R₁ = <strong>+${fmtNum(1 - invGain, 1)}</strong>.</li>
            <li>Butterworth P = 2: C = 1/(ω_g²·L) = <strong>${fmtNum(C * 1e6, 3)} µF</strong>.</li>
            <li>Şart R = √(2L/C) ⇒ R = <strong>${fmtNum(R, 2)} Ω</strong>, H(p) = ${wg * wg} / (p² + ${fmtNum(Math.SQRT2 * wg, 1)}p + ${wg * wg}).</li>
          </ol>
        `,
      };
    }

    function genFourierSeries() {
      const ratio = pick([0.125, 0.25, 0.375]);
      const rTxt = ratio === 0.125 ? 'T/8' : ratio === 0.25 ? 'T/4' : '3T/8';
      const A = pick([1, 2, 4]);
      const sp0 = A * 2 * ratio;
      const sp1 = A * Math.sin(Math.PI * 2 * ratio) / Math.PI;
      const sp2 = A * Math.sin(2 * Math.PI * 2 * ratio) / (2 * Math.PI);
      const lsTot = A * A * 2 * ratio;
      const ls2 = sp0 * sp0 + 2 * sp1 * sp1 + 2 * sp2 * sp2;
      return {
        tag: 'V06 F.46–51 • Fourier-Reihe &amp; Parseval',
        q: `Genliği A = ${A} ve yarı darbe süresi T₁ = ${rTxt} olan simetrik periyodik dikdörtgen dalga s_p(t) için <strong>S_p(0), S_p(±1), S_p(±2)</strong> katsayılarını ve <strong>N = 2</strong> harmonikteki Parseval güç oranını bulunuz.`,
        sol: `
          <ol>
            <li>S_p(0) = A·(2T₁/T) = <strong>${fmtNum(sp0, 4)}</strong>.</li>
            <li>S_p(k≠0) = A·sin(πk·2T₁/T)/(πk) ⇒ S_p(±1) = <strong>${fmtNum(sp1, 4)}</strong>, S_p(±2) = <strong>${fmtNum(sp2, 4)}</strong>.</li>
            <li>Toplam güç L_s = A²·(2T₁/T) = <strong>${fmtNum(lsTot, 4)}</strong>; N=2 Parseval gücü L<sub>s,2</sub> = S_p(0)² + 2|S_p(1)|² + 2|S_p(2)|² = <strong>${fmtNum(ls2, 4)} (%${fmtNum((ls2 / lsTot) * 100, 1)})</strong>.</li>
          </ol>
        `,
      };
    }

    function genFourierRectSi() {
      const T = pick([0.2, 0.25, 0.5, 2, 4]);
      const t0 = pick([-1, -0.5, 0.5, 1]);
      const A = pick([1, 2, 3]);
      const peak = A * T;
      const fZero = 1 / T;
      const t0Txt = t0 > 0 ? `− ${t0}` : `+ ${Math.abs(t0)}`;
      return {
        tag: 'V08 F.24–26 • rect(t/T) ∘─● |T|si(πTf)',
        q: `s(t) = ${A}·rect((t ${t0Txt}) / ${T}) darbesinin Fourier dönüşümü <strong>S(f)</strong>'yi, tepe genliği <strong>|S(0)|</strong>'ı ve <strong>ilk sıfır geçiş frekanslarını</strong> bulunuz.`,
        sol: `
          <ol>
            <li>Benzerlik teoremi (3.78): ${A}·rect(t/${T}) ∘─● ${A}·${T}·si(${T}πf) = <strong>${fmtNum(peak, 3)}·si(${T}πf)</strong>.</li>
            <li>Zaman ötelemesi (t₀ = ${t0}): S(f) = <strong>${fmtNum(peak, 3)}·si(${T}πf)·e<sup>${t0 > 0 ? '−j' : '+j'}${fmtNum(2 * Math.abs(t0), 2)}πf</sup></strong>.</li>
            <li>Tepe: |S(0)| = <strong>${fmtNum(peak, 3)}</strong>; İlk sıfır geçişleri: f = ±1/T = <strong>±${fmtNum(fZero, 2)} Hz</strong>.</li>
          </ol>
        `,
      };
    }

    function genAliasing() {
      const R = pick([400, 800, 1000, 1200]);
      const ratio = pick([0.6, 0.75, 0.9, 1.2, 1.35]);
      const F1 = Math.round(R * ratio);
      const nyq = R / 2;
      const kFold = Math.round(F1 / R);
      const fAlias = Math.abs(F1 - kFold * R);
      return {
        tag: 'V10 F.27–40 • Abtasttheorem &amp; Aliasing',
        q: `s(t) = cos(2π · ${F1} · t) sinyali R = ${R} Hz örnekleme hızıyla ideal örneklenip f_g = R/2 = ${nyq} Hz kesimli ideal alçak geçirenden geçiriliyor. Aliasing var mıdır; çıkışta hangi frekans <strong>F̃₁</strong> görünür?`,
        sol: `
          <ol>
            <li>Nyquist sınırı: R/2 = <strong>${nyq} Hz</strong> (min. gerekli R = 2·${F1} = ${2 * F1} Hz).</li>
            <li>F₁ = ${F1} Hz &gt; ${nyq} Hz olduğundan <strong>Aliasing oluşur!</strong></li>
            <li>Katlanma (|kR − F₁| ≤ R/2): k = ${kFold} için F̃₁ = |${kFold}·${R} − ${F1}| = <strong>${fAlias} Hz</strong> ⇒ s̃(t) = cos(2π·${fAlias}·t).</li>
          </ol>
        `,
      };
    }

    function genDiscretePeriod() {
      const sig = pick([
        { expr: 'cos((π/4)·n)', fr: '1/8 ∈ ℚ', ans: 'Periyodik, temel periyot N = 8' },
        { expr: 'cos((3π/5)·n)', fr: '3/10 ∈ ℚ', ans: 'Periyodik, temel periyot N = 10 (sanal temel frekans 1/10)' },
        { expr: 'sin((4π/7)·n)', fr: '2/7 ∈ ℚ', ans: 'Periyodik, temel periyot N = 7' },
        { expr: 'cos(n)', fr: '1/(2π) ∉ ℚ (irrasyonel!)', ans: 'PERİYODİK DEĞİLDİR!' },
      ]);
      const b = pick([0.5, 0.6, -0.5]);
      const M = pick([3, 4]);
      const nTest = M + 1;
      const g2 = (1 - Math.pow(b, 3)) / (1 - b);
      const gLate = (Math.pow(b, nTest - M + 1) - Math.pow(b, nTest + 1)) / (1 - b);
      return {
        tag: 'V11 F.34–36 &amp; V12 F.18–19 • Ayrık Periyodiklik &amp; IIR Faltung',
        q: `(a) s(n) = <strong>${sig.expr}</strong> dizisi periyodik midir? (b) g(n) = s_rect(n) + (${b})·g(n−1) sistemine M = ${M} uzunluklu rect (n=0..${M - 1}) verilirse g(2) ve g(${nTest}) kaçtır?`,
        sol: `
          <ol>
            <li>(a) 2π(F/R)n formu ⇒ F/R = <strong>${sig.fr}</strong> ⇒ <strong>${sig.ans}</strong></li>
            <li>(b) 0 ≤ n &lt; ${M} için g(n) = (1−b<sup>n+1</sup>)/(1−b) ⇒ g(2) = <strong>${fmtNum(g2, 4)}</strong>.</li>
            <li>n ≥ ${M} için g(n) = (b<sup>n−M+1</sup>−b<sup>n+1</sup>)/(1−b) ⇒ g(${nTest}) = <strong>${fmtNum(gLate, 5)}</strong>.</li>
          </ol>
        `,
      };
    }

    function genIirDftFft() {
      const b = pick([-0.6, -0.5, 0.5, 0.6, 0.8]);
      const kind = b > 0 ? 'Tiefpass (0 &lt; b &lt; 1)' : 'Hochpass (−1 &lt; b &lt; 0)';
      const peak = 1 / (1 - Math.abs(b));
      const trough = 1 / (1 + Math.abs(b));
      const phiDeg = (Math.atan(Math.abs(b) / Math.sqrt(1 - b * b)) * 180) / Math.PI;
      const M = pick([32, 256, 1024, 4096]);
      const dftOps = M * M;
      const fftOps = M * Math.log2(M);
      const ratio = dftOps / fftOps;
      return {
        tag: 'V12 F.24–43 • IIR DTFT &amp; Radix-2 FFT Hızlanması',
        q: `(a) h(n) = (${b})<sup>n</sup>ε(n) sisteminin DTFT filtre tipini, |H_a(f)| tepe/dip değerlerini ve maksimum faz sapmasını bulunuz. (b) Blok uzunluğu M = ${M} için doğrudan DFT ve Radix-2 FFT (M·lb M) çarpma sayılarını karşılaştırınız.`,
        sol: `
          <ol>
            <li>Tip: <strong>${kind}</strong>; Tepe 1/(1−|b|) = <strong>${fmtNum(peak, 3)}</strong>, Dip 1/(1+|b|) = <strong>${fmtNum(trough, 3)}</strong>.</li>
            <li>Maks. faz |φ_a|ₘₐₓ = arctan(|b|/√(1−b²)) = <strong>±${fmtNum(phiDeg, 2)}°</strong> (cos(2πf) = ${b} noktasında).</li>
            <li>FFT (M = ${M} = 2<sup>${Math.round(Math.log2(M))}</sup>): DFT = ${dftOps.toLocaleString('en-US')}, FFT ≈ ${fftOps.toLocaleString('en-US')} çarpma ⇒ <strong>${fmtNum(ratio, 1)}× hızlanma!</strong></li>
          </ol>
        `,
      };
    }

    const GENS = [
      { id: 'all', label: 'Karışık (11 Kalıp)', fn: () => pick([genTransform, genRcFreq, genDirac, genLaplaceRoc, genRlc, genOpampBw, genFourierSeries, genFourierRectSi, genAliasing, genDiscretePeriod, genIirDftFft])() },
      { id: 'tr', label: 's(at+b)', fn: genTransform },
      { id: 'rc', label: 'RC H(F)', fn: genRcFreq },
      { id: 'dir', label: 'Dirac', fn: genDirac },
      { id: 'roc', label: 'Eindeutig KB', fn: genLaplaceRoc },
      { id: 'rlc', label: 'RLC &amp; ξ', fn: genRlc },
      { id: 'opbw', label: 'OpAmp / BW', fn: genOpampBw },
      { id: 'fs', label: 'Fourier-Reihe', fn: genFourierSeries },
      { id: 'rectsi', label: 'rect ↔ si', fn: genFourierRectSi },
      { id: 'alias', label: 'Aliasing', fn: genAliasing },
      { id: 'dper', label: 'Ayrık Per./IIR', fn: genDiscretePeriod },
      { id: 'dftfft', label: 'DTFT &amp; FFT', fn: genIirDftFft },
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

  /* ---------- 18. TIMED 35-QUESTION ET3 LSK QUIZ (#quiz-mount, V01–V12) ---------- */
  function initQuiz() {
    const mount = document.getElementById('quiz-mount');
    if (!mount) return;

    const QUESTIONS = [
      {
        tag: 'V01 • IENT Notasyon',
        q: '1. RWTH Aachen IENT ET3 ders notasyonunda Laplace değişkeni ve birim basamak fonksiyonu nasıl gösterilir?',
        opts: [
          'Laplace değişkeni s, birim basamak u(t), giriş x(t)',
          'Laplace değişkeni p = σ + j2πf, birim basamak ε(t), giriş s(t) → çıkış g(t)',
          'Laplace değişkeni z, birim basamak θ(t), çıkış y(t)',
          'Laplace değişkeni p, birim basamak rect(t), çıkış u₁(t)',
        ],
        ans: 1,
        exp: 'RWTH IENT\'de giriş sinyali s(t) olduğu için Laplace değişkeni s değil p = σ + j2πf olarak, birim basamak ise ε(t) ile gösterilir (V01 F.13–16, V03 F.19)!',
      },
      {
        tag: 'V01 F.21 • Sinyal Dönüşümü',
        q: '2. Yamuk s₂(t) ([0,1]\'de 1; [1,2]\'de 2−t; dışında 0) için s₂(1 − t) hangi aralıkta artan rampa şeklindedir?',
        opts: [
          't ∈ [0, 1] aralığında artar, [1, 2] aralığında sabit 1\'dir',
          't ∈ [−2, −1] aralığında artar, [−1, 0] aralığında sabit 1\'dir',
          't ∈ [−1, 0] aralığında (1 + t) şeklinde artar, [0, 1] aralığında sabit 1\'dir',
          't ∈ [−1, 0] aralığında sabit 1, [0, 1] aralığında (1 − t) azalır',
        ],
        ans: 2,
        exp: 'τ = 1 − t koy: 0 ≤ 1−t ≤ 1 ⇒ t ∈ [0,1]\'de düz 1; 1 ≤ 1−t ≤ 2 ⇒ t ∈ [−1,0]\'da 2−(1−t) = 1+t artan rampa!',
      },
      {
        tag: 'V01 F.24 • 4-Bölge Faz',
        q: '3. H(F) = −1 − j√3 değerinin 4-bölge tanımına göre faz açısı φ(F) ∈ (−π, π] radyan cinsinden nedir?',
        opts: ['+π/3 (+60°)', '−π/3 (−60°)', '+2π/3 (+120°)', '−2π/3 (−120°)'],
        ans: 3,
        exp: 'Re{H} = −1 &lt; 0 ve Im{H} = −√3 &lt; 0 ⇒ 3. Bölge! arctan(√3) = π/3 verir ama Re &lt; 0 ve 3. Bölge olduğu için −π eklenir: π/3 − π = −2π/3 (−120°)!',
      },
      {
        tag: 'V01 F.30 • RC-Tiefpass',
        q: '4. RC alçak geçiren filtrede (H(F) = 1/(1 + j2πFRC)) açısal kesim frekansı 2πF = 1/(RC) noktasında |H(F)| ve φ(F) ne olur?',
        opts: ['|H| = 1/2, φ = −π/2', '|H| = 1/√2, φ = −π/4', '|H| = √2, φ = +π/4', '|H| = 1/√2, φ = −π/2'],
        ans: 1,
        exp: '2πFRC = 1 koyunca H = 1/(1 + j) ⇒ |H| = 1/√(1²+1²) = 1/√2 ≈ 0.707 ve φ = −arctan(1) = −π/4 (−45°)!',
      },
      {
        tag: 'V01 F.37 • LTI Testi',
        q: '5. Aşağıdaki sistemlerden hangisi DOĞRUSAL (linear) ama ZAMANLA DEĞİŞEN (zeitvariant) bir sistemdir?',
        opts: ['g(t) = s(t) + 5', 'g(t) = s²(t)', 'g(t) = s(2t)', 'g(t) = min{s(t), s(t−1)}'],
        ans: 2,
        exp: 's(t)+5, s²(t) ve min{...} lineer değildir. g(t)=s(2t) süperpozisyonu sağlar (lineer!), ancak zaman ölçeklemesi içerdiği için Tr{s(t−t₀)} = s(2t−t₀) ≠ s(2t−2t₀) = g(t−t₀) olur (zeitvariant)!',
      },
      {
        tag: 'V02 F.11–14 • Faltung',
        q: '6. rect(t) ile rect(t − 1/2) fonksiyonlarının konvolüsyonu (rect(t) * rect(t − 1/2)) hangi şekli verir?',
        opts: [
          '[−0.5, 1.5] üzerinde üçgen Λ(t − 0.5)',
          '[−1, 1] üzerinde üçgen Λ(t)',
          '[−1.5, 2.5] üzerinde yamuk',
          '[0, 1] üzerinde dikdörtgen rect(t − 0.5)',
        ],
        ans: 0,
        exp: 'Eşit genişlikli (genişlik=1) iki dikdörtgenin faltungu üçgen verir; merkezleri 0 ve +0.5 olduğu için sonuç t = 0.5 merkezli Λ(t − 0.5) üçgenidir (V01 F.49a)!',
      },
      {
        tag: 'V02 F.23 • Dirac Ölçekleme',
        q: '7. ∫<sub>-∞</sub><sup>∞</sup> cos(πt) · δ(−2t + 2) dt integralinin sonucu nedir?',
        opts: ['+1/2', '−1/2', '+1', '−1'],
        ans: 1,
        exp: 'δ(−2t+2) = δ(−2(t−1)) = (1/|−2|)·δ(t−1) = ½·δ(t−1). Eleme özelliğiyle t = 1 konur: ½·cos(π·1) = −1/2!',
      },
      {
        tag: 'V02 F.25–26 • Siebeigenschaft',
        q: '8. Aşağıdaki eşitliklerden hangisi YANLIŞTIR?',
        opts: [
          's(t) · δ(t − T) = s(T) · δ(t − T)',
          's(t) * δ(t − T) = s(t − T)',
          'δ(−t) = δ(t)',
          's(t) · δ(t − T) = s(t − T)',
        ],
        ans: 3,
        exp: 'Çarpma ile Faltung birbirine karıştırılamaz! Çarpmada s(t)·δ(t−T) = s(T)·δ(t−T) olur (Dirac kaybolmaz). s(t−T) faltung (*) sonucudur!',
      },
      {
        tag: 'V03 F.11–12 • Sprung/Impulsantwort',
        q: '9. Bir LTI sistemin basamak yanıtı h_ε(t) = (1 − e^(-t/(RC)))·ε(t) iken türevi alındığında neden Dirac terimi ortaya çıkmaz?',
        opts: [
          'ε(t)\'nin türevi 0 olduğu için',
          '(1 − e^(-t/(RC)))·δ(t) teriminde t = 0 anında çarpan 1 − e⁰ = 0 olduğundan Siebeigenschaft ile sıfırlandığı için',
          'Dirac darbesi integral içinde yok olduğu için',
          'RC devresi lineer olmadığı için',
        ],
        ans: 1,
        exp: 'Çarpım türevi (1/RC)e^(-t/RC)ε(t) + (1−e^(-t/RC))δ(t) verir. İkinci terimde f(0) = 1 − 1 = 0 olduğu için 0·δ(t) = 0 sadeleşir (V03 F.12)!',
      },
      {
        tag: 'V03 F.16–18 • Kausalität & BIBO',
        q: '10. İdeal Türev Alıcı (Differentiator, h(t) = δ\'(t)) için hangi ifade doğrudur?',
        opts: [
          'Hem kausal hem BIBO-stabildir',
          'Kausal değildir ama BIBO-stabildir',
          'Kausaldır ama BIBO-instabildir',
          'Ne kausal ne de lineerdir',
        ],
        ans: 2,
        exp: 'h(t) = δ\'(t) tüm t &lt; 0 için sıfır olduğundan kausaldır; ancak sınırlı ε(t) girişine sınırsız δ(t) verdiği için BIBO-instabildir (V03 F.18)!',
      },
      {
        tag: 'V03 F.21 • Kettenschaltung',
        q: '11. Arka arkaya (seri) bağlanan iki LTI sistemin dürtü yanıtları h₁(t) ve h₂(t) ise toplam Laplace transfer fonksiyonu nedir?',
        opts: ['H₁(p) + H₂(p)', 'H₁(p) * H₂(p)', 'H₁(p) · H₂(p)', 'H₁(p) / H₂(p)'],
        ans: 2,
        exp: 'Zaman alanındaki konvolüsyon h₁(t) * h₂(t), Laplace domeninde düz cebirsel çarpma H₁(p) · H₂(p) olur (V03 F.21, Eq. 2.5)!',
      },
      {
        tag: 'V04 F.6–10 • Laplace & KB',
        q: '12. Antikausal sinyal s(t) = e^(-3t)·ε(−t) işaretinin iki taraflı Laplace dönüşümü S(p) ve KB\'si nedir?',
        opts: [
          'S(p) = +1/(p + 3), KB: Re{p} &gt; −3',
          'S(p) = −1/(p + 3), KB: Re{p} &lt; −3',
          'S(p) = −1/(p − 3), KB: Re{p} &lt; +3',
          'S(p) = +1/(p − 3), KB: −3 &lt; Re{p} &lt; 3',
        ],
        ans: 1,
        exp: 'V04 F.6 (Eq. 2.9): e^(-bt)·ε(−t) ↔ −1/(p + b), KB: Re{p} &lt; −Re{b}. b = 3 için S(p) = −1/(p+3) ve Re{p} &lt; −3!',
      },
      {
        tag: 'V04 F.19–22 • Eindeutigkeit',
        q: '13. S(p) = 1/((p+1)(p+2)) = 1/(p+1) − 1/(p+2) dönüşümü için KB = {p ∈ ℂ : −2 &lt; Re{p} &lt; −1} (L/R) ise s(t) nedir?',
        opts: [
          '(e⁻ᵗ − e⁻²ᵗ)·ε(t)',
          '(−e⁻ᵗ + e⁻²ᵗ)·ε(−t)',
          '−e⁻ᵗ·ε(−t) − e⁻²ᵗ·ε(t)',
          'Böyle bir zaman sinyali yoktur (∅)',
        ],
        ans: 2,
        exp: 'Re{p} &lt; −1 terimi 1/(p+1) → −e⁻ᵗε(−t) (sol taraflı); Re{p} &gt; −2 terimi −1/(p+2) → −e⁻²ᵗε(t) (sağ taraflı)!',
      },
      {
        tag: 'V04 F.25–36 • RLC Polkreis',
        q: '14. Seri RLC devresinde L = 100 mH, C = 10 µF iken kritik sönüm (Fall II: Grenzfall, ξ = 1) için R direnci kaç Ω olmalıdır?',
        opts: ['100 Ω', '200 Ω', '50 Ω', '400 Ω'],
        ans: 1,
        exp: 'ξ = (R/2)√(C/L) = 1 ⇒ R = 2√(L/C) = 2√(0.1 / 10⁻⁵) = 2√10⁴ = 200 Ω!',
      },
      {
        tag: 'V04 F.38–44 • PBZ &amp; RLC',
        q: '15. RLC devresinde basamak yanıtı gerilimi u₂(t), devre akımı i(t) ve dürtü yanıtı h(t) arasındaki kesin ilişki hangisidir?',
        opts: [
          'i(t) = L · B · h(t)',
          'i(t) = C · du₂(t)/dt = C · B · h(t)',
          'h(t) = R · i(t) / B',
          'u₂(t) = C · h(t)',
        ],
        ans: 1,
        exp: 'Kondansatör akımı i(t) = C·du₂(t)/dt = C·B·h(t) (V04 F.44)!',
      },
      {
        tag: 'V05 F.25 • PBZ A₀ &amp; Q&gt;P',
        q: '16. Kausal bir sistemde H(p) = 3(p+1)(p+4) / ((p+2)(p+5)) verilmişse A₀ = lim<sub>p→∞</sub> H(p) kaçtır ve h(t)\'de hangi terimi doğurur?',
        opts: ['A₀ = 0, saf üstel terimler', 'A₀ = 3, zaman alanında 3·δ(t) terimi doğar', 'A₀ = 12/10, 1.2·ε(t) terimi doğar', 'A₀ = ∞ (gerçeklenemez)'],
        ans: 1,
        exp: 'Q = P = 2 olduğunda A₀ = H₀ = 3 (baş katsayılar oranı) olur ve ters Laplace alındığında H(p) içindeki A₀ sabiti zaman alanında A₀·δ(t) = 3·δ(t) üretir (V05 F.25)!',
      },
      {
        tag: 'V05 F.26–30 • Tekrarlı Kutup',
        q: '17. H(p) = 6 / (p + 4)² kausal sisteminin dürtü yanıtı h(t) nedir? (V05 F.29–30)',
        opts: ['6·e⁻⁴ᵗ·ε(t)', '6·t·e⁻⁴ᵗ·ε(t)', '3·t²·e⁻⁴ᵗ·ε(t)', '−6·t·e⁻⁴ᵗ·ε(−t)'],
        ans: 1,
        exp: 'Formelsammlung: 1/(p+α)^n ↔ t^(n−1)/(n−1)! · e^(-αt)ε(t) (Re{p}&gt;−α). n = 2, α = 4 için h(t) = 6·t·e^(-4t)·ε(t)!',
      },
      {
        tag: 'V05 F.34–39 • p-Stabilite',
        q: '18. Kayıpsız (R = 0) seri LC osilatörünün kutupları ±jω₀ üzerindedir. Bu sistem BIBO-stabil midir?',
        opts: [
          'Evet, çünkü kutuplar sağ yarı düzlemde değildir',
          'Evet, çünkü dürtü yanıtı sin(ω₀t) sınırlıdır',
          'HAYIR (Instabil!), çünkü kutuplar tam j2πf ekseni üzerindedir (σ=0 ∈ KB değildir; ω₀ ile uyarılırsa genlik ∞\'a fırlar!)',
          'Yalnızca L &gt; C ise stabildir',
        ],
        ans: 2,
        exp: 'V05 F.36: R = 0 osilatöründe iki kutup tam j2πf-ekseni üzerindedir! Bu nedenle σ=0 ekseni KB içinde değildir ve özfrekansta rezonans genliği sınırsız büyür → BIBO-instabildir!',
      },
      {
        tag: 'V06 F.19–21 • Sentez &amp; Kurzzeit-Integrator',
        q: '19. Kurzzeit-Integrator h(t) = rect(t/T₀ − ½) ⇒ H(p) = (1/p)(1 − e<sup>-pT₀</sup>) için p = 0 noktasındaki kutup hakkında hangisi doğrudur?',
        opts: [
          'p = 0 kutbu sistemi BIBO-instabil yapar',
          '1 − e<sup>-pT₀</sup> payında p = 0 aynı zamanda bir sıfır noktası olduğu için p=0 kutbunu sadeleştirir; sistem BIBO-stabildir!',
          'p = 0\'da çift kutup vardır',
          'Sistem antinedenseldir',
        ],
        ans: 1,
        exp: 'V06 F.21: p = 0\'daki kutup ile 1 − e<sup>-pT₀</sup>\'ın p = 0\'daki sıfırı birbirini iptal eder (lim<sub>p→0</sub> H(p) = T₀ sonludur!). Zaten ∫₀<sup>T₀</sup> |1| dt = T₀ &lt; ∞ olduğu için BIBO-stabildir!',
      },
      {
        tag: 'V06 F.24–29 • OpAmp Devreleri',
        q: '20. İdeal OpAmp devresinde girişte R = 10 kΩ, geri besleme kolunda C = 1 µF kondansatör varsa H(p) ve h(t) nedir? (V06 F.27)',
        opts: [
          'H(p) = +1/(pRC), h(t) = +100·ε(t)',
          'H(p) = −1/(pRC), h(t) = −100·ε(t) (OpAmp-Integrator)',
          'H(p) = −pRC, h(t) = −0.01·δ\'(t) (OpAmp-Differentiator)',
          'H(p) = −R/C',
        ],
        ans: 1,
        exp: 'Eviren yapıda H(p) = −Z_fb/Z_in = −(1/(pC))/R = −1/(pRC). RC = 10⁴·10⁻⁶ = 0,01 s ⇒ 1/(RC) = 100 ⇒ h(t) = −100·ε(t)!',
      },
      {
        tag: 'V06 F.30–32 • Butterworth',
        q: '21. Kesim frekansı ω_g olan 2. derece (P = 2) kausale Butterworth alçak geçiren RLC filtresi için direnç şartı ve kutup açıları nedir?',
        opts: [
          'R = √(2L/C) (ξ = 1/√2), kutuplar negatif reel eksenle ±45° yapar',
          'R = 2√(L/C) (ξ = 1), kutuplar 0°\'da çakışıktır',
          'R = √(L/C), kutuplar ±60°\'tadır',
          'R = 0, kutuplar ±90°\'tadır',
        ],
        ans: 0,
        exp: 'V06 F.31: P = 2 için H(p) = ω_g² / (p² + √2·ω_g·p + ω_g²); R/L = √2·ω_g = √(2/(LC)) ⇒ R = √(2L/C) ve kutuplar −ω_g e<sup>±jπ/4</sup> (±45°)!',
      },
      {
        tag: 'V06 F.42 / V07 F.6 • Fourier-Reihen',
        q: '22. Reel bir periyodik sinyalin Fourier serisi katsayısı S_p(1) = 3 − j2 ise k = 1 harmoniğinin kosinüs ve sinüs formu (a₁ cos(2πFt) + b₁ sin(2πFt)) nedir?',
        opts: [
          '6·cos(2πFt) − 4·sin(2πFt)',
          '6·cos(2πFt) + 4·sin(2πFt)',
          '3·cos(2πFt) + 2·sin(2πFt)',
          '3·cos(2πFt) − 2·sin(2πFt)',
        ],
        ans: 1,
        exp: 'V06 F.42 (Eq. 2.14): 2[Re{S_p(k)}cos(2πkFt) − Im{S_p(k)}sin(2πkFt)]. Burada Re = 3, Im = −2 ⇒ 2[3 cos − (−2) sin] = 6 cos(2πFt) + 4 sin(2πFt)!',
      },
      {
        tag: 'V06 F.49–55 • Parseval &amp; Gibbs',
        q: '23. Süreksizliği olan bir kare dalganın sonlu N harmonikli Fourier toplamında (N → ∞ iken) hangi durum gerçekleşir?',
        opts: [
          'Hem hata gücü L<sub>e,N</sub> hem de sıçrama kenarındaki Gibbs aşım genliği 0\'a gider',
          'Hata gücü L<sub>e,N</sub> → 0 olur ama sıçrama kenarındaki Gibbs aşım genliği (~%8.95) SABİT kalır!',
          'Gibbs aşımı yok olur ama hata gücü sonsuza gider',
          'Parseval teoremi geçersizdir',
        ],
        ans: 1,
        exp: 'V06 F.52–55: Gibbs fenomeni gereği kare enerji sınırlı olsa bile süreksizlikte yaklaşık %8.95 aşırı aşım genliği N büyüdükçe küçülmez, sadece kenara sıkışır; ancak toplam hata gücü L<sub>e,N</sub> sıfıra yakınsar!',
      },
      {
        tag: 'V08 F.24–31 • rect↔si &amp; sin/cos',
        q: '24. s(t) = rect(t / 4) ∘─● S(f) dönüşümünde tepe S(0) ve ilk sıfır geçiş frekansı, ayrıca sin(2πFt) spektrumu nedir?',
        opts: [
          'S(0) = 4, ilk sıfır f = ±0.25 Hz; sin(2πFt) ∘─● (j/2)[δ(f+F) − δ(f−F)]',
          'S(0) = 1/4, ilk sıfır f = ±4 Hz; sin(2πFt) ∘─● (1/2)[δ(f+F) + δ(f−F)]',
          'S(0) = 4, ilk sıfır f = ±4 Hz; sin(2πFt) ∘─● (j/2)[δ(f−F) − δ(f+F)]',
          'S(0) = 1, ilk sıfır f = ±0.5 Hz; sin(2πFt) ∘─● δ(f−F)',
        ],
        ans: 0,
        exp: 'rect(t/4) ∘─● 4·si(4πf) (Eq. 3.78): tepe |T|=4, ilk sıfır 4f = ±1 ⇒ f = ±0.25 Hz! Ve Eq. 3.89: sin(2πFt) ∘─● (j/2)[δ(f+F) − δ(f−F)] (+j/2 solda −F\'de, −j/2 sağda +F\'de)!',
      },
      {
        tag: 'V08 F.33–39 • Şa &amp; Basamak',
        q: '25. T aralıklı Dirac tarağı ∑<sub>n=−∞</sub>^∞ δ(t − nT) ve birim basamak ε(t) için doğru Fourier dönüşümleri hangileridir?',
        opts: [
          'T·∑ δ(f − kT) ve 1/(j2πf)',
          '(1/T)·∑ δ(f − k/T) ve 1/(j2πf) + ½·δ(f)',
          '∑ δ(f − k/T) ve 1/(j2πf) − ½·δ(f)',
          '(1/T)·∑ δ(f − kT) ve δ(f)',
        ],
        ans: 1,
        exp: 'V08 F.36 (Eq. 3.96): ∑δ(t−nT) ∘─● (1/T)∑δ(f−k/T)! Ve V08 F.39 (Eq. 3.99): ε(t) türevlenince DC kaybolduğu için S_ε(f) = 1/(j2πf) + c·δ(f) (standart c = ½)!',
      },
      {
        tag: 'V09 F.16, 21 • İntegrasyon Teoremi',
        q: '26. Fourier İntegrasyon Teoremi (∫<sub>-∞</sub>^t s(τ)dτ ∘─● S(f)/(j2πf) + ½S(0)δ(f)) hakkında hangi uyarı KRİTİKTİR? (V09 F.21)',
        opts: [
          's(t) sadece kausal olmalıdır',
          'S(0) mutlaka 0 olmalıdır',
          'S(f) spektrumunun f = 0 noktasında Dirac darbesi içermesi YASAKTIR!',
          'Eşitlikte ½ yerine 2π çarpanı yazılır',
        ],
        ans: 2,
        exp: 'V09 F.21 uyarısı: S(f) içinde f=0 noktasında δ(f) varsa S(f)·[½δ(f)] çarpımından δ(f)·δ(f) tanımsızlığı doğar; bu nedenle "Kein Diracimpuls bei f=0 in S(f) erlaubt!" şarttır!',
      },
      {
        tag: 'V09 F.32–35 • Hilbert &amp; Analitik Sinyal',
        q: '27. Hilbert Allpass filtresi h(t) = 1/(πt) sisteminin frekans yanıtı H(f) ve cos(2πFt) * 1/(πt) çıkışı nedir?',
        opts: [
          'H(f) = −j·sgn(f), |H(f)| = 1; çıkış = sin(2πFt)',
          'H(f) = +j·sgn(f), |H(f)| = 1; çıkış = −cos(2πFt)',
          'H(f) = 1/(j2πf); çıkış = (1/(2πF))sin(2πFt)',
          'H(f) = ε(f); çıkış = ½cos(2πFt)',
        ],
        ans: 0,
        exp: 'V09 F.34–35 (Eq. 3.112): H(f) = −j·sgn(f) her frekansta |H(f)| = 1 verir ve f>0 bileşenini −π/2, f<0 bileşenini +π/2 döndürür ⇒ cos(2πFt) * 1/(πt) = sin(2πFt)!',
      },
      {
        tag: 'V09 F.41–45 • STFT &amp; Gabor',
        q: '28. Kısa Zamanlı Fourier Dönüşümünde (STFT) Gauß penceresi (Gabor dönüşümü, w(τ) = e^(−π(τ/T₀)²)) hakkında hangisi DOĞRUDUR?',
        opts: [
          'En dar zaman desteğine sahiptir ve yan lobları en yüksektir',
          'Sıfırı ve yan lobu yoktur; ancak ∑ w(τ−nT) = c şartını sağlamadığı için ayrık STFT kesitlerinden TAM GERİ ÇATILAMAZ!',
          'Raised Cosine (Hann) penceresiyle aynıdır',
          'T₀ büyüdükçe zaman çözünürlüğü artar, frekans çözünürlüğü düşer',
        ],
        ans: 1,
        exp: 'V09 F.42–43: Gauß penceresi sonsuz desteklidir, yan lob üretmez, fakat ∑ w(τ−nT) sabit olmadığı için mükemmel geri çatma mümkün değildir (Hann/Rect ise geri çatılabilir!).',
      },
      {
        tag: 'V10 F.21 • Allpass PN-Bode',
        q: '29. H(p) = (p − a)/(p + a) (a &gt; 0) Allpass sisteminin |H(f)| genliği ve pozitif frekanslardaki fazı φ(f) (f &gt; 0) nasıldır?',
        opts: [
          '|H(f)| = 1/(1+(2πf/a)²), φ(f) = −arctan(2πf/a)',
          '|H(f)| ≡ 1 (0 dB); φ(f) = +π − 2·arctan(2πf/a) (f=0⁺ da +π → f→∞ da 0)',
          '|H(f)| ≡ a; φ(f) = −π/2 sabit',
          '|H(f)| = 2πf/a; φ(f) = +π/2',
        ],
        ans: 1,
        exp: 'V10 F.21: j2πf ile +a ve −a simetrik olduğu için vektör boyları eşittir (|H(f)| = 1). Pay vektörü 2. bölgede (π−arctan) ve payda 1. bölgede (+arctan) ⇒ φ = π − 2arctan(2πf/a)!',
      },
      {
        tag: 'V10 F.34–40 • Aliasing &amp; F₁ = R/2',
        q: '30. s(t) = cos(3πt/(2T)) sinyali R = 1/T hızıyla örneklenip f_g = R/2 kesimli ideal Alçak Geçirenden geçiriliyor. Çıkış sinyali ve F₁ = R/2 sınırı hakkında hangisi doğrudur?',
        opts: [
          'Aliasing nedeniyle s̃(t) = cos(πt/(2T)) (F̃₁ = 1/(4T)) çıkar; tam F₁ = R/2 içinse cos(πRt+φ) genliği cos(φ) ile bozulur!',
          'Hatasız cos(3πt/(2T)) geri çatılır; F₁ = R/2 her fazda mükemmel çalışır',
          'F̃₁ = 3/(4T) kalır ve faz −φ döner',
          'Sadece DC bileşeni 1 kalır',
        ],
        ans: 0,
        exp: 'V10 F.34 & F.40: F₁ = 3/(4T) &gt; 1/(2T) olduğu için alias frekansı F̃₁ = R − F₁ = 1/(4T) (cos(πt/(2T))) olur! Ve tam F₁ = R/2 iken örnekler (−1)ⁿcos(φ) olduğundan faz kaybolur, φ=90° iken tüm örnekler 0 olur!',
      },
      {
        tag: 'V10 F.42–43 • Örnekleme Sistem Özelliği',
        q: '31. İdeal örnekleme bloğunun (s_a(t) = s(t)·∑δ(t−nT)) tek başına sistem özelliği ile "TP – Örnekleme – TP" (R ≥ 2f_g) zincirinin özelliği arasındaki fark nedir?',
        opts: [
          'Her ikisi de tam LTI sistemdir',
          'İdeal örnekleme lineer değildir; sadece TP eklenince lineer olur',
          'İdeal örnekleme tek başına lineer ama ZEİTVARİANT\'tır; aliasing yoksa TP–Örnekleme–TP zinciri toplamda LTI davranır!',
          'Her ikisi de ne lineer ne zamanla değişmezdir',
        ],
        ans: 2,
        exp: 'V10 F.43: "Operation der idealen Abtastung allein: Linear, aber zeitvariant"! Ancak R ≥ 2f_g şartı sağlandığında Tiefpass–Abtastung–Tiefpass zinciri ideal f_g alçak geçiren gibi tam LTI davranır.',
      },
      {
        tag: 'V11 F.34–36 • Ayrık Periyodiklik',
        q: '32. Aşağıdaki zaman ayrık sinyallerden hangisi PERİYODİK DEĞİLDİR (yani hiçbir N ∈ ℕ⁺ için s(n+N) = s(n) sağlamaz)?',
        opts: [
          's(n) = cos((π/4)·n) (N = 8)',
          's(n) = cos((3π/5)·n) (N = 10)',
          's(n) = e^(j·2π·(3/7)·n) (N = 7)',
          's(n) = cos(n)',
        ],
        ans: 3,
        exp: 'V11 F.34–36: Ayrık sinüzoidler yalnızca F/R ∈ ℚ iken periyodiktir! cos(n) = cos(2π·(1/(2π))·n) ifadesinde 1/(2π) ∉ ℚ (irrasyonel!) olduğu için cos(n) ASLA periyodik değildir!',
      },
      {
        tag: 'V11 F.41–45 • V12 F.24–27 • IIR &amp; DTFT',
        q: '33. g(n) = s(n) + b·g(n−1) (|b| &lt; 1) 1. derece IIR filtresinde 0 &lt; b &lt; 1 iken sistem nasıl davranır ve b yerine −b alınırsa ne değişir?',
        opts: [
          'b&gt;0 Hochpass, −b alınınca FIR olur',
          '0&lt;b&lt;1 iken ayrık Tiefpass\'tır; −b alınınca h(n) (−1)ⁿ ile çarpılır ve H_a(f) tam f = ½ kadar kayarak HOCHPASS olur!',
          'b&lt;0 olunca sistem kararsız (instabil) olur',
          'H_a(f) her b için tüm frekanslarda sabit 1 kalır',
        ],
        ans: 1,
        exp: 'V12 F.25–27: h(n)=bⁿε(n) için H_a(f)=1/(1−be^(-j2πf)). 0&lt;b&lt;1 f=0\'da tepe (1/(1−b)) yapan Tiefpass; −1&lt;b&lt;0 ise e<sup>jπn</sup>h(n) nedeniyle H<sub>HP</sub>(f) = H<sub>TP</sub>(f−½) olur ve f=±½\'de tepe yapan Hochpass\'a dönüşür!',
      },
      {
        tag: 'V12 F.35–38 • DFT &amp; Zero-Padding',
        q: '34. 2N₁ + 1 adet birden oluşan (ör. N₁=2 için 5 örnekli) ayrık darbenin M = 10, 20, 40 uzunluklu DFT\'sinde (Zero-Padding) ne gerçekleşir?',
        opts: [
          'S_d(0) = M olur ve ana lob daralır',
          'Zaman alanında örtüşme oluşup spektrum bozulur',
          'Tepe S_d(0) = 2N₁ + 1 (=5) değişmez; sürekli zarf sabit kalırken frekans örnekleri S_d(k) yalnızca daha sık aralıklarla örneklenir!',
          'DFT katsayıları tamamen sıfırlanır',
        ],
        ans: 2,
        exp: 'V12 F.36–37: S_d(k) = sin(2πk(N₁+½)/M)/sin(kπ/M) ve S_d(0) = 2N₁+1! M\'i sıfır ekleyerek (Zero-Padding: M=10→20→40) büyütmek sadece frekans ızgarasını sıklaştırır, zarfı daraltmaz!',
      },
      {
        tag: 'V12 F.40–43 • Radix-2 FFT Hızlanması',
        q: '35. M = 2^L blok uzunluğunda Cooley–Tukey Radix-2 FFT algoritması nasıl hız kazanır ve M = 4096 için çarpma tasarruf çarpanı nedir?',
        opts: [
          'Çift/tek Polyphasen ayrışımı + W<sub>M/2</sub> periyodikliği tekrarı ile M² → M·lb(M); M=4096 için ≈ 341,3× hızlıdır!',
          'Frekans örneklerinin yarısını atarak M → M/2 yapar; hızlanma daima 2×\'tir',
          'Sadece M asal sayı iken çalışır; M=4096\'da M³ işlem yapar',
          'İntegral sınırlarını değiştirerek çarpma sayısını M·ln(M) yapar; hızlanma 12×\'tir',
        ],
        ans: 0,
        exp: 'V12 F.40–43 (Eq. 4.47–49): s_d(2n) ve s_d(2n+1) alt dizilerinin M/2 periyodikliği tekrar kullanılarak karmaşıklık M²\'den M(1+lb M) ≈ M·lb(M)\'ye düşer! M=4096=2¹² için 4096² / (4096·12) = 4096/12 ≈ 341,3× hızlanma sağlar!',
      },
    ];

    let answers = {};
    let showWrongOnly = false;
    let secLeft = 50 * 60;
    let timerId = null;

    function fmtClock(s) {
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    }

    mount.innerHTML = `
      <div class="controls-row" style="justify-content:space-between;background:var(--surface-alt);padding:12px 15px;border-radius:10px;border:1px solid var(--border)">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          <span style="font-family:var(--font-mono);font-size:18px;font-weight:800;color:var(--rwth-blue)" id="qTimer">50:00</span>
          <button type="button" class="btn primary" id="qTimerBtn">▶ Süreyi Başlat</button>
          <span style="font-weight:800;font-size:15px" id="qScore">Puan: 0 / 35 (Cevaplanan: 0)</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn" id="qWrongFilter">Sadece Yanlışları Göster</button>
          <button type="button" class="btn" id="qReset">↺ Sınavı Sıfırla</button>
        </div>
      </div>
      <div id="qList" style="margin-top:14px"></div>
    `;

    const timerEl = document.getElementById('qTimer');
    const timerBtn = document.getElementById('qTimerBtn');
    const scoreEl = document.getElementById('qScore');
    const wrongBtn = document.getElementById('qWrongFilter');
    const resetBtn = document.getElementById('qReset');
    const listEl = document.getElementById('qList');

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
      secLeft = 50 * 60;
      timerBtn.textContent = '▶ Süreyi Başlat';
      updateTimerUI();
      renderQuiz();
    });

    function renderQuiz() {
      const answeredKeys = Object.keys(answers);
      const correctCount = answeredKeys.filter((k) => answers[k] === QUESTIONS[k].ans).length;
      scoreEl.textContent = `Puan: ${correctCount} / ${QUESTIONS.length} (Cevaplanan: ${answeredKeys.length})`;

      const rows = QUESTIONS.map((item, qi) => ({ item, qi })).filter(({ item, qi }) => {
        if (!showWrongOnly) return true;
        return answers[qi] !== undefined && answers[qi] !== item.ans;
      });

      if (!rows.length) {
        listEl.innerHTML = '<div class="callout success">Şu ana kadar yanlış cevapladığın bir soru yok! Harika gidiyorsun.</div>';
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
      console.error(`[ET3] ${name} init error:`, e);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    safeInit('mountSections', mountSections);
    safeInit('initChrome', initChrome);
    safeInit('initSteppers', initSteppers);
    safeInit('initDeTooltips', initDeTooltips);
    safeInit('initCasio', initCasio);
    safeInit('initDetector', initDetector);
    safeInit('initGlossaryAndFlashcards', initGlossaryAndFlashcards);
    safeInit('initLabSigTransform', initLabSigTransform);
    safeInit('initLabRcExplorer', initLabRcExplorer);
    safeInit('initLabConvolution', initLabConvolution);
    safeInit('initLabLaplaceRoc', initLabLaplaceRoc);
    safeInit('initLabRlcSim', initLabRlcSim);
    safeInit('initLabOpampButterworth', initLabOpampButterworth);
    safeInit('initLabFourierGibbs', initLabFourierGibbs);
    safeInit('initLabFourierRectSi', initLabFourierRectSi);
    safeInit('initLabStftHilbert', initLabStftHilbert);
    safeInit('initLabSamplingAliasing', initLabSamplingAliasing);
    safeInit('initLabIirDftFft', initLabIirDftFft);
    safeInit('initPracticeGenerator', initPracticeGenerator);
    safeInit('initQuiz', initQuiz);
    safeInit('applyHashRoute', applyHashRoute);
    window.addEventListener('hashchange', applyHashRoute);
  });
})();
