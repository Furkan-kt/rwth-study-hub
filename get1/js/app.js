(function () {
  'use strict';

  /* ---------- 1. MOUNT ALL SECTIONS ---------- */
  function mountSections() {
    if (!window.SECTIONS) return;
    Object.keys(window.SECTIONS).forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const raw = window.SECTIONS[id];
        el.innerHTML = (window.RWTHMath && typeof window.RWTHMath.convertHtml === 'function')
          ? window.RWTHMath.convertHtml(raw)
          : raw;
      }
    });
  }

  /* ---------- 2. KATEX MATH RENDERING ---------- */
  function renderMath(target) {
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(target || document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: false
      });
    }
  }

  /* ---------- 3. NAVIGATION, PROGRESS, THEME & SEARCH ---------- */
  const STORAGE_DONE = 'rwth_get1_lsk_done_v1';
  const STORAGE_THEME = 'rwth_hub_theme_v1';
  const STORAGE_SIDEBAR = 'rwth_sidebar_collapsed_v1';
  function safeGet(k, fb) { try { return localStorage.getItem(k) || fb; } catch (e) { return fb; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeJsonParse(raw, fb) { try { const p = JSON.parse(raw); return p === null || p === undefined ? fb : p; } catch (e) { return fb; } }
  function normTr(s) {
    if (window.RWTHHub && typeof window.RWTHHub.normTr === 'function') return window.RWTHHub.normTr(s);
    return String(s || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }
  const _savedDone = safeJsonParse(safeGet(STORAGE_DONE, '[]'), []);
  let doneSet = new Set(Array.isArray(_savedDone) ? _savedDone : []);
  const themeRedrawHooks = [];

  function updateProgressUI() {
    const navItems = document.querySelectorAll('.nav-item[data-sec]');
    const total = navItems.length;
    let count = 0;
    navItems.forEach((btn) => {
      const id = btn.dataset.sec;
      const isDone = doneSet.has(id);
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

  window.goSec = function (id, anchorId) {
    document.querySelectorAll('.section-view').forEach((s) => s.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
    const sec = document.getElementById(id);
    const nav = document.querySelector(`.nav-item[data-sec="${id}"]`);
    if (sec) {
      sec.classList.add('active');
      renderMath(sec);
    }
    if (nav) nav.classList.add('active');
    const sb = document.getElementById('sidebar');
    if (sb) sb.classList.remove('open');
    if (anchorId) {
      setTimeout(() => {
        const anchor = document.getElementById(anchorId);
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
    // Nav clicks
    document.querySelectorAll('.nav-item[data-sec]').forEach((btn) => {
      btn.addEventListener('click', () => window.goSec(btn.dataset.sec));
    });
    // Done toggles
    document.body.addEventListener('click', (e) => {
      const t = e.target.closest('.done-toggle[data-done]');
      if (!t) return;
      const id = t.dataset.done;
      if (doneSet.has(id)) doneSet.delete(id);
      else doneSet.add(id);
      safeSet(STORAGE_DONE, JSON.stringify([...doneSet]));
      updateProgressUI();
    });
    // Desktop & Mobile sidebar controls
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
    // Theme toggle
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
        themeRedrawHooks.forEach((fn) => { try { fn(); } catch (e) {} });
      });
    }
    // Sidebar search (searches nav titles + section text with Turkish-safe İ/I normalization!)
    const search = document.getElementById('navSearch');
    if (search) {
      search.addEventListener('input', () => {
        const q = normTr(search.value.trim());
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
      if (!ev || ev.key !== STORAGE_THEME) return;
      const nextDark = ev.newValue === 'dark';
      document.documentElement.classList.toggle('dark', nextDark);
      document.body.classList.toggle('dark', nextDark);
      syncThemeBtn();
      themeRedrawHooks.forEach((fn) => { try { fn(); } catch (e) {} });
    });
    updateProgressUI();
  }

  /* ---------- 4. CASIO FX-991ES PLUS 2ND ED. SIMULATOR ---------- */
  function initCasio() {
    const scList = document.getElementById('casioScenarios');
    if (!scList || !window.CASIO_SCENARIOS) return;

    let curScIdx = 0;
    let curStepIdx = 0;
    let playTimer = null;

    const inds = ['S', 'A', 'D', 'R', 'CMPLX', 'MAT', 'VCT', 'MATH'];

    function stopPlay() {
      if (playTimer) { clearInterval(playTimer); playTimer = null; }
      const pb = document.getElementById('casioPlay');
      if (pb) pb.textContent = '▶ Otomatik Oynat';
    }

    function renderCasio() {
      const sc = window.CASIO_SCENARIOS[curScIdx];
      const st = sc.steps[curStepIdx];
      document.getElementById('casioTitle').textContent = sc.title;
      document.getElementById('casioDesc').textContent = sc.desc;

      // Update scenario pills
      scList.querySelectorAll('.scenario-btn').forEach((b, i) => b.classList.toggle('active', i === curScIdx));

      // Update step pills
      const pillsEl = document.getElementById('casioPills');
      pillsEl.innerHTML = sc.steps.map((s, i) =>
        `<button class="step-pill ${i === curStepIdx ? 'current' : i < curStepIdx ? 'done' : ''}" data-st="${i}">${i + 1}. ${s.k}</button>`
      ).join('');
      pillsEl.querySelectorAll('.step-pill').forEach((b) => {
        b.addEventListener('click', () => { stopPlay(); curStepIdx = +b.dataset.st; renderCasio(); });
      });

      // LCD
      inds.forEach((ind) => {
        const el = document.getElementById(`ind-${ind}`);
        if (el) el.classList.toggle('on', st.inds.includes(ind));
      });
      document.getElementById('lcdExpr').textContent = st.expr || ' ';
      document.getElementById('lcdRes').textContent = st.res || ' ';

      // Explanation
      document.getElementById('casioStepTitle').textContent = `Adım ${curStepIdx + 1} / ${sc.steps.length}: ${st.title}`;
      document.getElementById('casioStepText').textContent = st.text;

      // Highlight physical key
      document.querySelectorAll('#casioBody .ckey').forEach((k) => {
        k.classList.toggle('highlight', k.dataset.k === st.k);
      });
    }

    scList.innerHTML = window.CASIO_SCENARIOS.map((sc, i) =>
      `<button class="scenario-btn ${i === 0 ? 'active' : ''}" data-sc="${i}">${sc.label}</button>`
    ).join('');
    scList.querySelectorAll('.scenario-btn').forEach((b) => {
      b.addEventListener('click', () => { stopPlay(); curScIdx = +b.dataset.sc; curStepIdx = 0; renderCasio(); });
    });

    document.getElementById('casioPrev').addEventListener('click', () => {
      stopPlay();
      if (curStepIdx > 0) curStepIdx--;
      renderCasio();
    });
    document.getElementById('casioNext').addEventListener('click', () => {
      stopPlay();
      const max = window.CASIO_SCENARIOS[curScIdx].steps.length - 1;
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
        const max = window.CASIO_SCENARIOS[curScIdx].steps.length - 1;
        if (curStepIdx < max) { curStepIdx++; renderCasio(); }
        else { stopPlay(); }
      }, 1500);
    });

    // Clicking physical keys advances if user clicked the highlighted key!
    document.querySelectorAll('#casioBody .ckey').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = window.CASIO_SCENARIOS[curScIdx];
        if (btn.dataset.k === sc.steps[curStepIdx].k && curStepIdx < sc.steps.length - 1) {
          curStepIdx++;
          renderCasio();
        }
      });
    });

    renderCasio();
  }

  /* ---------- 5. INTERACTIVE GAUSS PLANE PLAYGROUND ---------- */
  function initGaussPlane() {
    const canvas = document.getElementById('gaussCanvas');
    const sx = document.getElementById('cxSlider');
    const sy = document.getElementById('cySlider');
    const info = document.getElementById('gaussInfo');
    if (!canvas || !sx || !sy) return;
    const ctx = canvas.getContext('2d');

    function draw() {
      const x = parseFloat(sx.value);
      const y = parseFloat(sy.value);
      document.getElementById('cxVal').textContent = x.toFixed(1);
      document.getElementById('cyVal').textContent = y.toFixed(1);

      const W = canvas.width, H = canvas.height;
      const cx = W / 2, cy = H / 2, sc = 31;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = isDark ? '#1e293b' : '#e2e8f0'; ctx.lineWidth = 1;
      for (let i = -5; i <= 5; i++) {
        ctx.beginPath(); ctx.moveTo(cx + i * sc, 15); ctx.lineTo(cx + i * sc, H - 15); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(15, cy - i * sc); ctx.lineTo(W - 15, cy - i * sc); ctx.stroke();
      }
      // Quadrant tints
      ctx.fillStyle = isDark ? 'rgba(59,130,246,0.08)' : 'rgba(0,84,159,0.04)'; ctx.fillRect(cx, 15, cx - 15, cy - 15);
      ctx.fillStyle = isDark ? 'rgba(245,158,11,0.09)' : 'rgba(217,119,6,0.05)'; ctx.fillRect(15, 15, cx - 15, cy - 15);
      ctx.fillStyle = isDark ? 'rgba(248,113,113,0.09)' : 'rgba(220,38,38,0.05)'; ctx.fillRect(15, cy, cx - 15, cy - 15);
      ctx.fillStyle = isDark ? 'rgba(74,222,128,0.08)' : 'rgba(21,128,61,0.04)'; ctx.fillRect(cx, cy, cx - 15, cy - 15);

      // Axes
      ctx.strokeStyle = isDark ? '#94a3b8' : '#334155'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(15, cy); ctx.lineTo(W - 15, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, H - 15); ctx.lineTo(cx, 15); ctx.stroke();
      ctx.fillStyle = isDark ? '#cbd5e1' : '#475569'; ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText('Re{z}', W - 46, cy - 8);
      ctx.fillText('j·Im{z}', cx + 8, 24);
      ctx.fillStyle = isDark ? '#94a3b8' : '#94a3b8'; ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText('Q1', W - 38, 34); ctx.fillText('Q2 (+180°)', 22, 34);
      ctx.fillText('Q3 (−180°)', 22, H - 22); ctx.fillText('Q4', W - 38, H - 22);

      const px = cx + x * sc, py = cy - y * sc;
      const pyConj = cy + y * sc;
      const r = Math.hypot(x, y);
      const alphaDeg = Math.atan2(y, x) * 180 / Math.PI;

      // Dashed projections
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = isDark ? '#64748b' : '#94a3b8'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, cy); ctx.moveTo(px, py); ctx.lineTo(cx, py); ctx.stroke();
      // Conjugate vector z*
      ctx.strokeStyle = isDark ? '#94a3b8' : '#64748b'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, pyConj); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'; ctx.beginPath(); ctx.arc(px, pyConj, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = 'bold 11px JetBrains Mono, monospace';
      ctx.fillText('z*', px + 7, pyConj + 4);

      // Angle arc
      if (r > 0.1) {
        ctx.strokeStyle = isDark ? '#fbbf24' : '#d97706'; ctx.lineWidth = 2;
        ctx.beginPath();
        const startA = 0;
        const endA = -Math.atan2(y, x);
        ctx.arc(cx, cy, Math.min(34, r * sc * 0.55), startA, endA, y > 0);
        ctx.stroke();
      }

      // Vector z
      ctx.strokeStyle = isDark ? '#60a5fa' : '#00549f'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = isDark ? '#60a5fa' : '#00549f'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = isDark ? '#93c5fd' : '#003a70'; ctx.font = 'bold 12px JetBrains Mono, monospace';
      ctx.fillText(`z`, px + 8, py - 6);

      // Quadrant explanation
      let qName = 'Eksen Üzerinde', qRule = 'Özel durum (x=0 veya y=0)';
      if (x > 0 && y > 0) { qName = '1. Bölge (Q1: x>0, y>0)'; qRule = 'α = tan⁻¹(y/x) — Düzeltme YOK!'; }
      else if (x < 0 && y > 0) { qName = '2. Bölge (Q2: x<0, y>0)'; qRule = `α = tan⁻¹(y/x) + 180° = ${(Math.atan(y/x)*180/Math.PI).toFixed(2)}° + 180° = ${alphaDeg.toFixed(2)}°!`; }
      else if (x < 0 && y < 0) { qName = '3. Bölge (Q3: x<0, y<0)'; qRule = `α = tan⁻¹(y/x) − 180° = ${(Math.atan(y/x)*180/Math.PI).toFixed(2)}° − 180° = ${alphaDeg.toFixed(2)}°!`; }
      else if (x > 0 && y < 0) { qName = '4. Bölge (Q4: x>0, y<0)'; qRule = 'α = tan⁻¹(y/x) — Düzeltme YOK!'; }
      else if (x === 0 && y > 0) { qName = 'Pozitif Sanal Eksen'; qRule = 'x=0 ⇒ tan⁻¹ tanımsız! Doğrudan α = +90° (e^(j90°)=j)'; }
      else if (x === 0 && y < 0) { qName = 'Negatif Sanal Eksen'; qRule = 'x=0 ⇒ tan⁻¹ tanımsız! Doğrudan α = −90° (e^(-j90°)=−j)'; }
      else if (y === 0 && x < 0) { qName = 'Negatif Reel Eksen'; qRule = 'Doğrudan α = 180° (e^(jπ)=−1)'; }

      const signY = y >= 0 ? '+' : '−';
      const signYc = y >= 0 ? '−' : '+';
      info.innerHTML = `
        <h4 style="margin-top:0">Canlı Dönüşüm Sonuçları</h4>
        <p><strong>Kartezyen:</strong> <code>z = ${x.toFixed(1)} ${signY} ${Math.abs(y).toFixed(1)}j</code><br>
        <strong>Eşlenik:</strong> <code>z* = ${x.toFixed(1)} ${signYc} ${Math.abs(y).toFixed(1)}j</code></p>
        <p><strong>Betrag (Genlik):</strong> <code>r = √(${x}² + ${y}²) = ${r.toFixed(3)}</code><br>
        <strong>Faz (Açı):</strong> <code>α = ${alphaDeg.toFixed(2)}°</code> (<code>${(alphaDeg*Math.PI/180).toFixed(3)} rad</code>)<br>
        <strong>Polar Form:</strong> <code>z = ${r.toFixed(2)} · e^(j${alphaDeg.toFixed(2)}°)</code></p>
        <div class="callout ${x < 0 ? 'danger' : 'success'}" style="margin:8px 0 0">
          <div class="callout-title">${qName}</div>
          <div style="font-size:13px">${qRule}</div>
        </div>
      `;
    }

    window.setComplex = function (nx, ny) { sx.value = nx; sy.value = ny; draw(); };
    sx.addEventListener('input', draw);
    sy.addEventListener('input', draw);
    themeRedrawHooks.push(draw);
    draw();
  }

  /* ---------- 6. ROTATING PHASOR & 3-PHASE ANIMATION (FOLIE 27) ---------- */
  function initPhasor() {
    const canvas = document.getElementById('phasorCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const phiSlider = document.getElementById('phasorPhi');
    const chk3 = document.getElementById('phasor3Phase');
    const toggleBtn = document.getElementById('phasorToggle');
    let running = true;
    let angle = 0;
    let rafId = null;

    function startLoop() {
      if (rafId === null && running) rafId = requestAnimationFrame(frame);
    }

    toggleBtn.addEventListener('click', () => {
      running = !running;
      toggleBtn.textContent = running ? 'Durdur / Başlat' : '▶ Devam Et';
      if (running) startLoop();
      else if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    });
    phiSlider.addEventListener('input', () => {
      document.getElementById('phasorPhiVal').textContent = `${phiSlider.value}°`;
      if (!running) drawFrame();
    });
    chk3.addEventListener('change', () => { if (!running) drawFrame(); });

    function drawFrame() {
      const W = canvas.width, H = canvas.height;
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, W, H);
      const cx = 115, cy = H / 2, R = 74;
      const waveX0 = 235, waveW = 405;
      const phi0 = (parseFloat(phiSlider.value) * Math.PI) / 180;
      const phases = chk3.checked
        ? [{ off: 0, col: isDark ? '#60a5fa' : '#00549f', lbl: 'L1' }, { off: -2 * Math.PI / 3, col: isDark ? '#4ade80' : '#15803d', lbl: 'L2 (−120°)' }, { off: 2 * Math.PI / 3, col: isDark ? '#fbbf24' : '#d97706', lbl: 'L3 (+120°)' }]
        : [{ off: 0, col: isDark ? '#60a5fa' : '#00549f', lbl: 'u(t)' }];

      // Circle & axes
      ctx.strokeStyle = isDark ? '#334155' : '#cbd5e1'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - R - 18, cy); ctx.lineTo(cx + R + 18, cy); ctx.moveTo(cx, cy - R - 18); ctx.lineTo(cx, cy + R + 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(waveX0, cy); ctx.lineTo(waveX0 + waveW, cy); ctx.moveTo(waveX0, 20); ctx.lineTo(waveX0, H - 20); ctx.stroke();

      ctx.fillStyle = isDark ? '#94a3b8' : '#64748b'; ctx.font = 'bold 11px Inter, sans-serif';
      ctx.fillText('Re', cx + R + 6, cy - 4); ctx.fillText('j·Im', cx + 5, 22);
      ctx.fillText('ωt →', waveX0 + waveW - 32, cy - 6);

      phases.forEach((p) => {
        const th = angle + phi0 + p.off;
        const px = cx + R * Math.cos(th);
        const py = cy - R * Math.sin(th);

        // Phasor arrow
        ctx.strokeStyle = p.col; ctx.lineWidth = 2.8;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(px, py); ctx.stroke();
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();

        // Projection line to wave start
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = p.col; ctx.globalAlpha = 0.55; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(waveX0, py); ctx.stroke();
        ctx.restore();

        // Sine wave
        ctx.strokeStyle = p.col; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let dx = 0; dx <= waveW; dx += 3) {
          const wt = th - (dx / waveW) * Math.PI * 2.5;
          const wy = cy - R * Math.sin(wt);
          if (dx === 0) ctx.moveTo(waveX0 + dx, wy);
          else ctx.lineTo(waveX0 + dx, wy);
        }
        ctx.stroke();
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(waveX0, py, 4.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    function frame() {
      if (!running) { rafId = null; return; }
      const sec = canvas.closest('.section-view');
      if (!sec || sec.classList.contains('active')) {
        angle = (angle + 0.025) % (Math.PI * 2);
        drawFrame();
      }
      rafId = requestAnimationFrame(frame);
    }
    themeRedrawHooks.push(drawFrame);
    drawFrame();
    startLoop();
  }

  /* ---------- 7. INTERACTIVE 16-STEP GAUSS-JORDAN VISUALIZER ---------- */
  function initGaussStepper() {
    const grid = document.getElementById('gaussMatrixGrid');
    const pills = document.getElementById('gaussStepPills');
    if (!grid || !window.GAUSS_STEPS) return;
    let idx = 0;

    function render() {
      const s = window.GAUSS_STEPS[idx];
      document.getElementById('gaussStepHeading').textContent = s.title;
      document.getElementById('gaussSlideRef').textContent = s.slide;
      document.getElementById('gaussMathDetail').innerHTML = `<h4 style="margin-top:0">${s.title}</h4><p style="margin:0;font-size:14px">${s.detail}</p>`;

      pills.innerHTML = window.GAUSS_STEPS.map((st, i) =>
        `<button class="step-pill ${i === idx ? 'current' : i < idx ? 'done' : ''}" data-gi="${i}">Adım ${st.num}</button>`
      ).join('');
      pills.querySelectorAll('.step-pill').forEach((b) => {
        b.addEventListener('click', () => { idx = +b.dataset.gi; render(); });
      });

      let html = '';
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          const isPivot = s.pivot.some(([pr, pc]) => pr === r && pc === c);
          const isCh = s.changed.includes(r);
          html += `<div class="gm-cell ${isPivot ? 'pivot' : isCh ? 'changed' : ''}">${s.mat[r][c]}</div>`;
        }
        html += `<div class="gm-sep"></div>`;
        const isChRhs = s.changed.includes(r);
        html += `<div class="gm-cell rhs ${isChRhs ? 'changed' : ''}">${s.mat[r][4]}</div>`;
      }
      grid.innerHTML = html;
    }

    document.getElementById('gaussPrev').addEventListener('click', () => { if (idx > 0) { idx--; render(); } });
    document.getElementById('gaussNext').addEventListener('click', () => { if (idx < window.GAUSS_STEPS.length - 1) { idx++; render(); } });
    document.getElementById('gaussJumpEnd').addEventListener('click', () => { idx = window.GAUSS_STEPS.length - 1; render(); });
    render();
  }

  /* ---------- 8. ALL 8 SPANNING TREES SVG GENERATOR (AUFGABE 14.4, S.24) ---------- */
  function init8Trees() {
    const box = document.getElementById('trees8Container');
    if (!box) return;
    // Nodes: 0 (bottom), 1 (top-left), 2 (top-right)
    // Edges: 1 (Ue+Ri: 0-1 left), 2 (Ub+Rb: 0-1 right), 3 (R1: 1-2 top), 4 (R2: 2-0 left), 5 (R3: 2-0 right)
    const trees = [
      { id: 1, keep: [1, 3], name: 'Ağaç 1: {Z₁, Z₃}' },
      { id: 2, keep: [2, 3], name: 'Ağaç 2: {Z₂, Z₃}' },
      { id: 3, keep: [3, 4], name: 'Ağaç 3: {Z₃, Z₄}' },
      { id: 4, keep: [3, 5], name: 'Ağaç 4: {Z₃, Z₅}' },
      { id: 5, keep: [1, 4], name: 'Ağaç 5: {Z₁, Z₄}' },
      { id: 6, keep: [1, 5], name: 'Ağaç 6: {Z₁, Z₅}' },
      { id: 7, keep: [2, 4], name: 'Ağaç 7: {Z₂, Z₄} ★' },
      { id: 8, keep: [2, 5], name: 'Ağaç 8: {Z₂, Z₅}' }
    ];

    const edgeStyle = (keep, e) => keep.includes(e)
      ? 'stroke="#15803d" stroke-width="3.6"'
      : 'stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3" opacity="0.65"';

    const svgs = trees.map((t) => `
      <div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px;background:#f8fafc">
        <div style="font-size:11px;font-weight:800;color:#152238;margin-bottom:3px">${t.name}</div>
        <svg viewBox="0 0 155 86" width="146" height="80" xmlns="http://www.w3.org/2000/svg">
          <!-- Z1: left loop 0-1 -->
          <polyline points="50,72 16,72 16,18 50,18" fill="none" ${edgeStyle(t.keep, 1)}/>
          <!-- Z2: inner 0-1 -->
          <line x1="50" y1="18" x2="50" y2="72" ${edgeStyle(t.keep, 2)}/>
          <!-- Z3: top 1-2 -->
          <line x1="50" y1="18" x2="105" y2="18" ${edgeStyle(t.keep, 3)}/>
          <!-- Z4: inner 2-0 -->
          <line x1="105" y1="18" x2="105" y2="72" ${edgeStyle(t.keep, 4)}/>
          <!-- Z5: outer right 2-0 -->
          <polyline points="105,18 139,18 139,72 105,72" fill="none" ${edgeStyle(t.keep, 5)}/>
          <!-- Bottom common ground bus (Node 0) -->
          <line x1="50" y1="72" x2="105" y2="72" stroke="#152238" stroke-width="2.5"/>
          <!-- Node dots -->
          <circle cx="50" cy="18" r="4.5" fill="#00549f"/><text x="46" y="12" font-size="9.5" font-weight="800" fill="#00549f">1</text>
          <circle cx="105" cy="18" r="4.5" fill="#00549f"/><text x="102" y="12" font-size="9.5" font-weight="800" fill="#00549f">2</text>
          <circle cx="77" cy="72" r="4.5" fill="#152238"/><text x="74" y="84" font-size="9.5" font-weight="800" fill="#152238">0</text>
          <!-- Labels -->
          <text x="4" y="47" font-size="8.5" font-weight="700" fill="#475569">Z₁</text>
          <text x="53" y="47" font-size="8.5" font-weight="700" fill="#475569">Z₂</text>
          <text x="73" y="13" font-size="8.5" font-weight="700" fill="#475569">Z₃</text>
          <text x="92" y="47" font-size="8.5" font-weight="700" fill="#475569">Z₄</text>
          <text x="142" y="47" font-size="8.5" font-weight="700" fill="#475569">Z₅</text>
        </svg>
      </div>
    `).join('');

    box.innerHTML = `<div class="grid-4">${svgs}</div>
      <div class="diagram-caption">Aufgabe 14.4 (Sayfa 24): k=3 düğüm (0,1,2) için tam 8 olası ağaç (2'şer kalın yeşil ağaç dalı + 3'er kesikli kırmızı kiriş/Sehne). Her ağaç döngüsüzdür ve 0-1-2'nin tamamına ulaşır!</div>`;
  }

  /* ---------- 9. INTERACTIVE 12-QUESTION QUIZ ---------- */
  function initQuiz() {
    const container = document.getElementById('quizContainer');
    const scoreEl = document.getElementById('quizScore');
    const resetBtn = document.getElementById('quizResetBtn');
    if (!container || !window.QUIZ_DATA) return;

    let answers = {};

    function renderQuiz() {
      const correctCount = Object.keys(answers).filter((k) => answers[k] === window.QUIZ_DATA[k].ans).length;
      scoreEl.textContent = `${correctCount} / ${window.QUIZ_DATA.length}`;

      container.innerHTML = window.QUIZ_DATA.map((item, qi) => {
        const chosen = answers[qi];
        const answered = chosen !== undefined;
        return `
          <div class="quiz-q">
            <div style="font-weight:700;margin-bottom:8px">${item.q}</div>
            ${item.opts.map((opt, oi) => {
              let cls = 'quiz-opt';
              if (answered) {
                if (oi === item.ans) cls += ' correct';
                else if (oi === chosen) cls += ' wrong';
              }
              return `<div class="${cls}" data-qi="${qi}" data-oi="${oi}">
                <strong>${String.fromCharCode(65 + oi)})</strong> <span>${opt}</span>
              </div>`;
            }).join('')}
            <div class="quiz-feedback" style="display:${answered ? 'block' : 'none'};background:${chosen === item.ans ? 'var(--accent-green-bg)' : 'var(--accent-red-bg)'};border-left:4px solid ${chosen === item.ans ? 'var(--accent-green)' : 'var(--accent-red)'}">
              <strong>${chosen === item.ans ? '✓ Doğru!' : '✗ Yanlış!'}</strong> ${item.exp}
            </div>
          </div>
        `;
      }).join('');

      container.querySelectorAll('.quiz-opt').forEach((optEl) => {
        optEl.addEventListener('click', () => {
          const qi = +optEl.dataset.qi;
          const oi = +optEl.dataset.oi;
          if (answers[qi] !== undefined) return;
          answers[qi] = oi;
          renderQuiz();
        });
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => { answers = {}; renderQuiz(); });
    }
    renderQuiz();
  }

  /* ---------- 10. INTERACTIVE GLOSSARY TABLE & FLASHCARDS ---------- */
  function initGlossary() {
    const tbody = document.getElementById('glossTbody');
    const search = document.getElementById('glossSearch');
    const filterBtns = document.getElementById('glossFilterBtns');
    if (!tbody || !window.GLOSSARY_ITEMS) return;

    const catLabels = {
      abbr: 'Kısaltma',
      math: 'Mathematik',
      'et-base': 'ET1: Birim & Alan',
      'et-net': 'ET1: Devre & Kaynak'
    };

    let activeCat = 'all';
    function renderTable() {
      const q = normTr((search ? search.value : '').trim());
      const rows = window.GLOSSARY_ITEMS.filter((it) => {
        if (activeCat !== 'all' && it.cat !== activeCat) return false;
        if (!q) return true;
        return normTr(it.term + ' ' + it.de + ' ' + it.tr + ' ' + it.note).includes(q);
      });
      tbody.innerHTML = rows.length ? rows.map((it) => `
        <tr>
          <td><strong>${it.term}</strong><div style="font-size:11px;color:var(--text-muted);margin-top:2px">${catLabels[it.cat] || ''}</div></td>
          <td>${it.de}</td>
          <td><strong style="color:var(--rwth-blue)">${it.tr}</strong></td>
          <td style="font-size:13.2px">${it.note}</td>
        </tr>
      `).join('') : `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:18px">Eşleşen terim bulunamadı.</td></tr>`;
    }

    if (search) search.addEventListener('input', renderTable);
    if (filterBtns) {
      filterBtns.querySelectorAll('.scenario-btn').forEach((b) => {
        b.addEventListener('click', () => {
          activeCat = b.dataset.gcat;
          filterBtns.querySelectorAll('.scenario-btn').forEach((x) => x.classList.toggle('active', x === b));
          renderTable();
        });
      });
    }
    renderTable();

    // Flashcard deck
    const fcCard = document.getElementById('fcCard');
    const fcCatBtns = document.getElementById('fcCatBtns');
    if (!fcCard) return;
    let deck = [...window.GLOSSARY_ITEMS];
    let fcIdx = 0;
    let flipped = false;

    function buildDeck(cat) {
      deck = window.GLOSSARY_ITEMS.filter((it) => {
        if (cat === 'all') return true;
        if (cat === 'et') return it.cat.startsWith('et');
        return it.cat === cat;
      });
      fcIdx = 0;
      flipped = false;
      renderFC();
    }

    function renderFC() {
      if (!deck.length) return;
      const it = deck[fcIdx];
      document.getElementById('fcCounter').textContent = `${fcIdx + 1} / ${deck.length}`;
      document.getElementById('fcBadge').textContent = catLabels[it.cat] || it.cat;
      document.getElementById('fcFront').textContent = it.term;
      document.getElementById('fcHint').style.display = flipped ? 'none' : 'block';
      const back = document.getElementById('fcBack');
      back.style.display = flipped ? 'block' : 'none';
      back.innerHTML = `
        <div class="fc-de">DE · ${it.de}</div>
        <div class="fc-tr">TR · ${it.tr}</div>
        <div class="fc-note">${it.note}</div>
      `;
    }

    const doFlip = () => { flipped = !flipped; renderFC(); };
    fcCard.addEventListener('click', doFlip);
    document.getElementById('fcFlip').addEventListener('click', doFlip);
    document.getElementById('fcPrev').addEventListener('click', () => {
      fcIdx = (fcIdx - 1 + deck.length) % deck.length; flipped = false; renderFC();
    });
    document.getElementById('fcNext').addEventListener('click', () => {
      fcIdx = (fcIdx + 1) % deck.length; flipped = false; renderFC();
    });
    document.getElementById('fcShuffle').addEventListener('click', () => {
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      fcIdx = 0; flipped = false; renderFC();
    });
    if (fcCatBtns) {
      fcCatBtns.querySelectorAll('.scenario-btn').forEach((b) => {
        b.addEventListener('click', () => {
          fcCatBtns.querySelectorAll('.scenario-btn').forEach((x) => x.classList.toggle('active', x === b));
          buildDeck(b.dataset.fccat);
        });
      });
    }
    buildDeck('all');
  }

  /* ---------- BOOTSTRAP ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    mountSections();
    initChrome();
    initGlossary();
    initCasio();
    initGaussPlane();
    initPhasor();
    initGaussStepper();
    init8Trees();
    initQuiz();
    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);

    // Wait for deferred KaTeX auto-render (max 25 retries, then stop cleanly if offline/pre-rendered)
    let mathTries = 0;
    const tryMath = () => {
      if (typeof window.renderMathInElement === 'function') {
        renderMath(document.body);
      } else if (++mathTries < 25) {
        setTimeout(tryMath, 120);
      }
    };
    tryMath();
  });
})();
