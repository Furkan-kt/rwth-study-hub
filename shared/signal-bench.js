/* ============================================================================
   RWTH STUDY HUB — INTERACTIVE PRECISION SIGNAL & FIELD BENCH (v2)
   9 real RWTH engineering visualizations (ET3 · HÖMA 3 · GET1) with live
   parameter sliders, direct drag handles, and 1:1 pixel-locked mouse sync.
   Zero CDN • Retina crisp • Auto-pauses off-screen • Reduced-motion safe
   ============================================================================ */
(function () {
  'use strict';

  var SHAPE_NAMES = ['Kare', 'Testere', 'Üçgen'];

  var CHANNELS = {
    et3: {
      id: 'et3',
      lightAccent: '#00549F',
      lightSecondary: '#0F766E',
      darkAccent: '#4F96FF',
      darkSecondary: '#2DD4BF',
      examples: [
        {
          id: 'rlc',
          label: 'RLC Sönüm & p-Düzlemi',
          formula: 's(t) = A·e⁻ᵅᵗ·cos(2πf·t)',
          hint: 'Zaman grafiğinde fareyle tam piksel değer oku; sağdaki p-düzleminde kutbu (×) sürükleyerek α ve f değiştir.',
          ctaLabel: 'ET3 RLC & Laplace Labına Git',
          ctaHref: 'et3/index.html#sec-et3-v04-rlc',
          params: [
            { key: 'alpha', label: 'Sönüm α', min: 0.1, max: 2.2, step: 0.05, def: 0.65, fmt: function (v) { return v.toFixed(2) + ' s⁻¹'; } },
            { key: 'freq', label: 'Frekans f', min: 0.6, max: 4.8, step: 0.1, def: 2.1, fmt: function (v) { return v.toFixed(1) + ' Hz'; } },
            { key: 'amp', label: 'Genlik A', min: 0.3, max: 1.0, step: 0.05, def: 0.9, fmt: function (v) { return v.toFixed(2); } }
          ]
        },
        {
          id: 'fourier',
          label: 'Fourier Sentezi & Gibbs',
          formula: 's_N(t) = Σ c_k·sin(kωt)',
          hint: 'Harmonik sayısını (N) artırarak Gibbs aşımını gözlemle; fareyle dalga üzerinde anlık s_N(t) değerini oku.',
          ctaLabel: 'ET3 Fourier Labına Git',
          ctaHref: 'et3/index.html#sec-et3-v07v08-fourier-trans',
          params: [
            { key: 'harmonics', label: 'Harmonik N', min: 1, max: 15, step: 1, def: 5, fmt: function (v) { return 'N = ' + Math.round(v); } },
            { key: 'freq', label: 'Temel Frekans f₀', min: 0.5, max: 2.5, step: 0.1, def: 1.0, fmt: function (v) { return v.toFixed(1) + ' Hz'; } },
            { key: 'shape', label: 'Dalga Tipi', min: 0, max: 2, step: 1, def: 0, fmt: function (v) { return SHAPE_NAMES[Math.round(v)] || 'Kare'; } }
          ]
        },
        {
          id: 'aliasing',
          label: 'Örnekleme & Aliasing',
          formula: 'f_s ≥ 2·f₀  (Abtasttheorem)',
          hint: 'f_s değerini 2·f₀ altına indirip kırmızı Aliasing (sahte frekans) etkisini canlı gör; fareyle anlık örnek oku.',
          ctaLabel: 'ET3 Örnekleme Labına Git',
          ctaHref: 'et3/index.html#sec-et3-v10-pn-sampling',
          params: [
            { key: 'f0', label: 'Sinyal f₀', min: 1.0, max: 6.0, step: 0.25, def: 3.0, fmt: function (v) { return v.toFixed(2) + ' Hz'; } },
            { key: 'fs', label: 'Örnekleme f_s', min: 2.0, max: 16.0, step: 0.5, def: 5.0, fmt: function (v) { return v.toFixed(1) + ' Hz'; } },
            { key: 'phi', label: 'Faz φ', min: 0, max: 360, step: 15, def: 0, fmt: function (v) { return Math.round(v) + '°'; } }
          ]
        }
      ]
    },
    homa3: {
      id: 'homa3',
      lightAccent: '#4338CA',
      lightSecondary: '#00549F',
      darkAccent: '#8C95FF',
      darkSecondary: '#4F96FF',
      examples: [
        {
          id: 'vortex',
          label: 'Girdap & Diverjans (rot/div)',
          formula: 'F(x,y) = Γ·(−y, x)/r² + q·(x, y)/r²',
          hint: 'İmleç tam pikselde vektör alanını ölçer; sahnede sürükleyerek girdap/kaynak merkezini doğrudan taşı.',
          ctaLabel: 'HÖMA 3 Vektoranalysis Labına Git',
          ctaHref: 'homa3/index.html#sec-hm3-k1-grad',
          params: [
            { key: 'gamma', label: 'Girdap Γ (rot)', min: -2.0, max: 2.0, step: 0.1, def: 1.2, fmt: function (v) { return (v >= 0 ? '+' : '') + v.toFixed(1); } },
            { key: 'source', label: 'Kaynak q (div)', min: -1.5, max: 1.5, step: 0.1, def: 0.2, fmt: function (v) { return (v >= 0 ? '+' : '') + v.toFixed(1); } },
            { key: 'speed', label: 'Akış Hızı', min: 0.2, max: 2.2, step: 0.1, def: 1.0, fmt: function (v) { return v.toFixed(1) + '×'; } }
          ]
        },
        {
          id: 'potential',
          label: 'Potansiyel & Gradyan (∇φ)',
          formula: 'F = ∇φ  ⇒  rot(∇φ) = 0',
          hint: 'Eş-potansiyel eğrilerine daima dik olan ∇φ vektörünü imlecinin tam ucunda canlı ölç.',
          ctaLabel: 'HÖMA 3 Poincaré & Potansiyel Labı',
          ctaHref: 'homa3/index.html#sec-hm3-k2-poincare',
          params: [
            { key: 'sep', label: 'Dipol Mesafesi d', min: 0.14, max: 0.42, step: 0.02, def: 0.26, fmt: function (v) { return v.toFixed(2); } },
            { key: 'q2', label: '2. Kutup İşareti', min: -1.5, max: 1.5, step: 0.1, def: -1.0, fmt: function (v) { return (v >= 0 ? '+' : '') + v.toFixed(1); } },
            { key: 'rings', label: 'Eş-Potansiyel', min: 4, max: 10, step: 1, def: 6, fmt: function (v) { return Math.round(v) + ' seviye'; } }
          ]
        },
        {
          id: 'heat',
          label: 'Fourier Isı Modları (Kap. 8)',
          formula: 'u(x,t) = Σ c_n·sin(nπx)·e⁻ᵏⁿ²ᵗ',
          hint: 'Mod sayısı (n) ve yayılım (κ) değerlerini değiştir; fareyle tam x konumundaki sıcaklık profilini oku.',
          ctaLabel: 'HÖMA 3 Fourier Labına Git',
          ctaHref: 'homa3/index.html#sec-hm3-k8-konv',
          params: [
            { key: 'mode', label: 'Üst Mod n', min: 2, max: 6, step: 1, def: 3, fmt: function (v) { return 'n = ' + Math.round(v); } },
            { key: 'kappa', label: 'Sönüm κ', min: 0.05, max: 0.8, step: 0.05, def: 0.2, fmt: function (v) { return v.toFixed(2); } },
            { key: 'mix', label: 'Harmonik Ağırlığı', min: 0.0, max: 1.0, step: 0.05, def: 0.55, fmt: function (v) { return Math.round(v * 100) + '%'; } }
          ]
        }
      ]
    },
    get1: {
      id: 'get1',
      lightAccent: '#09635C',
      lightSecondary: '#00549F',
      darkAccent: '#2DD4BF',
      darkSecondary: '#4F96FF',
      examples: [
        {
          id: 'phasor3',
          label: '3-Faz Dönen Fazör',
          formula: 'u_k(t) = Re{ Û·eʲ⁽ωᵗ−k·Δφ⁾ }',
          hint: 'Soldaki çemberde fazörü fareyle sürükleyip açıyı çevir; sağdaki dalgada fareyle anlık u₁, u₂, u₃ değerlerini oku.',
          ctaLabel: 'GET1 Kompleks Fazör Labına Git',
          ctaHref: 'get1/index.html#sec-complex',
          params: [
            { key: 'uPeak', label: 'Tepe Gerilim Û', min: 100, max: 400, step: 10, def: 325, fmt: function (v) { return Math.round(v) + ' V'; } },
            { key: 'speed', label: 'Açısal Hız ω', min: 0.2, max: 2.5, step: 0.1, def: 1.0, fmt: function (v) { return v.toFixed(1) + '×'; } },
            { key: 'dPhi', label: 'Faz Aralığı Δφ', min: 60, max: 180, step: 5, def: 120, fmt: function (v) { return Math.round(v) + '°'; } }
          ]
        },
        {
          id: 'rc',
          label: 'RC Faz Kayması & |H(f)|',
          formula: 'H(f) = 1 / (1 + j·f/f_g)',
          hint: 'f/f_g = 1 iken kesim frekansını (-3 dB, -45°) incele; sağdaki grafikte fareyle giriş/çıkış farkını ölç.',
          ctaLabel: 'GET1 RC & Devreler Modülüne Git',
          ctaHref: 'get1/index.html#sec-et-kap5a',
          params: [
            { key: 'ratio', label: 'Frekans Oranı f/f_g', min: 0.1, max: 5.0, step: 0.1, def: 1.0, fmt: function (v) { return v.toFixed(1) + '·f_g'; } },
            { key: 'uIn', label: 'Giriş Û₁', min: 2, max: 20, step: 1, def: 10, fmt: function (v) { return Math.round(v) + ' V'; } },
            { key: 'cycles', label: 'Periyot Sayısı', min: 1, max: 4, step: 0.5, def: 2, fmt: function (v) { return v.toFixed(1) + ' T'; } }
          ]
        },
        {
          id: 'euler',
          label: 'Kompleks Düzlem (Euler zᵏ)',
          formula: 'z = r·eʲᵠ = a + jb  →  zᵏ',
          hint: 'Gauss düzleminde z vektörünün ucunu fareyle sürükle — r, φ kaydırıcıları ve zᵏ dönüşümü anında güncellenir.',
          ctaLabel: 'GET1 Komplexe Zahlen Labına Git',
          ctaHref: 'get1/index.html#sec-complex',
          params: [
            { key: 'r', label: 'Genlik |z| = r', min: 0.3, max: 1.6, step: 0.05, def: 1.15, fmt: function (v) { return v.toFixed(2); } },
            { key: 'deg', label: 'Açı φ', min: -180, max: 180, step: 5, def: 40, fmt: function (v) { return Math.round(v) + '°'; } },
            { key: 'pow', label: 'Üs k (zᵏ)', min: -2, max: 4, step: 1, def: 2, fmt: function (v) { return 'z^' + Math.round(v); } }
          ]
        }
      ]
    }
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function initSignalBench() {
    var root = document.getElementById('signalBench');
    var stage = document.getElementById('benchStage');
    var canvas = document.getElementById('rwthSignalCanvas');
    if (!root || !canvas || !canvas.getContext) return;

    var ctx = canvas.getContext('2d');
    var chTabs = Array.prototype.slice.call(root.querySelectorAll('.bench-ch-btn[data-bench-ch]'));
    var presetListEl = document.getElementById('benchPresetList');
    var controlsEl = document.getElementById('benchControls');
    var formulaEl = document.getElementById('benchFormula');
    var statusChipEl = document.getElementById('benchStatusChip');
    var readoutEl = document.getElementById('benchReadout');
    var hintEl = document.getElementById('benchHint');
    var ctaEl = document.getElementById('benchCtaLink');
    var ctaLabelEl = document.getElementById('benchCtaLabel');
    var toggleBtn = document.getElementById('benchPlayToggle');
    var resetBtn = document.getElementById('benchResetBtn');
    var courseBands = Array.prototype.slice.call(document.querySelectorAll('.course-band[data-course-channel]'));

    var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var activeChannel = 'et3';
    var activeExampleIdx = { et3: 0, homa3: 0, get1: 0 };
    var paramState = {}; // keyed by "ch:exId" -> { key: val }
    var sliderRefs = {}; // key -> { input, valEl, def }

    var isPlaying = !reducedMotion;
    var isVisible = true;
    var rafId = null;
    var phase = 0;
    var lastTime = 0;
    var w = 0;
    var h = 0;
    var dpr = 1;

    // 1:1 EXACT PIXEL-LOCKED POINTER STATE (zero artificial lag or offset!)
    var pointer = {
      inside: false,
      dragging: false,
      x: 0,
      y: 0
    };

    // Interactive movable centers / manual phase override
    var vortexCenter = { nx: 0.5, ny: 0.5 };
    var manualPhasorAngle = null; // when user drags 3-phase phasor directly

    // Pre-seeded streamline particles for HÖMA 3 vector field
    var particles = [];
    for (var i = 0; i < 44; i++) {
      particles.push({ x: Math.random(), y: Math.random(), life: Math.random() });
    }

    function getChannel() {
      return CHANNELS[activeChannel] || CHANNELS.et3;
    }

    function getExample() {
      var ch = getChannel();
      var idx = activeExampleIdx[ch.id] || 0;
      return ch.examples[idx] || ch.examples[0];
    }

    function getParams(chId, ex) {
      var storeKey = chId + ':' + ex.id;
      if (!paramState[storeKey]) {
        var obj = {};
        ex.params.forEach(function (p) { obj[p.key] = p.def; });
        paramState[storeKey] = obj;
      }
      return paramState[storeKey];
    }

    function setParamValue(key, value) {
      var ex = getExample();
      var pSpec = null;
      for (var i = 0; i < ex.params.length; i++) {
        if (ex.params[i].key === key) { pSpec = ex.params[i]; break; }
      }
      if (!pSpec) return;
      var clamped = clamp(Number(value), pSpec.min, pSpec.max);
      var stepped = Math.round(clamped / pSpec.step) * pSpec.step;
      stepped = clamp(Number(stepped.toFixed(4)), pSpec.min, pSpec.max);
      var vals = getParams(activeChannel, ex);
      vals[key] = stepped;
      if (sliderRefs[key]) {
        sliderRefs[key].input.value = String(stepped);
        sliderRefs[key].valEl.textContent = pSpec.fmt(stepped);
      }
      drawFrame(0);
    }

    function resetCurrentExample() {
      var ex = getExample();
      var vals = getParams(activeChannel, ex);
      ex.params.forEach(function (p) {
        vals[p.key] = p.def;
        if (sliderRefs[p.key]) {
          sliderRefs[p.key].input.value = String(p.def);
          sliderRefs[p.key].valEl.textContent = p.fmt(p.def);
        }
      });
      vortexCenter.nx = 0.5;
      vortexCenter.ny = 0.5;
      manualPhasorAngle = null;
      phase = 0;
      drawFrame(0);
    }

    function isDark() {
      return document.documentElement.classList.contains('dark') || document.body.classList.contains('dark');
    }

    function palette() {
      var dark = isDark();
      var ch = getChannel();
      return {
        dark: dark,
        accent: dark ? ch.darkAccent : ch.lightAccent,
        secondary: dark ? ch.darkSecondary : ch.lightSecondary,
        tertiary: dark ? '#F5A623' : '#B45309',
        danger: dark ? '#F87171' : '#B91C1C',
        green: dark ? '#4ADE80' : '#15753C',
        grid: dark ? 'rgba(148, 163, 184, 0.085)' : 'rgba(15, 23, 42, 0.06)',
        axis: dark ? 'rgba(148, 163, 184, 0.30)' : 'rgba(15, 23, 42, 0.24)',
        muted: dark ? 'rgba(197, 207, 224, 0.58)' : 'rgba(51, 65, 85, 0.62)',
        ink: dark ? '#EFF3F9' : '#0F172A',
        surface: dark ? '#0D1320' : '#FAFBFD',
        badgeBg: dark ? 'rgba(15, 22, 36, 0.94)' : 'rgba(255, 255, 255, 0.95)',
        badgeBorder: dark ? 'rgba(148, 163, 184, 0.32)' : 'rgba(15, 23, 42, 0.16)'
      };
    }

    function setStatusChip(text, tone) {
      if (!statusChipEl) return;
      statusChipEl.textContent = text || '';
      statusChipEl.classList.remove('is-warn', 'is-ok');
      if (tone === 'warn') statusChipEl.classList.add('is-warn');
      else if (tone === 'ok') statusChipEl.classList.add('is-ok');
    }

    function renderPresets() {
      if (!presetListEl) return;
      var ch = getChannel();
      var curIdx = activeExampleIdx[ch.id] || 0;
      presetListEl.innerHTML = '';
      ch.examples.forEach(function (ex, idx) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'bench-preset-btn' + (idx === curIdx ? ' is-active' : '');
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', idx === curIdx ? 'true' : 'false');
        btn.setAttribute('data-bench-ex', ex.id);
        btn.textContent = ex.label;
        btn.addEventListener('click', function () {
          activeExampleIdx[ch.id] = idx;
          manualPhasorAngle = null;
          syncAllUi();
          drawFrame(0);
        });
        presetListEl.appendChild(btn);
      });
    }

    function renderControls() {
      if (!controlsEl) return;
      var ex = getExample();
      var vals = getParams(activeChannel, ex);
      controlsEl.innerHTML = '';
      sliderRefs = {};

      ex.params.forEach(function (p) {
        var cell = document.createElement('div');
        cell.className = 'bench-ctrl-cell';

        var top = document.createElement('div');
        top.className = 'bench-ctrl-top';

        var lbl = document.createElement('label');
        lbl.className = 'bench-ctrl-label';
        var inputId = 'benchSlider_' + activeChannel + '_' + ex.id + '_' + p.key;
        lbl.setAttribute('for', inputId);
        lbl.textContent = p.label;

        var valEl = document.createElement('span');
        valEl.className = 'bench-ctrl-val';
        valEl.textContent = p.fmt(vals[p.key]);

        top.appendChild(lbl);
        top.appendChild(valEl);

        var input = document.createElement('input');
        input.type = 'range';
        input.id = inputId;
        input.className = 'bench-slider';
        input.min = String(p.min);
        input.max = String(p.max);
        input.step = String(p.step);
        input.value = String(vals[p.key]);
        input.setAttribute('data-param-key', p.key);

        input.addEventListener('input', function () {
          var v = parseFloat(input.value);
          vals[p.key] = v;
          valEl.textContent = p.fmt(v);
          drawFrame(0);
        });

        cell.appendChild(top);
        cell.appendChild(input);
        controlsEl.appendChild(cell);

        sliderRefs[p.key] = { input: input, valEl: valEl, spec: p };
      });
    }

    function syncAllUi() {
      var ch = getChannel();
      var ex = getExample();
      root.setAttribute('data-active-channel', ch.id);
      chTabs.forEach(function (btn) {
        var on = btn.getAttribute('data-bench-ch') === ch.id;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      courseBands.forEach(function (band) {
        band.classList.toggle('is-bench-active', band.getAttribute('data-course-channel') === ch.id);
      });
      if (formulaEl) formulaEl.textContent = ex.formula;
      if (hintEl) hintEl.textContent = ex.hint;
      if (ctaEl) ctaEl.setAttribute('href', ex.ctaHref);
      if (ctaLabelEl) ctaLabelEl.textContent = ex.ctaLabel;
      renderPresets();
      renderControls();
    }

    function syncPlayUi() {
      if (!toggleBtn) return;
      toggleBtn.setAttribute('aria-pressed', isPlaying ? 'true' : 'false');
      toggleBtn.setAttribute('title', isPlaying ? 'Simülasyonu Duraklat' : 'Simülasyonu Başlat');
      toggleBtn.innerHTML = isPlaying
        ? '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg><span>Canlı</span>'
        : '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg><span>Oynat</span>';
    }

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(260, Math.round(rect.width));
      h = Math.max(180, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame(0);
    }

    /* ---------------- SHARED DRAWING HELPERS ---------------- */
    function drawDraftingGrid(p) {
      ctx.fillStyle = p.surface;
      ctx.fillRect(0, 0, w, h);
      var step = 28;
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (var gx = step; gx < w; gx += step) {
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, h);
      }
      for (var gy = step; gy < h; gy += step) {
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(w, gy + 0.5);
      }
      ctx.stroke();
    }

    function drawCursorTooltip(p, px, py, text) {
      ctx.save();
      ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      var tw = Math.ceil(ctx.measureText(text).width) + 14;
      var th = 22;
      var tx = px + 12;
      if (tx + tw > w - 10) tx = px - tw - 12;
      tx = clamp(tx, 8, Math.max(8, w - tw - 8));
      var ty = clamp(py - 28, 8, Math.max(8, h - th - 36));

      ctx.fillStyle = p.badgeBg;
      ctx.strokeStyle = p.badgeBorder;
      ctx.lineWidth = 1;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(tx, ty, tw, th, 5);
      else ctx.rect(tx, ty, tw, th);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = p.ink;
      ctx.textBaseline = 'middle';
      ctx.fillText(text, tx + 7, ty + th / 2 + 0.5);
      ctx.restore();
    }

    function drawVerticalProbe(p, px, yDot, labelText, color) {
      ctx.save();
      ctx.strokeStyle = color || p.secondary;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(Math.round(px) + 0.5, 14);
      ctx.lineTo(Math.round(px) + 0.5, h - 14);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = p.surface;
      ctx.strokeStyle = color || p.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(px, yDot, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      if (labelText) drawCursorTooltip(p, px, yDot, labelText);
    }

    /* ---------------- DIRECT DRAG INTERACTION (1:1 PIXEL -> PARAMS) ---------------- */
    function handleDirectDrag() {
      if (!pointer.dragging) return;
      var ex = getExample();
      var mx = clamp(pointer.x, 0, w);
      var my = clamp(pointer.y, 0, h);

      // 1) ET3 RLC: drag conjugate pole on right p-plane
      if (activeChannel === 'et3' && ex.id === 'rlc' && w > 540) {
        var splitX = Math.round(w * 0.70);
        if (mx >= splitX) {
          var px0 = splitX + 12;
          var pw = w - px0 - 18;
          var pOriginX = Math.round(px0 + pw * 0.72);
          var midY = Math.round(h * 0.50);
          var maxDx = Math.max(24, pOriginX - px0 - 20);
          var maxDy = Math.max(24, h * 0.36);
          var dx = clamp(pOriginX - mx, 4, maxDx);
          var dy = clamp(Math.abs(my - midY), 6, maxDy);
          var nextAlpha = 0.1 + (dx / maxDx) * 2.1;
          var nextFreq = 0.6 + (dy / maxDy) * 4.2;
          setParamValue('alpha', nextAlpha);
          setParamValue('freq', nextFreq);
          return;
        }
      }

      // 2) HÖMA 3 Vortex: drag singularity center 1:1 to exact cursor pixel
      if (activeChannel === 'homa3' && ex.id === 'vortex') {
        vortexCenter.nx = clamp(mx / w, 0.06, 0.94);
        vortexCenter.ny = clamp(my / h, 0.08, 0.92);
        drawFrame(0);
        return;
      }

      // 3) GET1 3-Phase Phasor: drag phasor angle directly on circle
      if (activeChannel === 'get1' && ex.id === 'phasor3') {
        var circleX = w > 520 ? Math.round(Math.min(138, w * 0.19)) : Math.round(w * 0.25);
        var midY3 = Math.round(h * 0.50);
        if (mx <= circleX + Math.min(h * 0.42, circleX)) {
          manualPhasorAngle = Math.atan2(midY3 - my, mx - circleX);
          drawFrame(0);
          return;
        }
      }

      // 4) GET1 Euler Complex Plane: drag z vector tip 1:1 to exact cursor pixel!
      if (activeChannel === 'get1' && ex.id === 'euler') {
        var originX = w > 540 ? Math.round(w * 0.30) : Math.round(w * 0.50);
        var originY = Math.round(h * 0.50);
        var unitR = Math.min(Math.round(h * 0.27), Math.round(originX * 0.52));
        if (mx <= (w > 540 ? Math.round(w * 0.60) : w)) {
          var re = (mx - originX) / unitR;
          var im = (originY - my) / unitR;
          var rVal = clamp(Math.hypot(re, im), 0.3, 1.6);
          var degVal = (Math.atan2(im, re) * 180) / Math.PI;
          setParamValue('r', rVal);
          setParamValue('deg', degVal);
          return;
        }
      }
    }

    /* ==================== ET3 RENDERERS (3 MODES) ==================== */
    function drawEt3Rlc(p, vals) {
      var splitX = w > 540 ? Math.round(w * 0.70) : w;
      var padL = 22;
      var padR = 16;
      var plotW = Math.max(120, splitX - padL - padR);
      var midY = Math.round(h * 0.50);
      var maxAmp = Math.round(h * 0.35);

      var alpha = vals.alpha;
      var freq = vals.freq;
      var amp = vals.amp * maxAmp;
      var omega = 2 * Math.PI * freq;
      var zeta = alpha / Math.sqrt(alpha * alpha + omega * omega);
      var tSpan = 3.0;

      setStatusChip(zeta < 1 ? 'Schwingfall · ζ = ' + zeta.toFixed(2) : 'Kriechfall · ζ ≥ 1', 'ok');

      // Axes
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY + 0.5);
      ctx.lineTo(padL + plotW, midY + 0.5);
      ctx.moveTo(padL + 0.5, 16);
      ctx.lineTo(padL + 0.5, h - 16);
      ctx.stroke();

      // Envelope ±A*e^(-alpha*t)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1;
      [-1, 1].forEach(function (sgn) {
        ctx.beginPath();
        for (var px = 0; px <= plotW; px += 4) {
          var tEnv = (px / plotW) * tSpan;
          var ey = midY - sgn * amp * Math.exp(-alpha * tEnv);
          if (px === 0) ctx.moveTo(padL + px, ey);
          else ctx.lineTo(padL + px, ey);
        }
        ctx.stroke();
      });
      ctx.restore();

      function evalSignal(t) {
        return vals.amp * Math.exp(-alpha * t) * Math.cos(omega * t - phase * 1.9);
      }

      // Fill + curve
      ctx.beginPath();
      ctx.moveTo(padL, midY);
      for (var sx = 0; sx <= plotW; sx += 1.5) {
        var t = (sx / plotW) * tSpan;
        ctx.lineTo(padL + sx, midY - evalSignal(t) * maxAmp);
      }
      ctx.lineTo(padL + plotW, midY);
      ctx.closePath();
      ctx.fillStyle = p.dark ? 'rgba(79, 150, 255, 0.09)' : 'rgba(0, 84, 159, 0.065)';
      ctx.fill();

      ctx.beginPath();
      for (var cx = 0; cx <= plotW; cx += 1.5) {
        var tc = (cx / plotW) * tSpan;
        var yc = midY - evalSignal(tc) * maxAmp;
        if (cx === 0) ctx.moveTo(padL + cx, yc);
        else ctx.lineTo(padL + cx, yc);
      }
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      // 1:1 Pixel-Locked Hover Probe on Time Plot!
      var probeActive = pointer.inside && pointer.x >= padL && pointer.x <= padL + plotW;
      if (probeActive) {
        var tProbe = ((pointer.x - padL) / plotW) * tSpan;
        var sProbe = evalSignal(tProbe);
        drawVerticalProbe(p, pointer.x, midY - sProbe * maxAmp, 't = ' + tProbe.toFixed(2) + 's  |  s(t) = ' + sProbe.toFixed(2), p.accent);
        if (readoutEl) readoutEl.textContent = 't = ' + tProbe.toFixed(2) + ' s · s(t) = ' + sProbe.toFixed(3) + ' · p₁,₂ = −' + alpha.toFixed(2) + ' ± j' + omega.toFixed(1);
      } else if (readoutEl) {
        readoutEl.textContent = 'α = ' + alpha.toFixed(2) + ' s⁻¹  ·  f = ' + freq.toFixed(1) + ' Hz  ·  p₁,₂ = −' + alpha.toFixed(2) + ' ± j' + omega.toFixed(1);
      }

      // Right inset: Interactive p-plane (drag × poles directly!)
      if (w > 540) {
        var px0 = splitX + 12;
        var pw = w - px0 - 18;
        var pOriginX = Math.round(px0 + pw * 0.72);
        var maxDx = Math.max(24, pOriginX - px0 - 20);
        var maxDy = Math.max(24, h * 0.36);

        ctx.strokeStyle = p.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(splitX + 0.5, 14);
        ctx.lineTo(splitX + 0.5, h - 14);
        ctx.stroke();

        ctx.fillStyle = p.dark ? 'rgba(45, 212, 191, 0.055)' : 'rgba(9, 99, 92, 0.045)';
        ctx.fillRect(px0 + 4, 20, pOriginX - px0 - 4, h - 40);

        ctx.strokeStyle = p.axis;
        ctx.beginPath();
        ctx.moveTo(px0 + 4, midY + 0.5);
        ctx.lineTo(w - 16, midY + 0.5);
        ctx.moveTo(pOriginX + 0.5, 20);
        ctx.lineTo(pOriginX + 0.5, h - 20);
        ctx.stroke();

        ctx.fillStyle = p.muted;
        ctx.font = '600 10px Manrope, sans-serif';
        ctx.fillText('Im{p} (jω)', pOriginX + 6, 30);
        ctx.fillText('Re{p} (σ)', px0 + 8, midY - 6);
        ctx.fillText('Sürükle: × Kutuplar', px0 + 8, h - 24);

        var poleX = pOriginX - clamp(((alpha - 0.1) / 2.1) * maxDx, 4, maxDx);
        var poleDy = clamp(((freq - 0.6) / 4.2) * maxDy, 6, maxDy);

        // Guide ring on poles to signal draggability
        [-1, 1].forEach(function (sgn) {
          var py = midY + sgn * poleDy;
          ctx.fillStyle = p.dark ? 'rgba(79, 150, 255, 0.16)' : 'rgba(0, 84, 159, 0.10)';
          ctx.beginPath();
          ctx.arc(poleX, py, 10, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = p.accent;
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.moveTo(poleX - 5, py - 5);
          ctx.lineTo(poleX + 5, py + 5);
          ctx.moveTo(poleX + 5, py - 5);
          ctx.lineTo(poleX - 5, py + 5);
          ctx.stroke();
        });
      }
    }

    function drawEt3Fourier(p, vals) {
      var splitX = w > 540 ? Math.round(w * 0.70) : w;
      var padL = 22;
      var padR = 16;
      var plotW = Math.max(120, splitX - padL - padR);
      var midY = Math.round(h * 0.50);
      var amp = Math.round(h * 0.30);

      var N = Math.round(vals.harmonics);
      var freq = vals.freq;
      var shape = Math.round(vals.shape); // 0 Square, 1 Sawtooth, 2 Triangle
      var tSpan = 2.0;

      function evalIdeal(t) {
        var u = ((t * freq - phase * 0.25) % 1 + 1) % 1;
        if (shape === 0) return u < 0.5 ? 1 : -1;
        if (shape === 1) return 1 - 2 * u;
        return u < 0.25 ? 4 * u : (u < 0.75 ? 2 - 4 * u : 4 * u - 4);
      }

      function evalFourier(t) {
        var sum = 0;
        var baseAng = 2 * Math.PI * (t * freq - phase * 0.25);
        for (var i = 1; i <= N; i++) {
          if (shape === 0) {
            var k = 2 * i - 1;
            sum += (4 / (Math.PI * k)) * Math.sin(k * baseAng);
          } else if (shape === 1) {
            sum += (2 / (Math.PI * i)) * Math.sin(i * baseAng);
          } else {
            var kt = 2 * i - 1;
            var sgn = (i % 2 === 1) ? 1 : -1;
            sum += (8 / (Math.PI * Math.PI * kt * kt)) * sgn * Math.sin(kt * baseAng);
          }
        }
        return sum;
      }

      setStatusChip(SHAPE_NAMES[shape] + ' · N = ' + N + (shape < 2 ? ' (Gibbs ~%9)' : ' (1/k² Hızlı)'), 'ok');

      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY + 0.5);
      ctx.lineTo(padL + plotW, midY + 0.5);
      ctx.moveTo(padL + 0.5, 16);
      ctx.lineTo(padL + 0.5, h - 16);
      ctx.stroke();

      // Ideal target waveform (dashed)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var ix = 0; ix <= plotW; ix += 2) {
        var ti = (ix / plotW) * tSpan;
        var yi = midY - evalIdeal(ti) * amp;
        if (ix === 0) ctx.moveTo(padL + ix, yi);
        else ctx.lineTo(padL + ix, yi);
      }
      ctx.stroke();
      ctx.restore();

      // Fourier partial sum s_N(t)
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      for (var fx = 0; fx <= plotW; fx += 1.5) {
        var tf = (fx / plotW) * tSpan;
        var yf = midY - evalFourier(tf) * amp;
        if (fx === 0) ctx.moveTo(padL + fx, yf);
        else ctx.lineTo(padL + fx, yf);
      }
      ctx.stroke();

      // 1:1 Hover Probe
      if (pointer.inside && pointer.x >= padL && pointer.x <= padL + plotW) {
        var tp = ((pointer.x - padL) / plotW) * tSpan;
        var sp = evalFourier(tp);
        var idp = evalIdeal(tp);
        drawVerticalProbe(p, pointer.x, midY - sp * amp, 't=' + tp.toFixed(2) + 's | s_N=' + sp.toFixed(2) + ' (Δ=' + (sp - idp).toFixed(2) + ')', p.accent);
        if (readoutEl) readoutEl.textContent = 's_' + N + '(' + tp.toFixed(2) + ') = ' + sp.toFixed(3) + '  ·  Hedef = ' + idp.toFixed(2) + '  ·  Hata = ' + Math.abs(sp - idp).toFixed(3);
      } else if (readoutEl) {
        readoutEl.textContent = SHAPE_NAMES[shape] + ' Dalga  ·  İlk ' + N + ' Harmonik  ·  f₀ = ' + freq.toFixed(1) + ' Hz';
      }

      // Right inset: Amplitude spectrum |c_k|
      if (w > 540) {
        var px0 = splitX + 16;
        var pw = w - px0 - 18;
        var baseY = h - 30;
        var maxH = h - 62;

        ctx.strokeStyle = p.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(splitX + 0.5, 14);
        ctx.lineTo(splitX + 0.5, h - 14);
        ctx.moveTo(px0, baseY + 0.5);
        ctx.lineTo(w - 16, baseY + 0.5);
        ctx.stroke();

        ctx.fillStyle = p.muted;
        ctx.font = '600 10px Manrope, sans-serif';
        ctx.fillText('Spektrum |c_k| (k = 1..' + N + ')', px0, 26);

        var maxBars = 15;
        var slot = pw / maxBars;
        for (var b = 1; b <= maxBars; b++) {
          var mag = 0;
          if (shape === 0) mag = 1 / (2 * b - 1);
          else if (shape === 1) mag = 1 / b;
          else mag = 1 / ((2 * b - 1) * (2 * b - 1));
          var bh = Math.max(2, mag * maxH);
          var bx = px0 + (b - 0.5) * slot;
          var active = b <= N;
          ctx.fillStyle = active ? p.accent : p.axis;
          ctx.globalAlpha = active ? 0.92 : 0.35;
          ctx.fillRect(bx - Math.max(2, slot * 0.28), baseY - bh, Math.max(4, slot * 0.56), bh);
        }
        ctx.globalAlpha = 1;
      }
    }

    function drawEt3Aliasing(p, vals) {
      var padL = 22;
      var padR = 22;
      var plotW = Math.max(140, w - padL - padR);
      var midY = Math.round(h * 0.50);
      var amp = Math.round(h * 0.34);
      var tSpan = 1.0;

      var f0 = vals.f0;
      var fs = vals.fs;
      var phiRad = (vals.phi * Math.PI) / 180;
      var isAliased = fs < 2 * f0;

      // Exact folded alias frequency in [-fs/2, fs/2]
      var fAlias = f0 - Math.round(f0 / fs) * fs;

      if (isAliased) {
        setStatusChip('ALIASING! f_s < 2f₀ · f_alias = ' + Math.abs(fAlias).toFixed(2) + ' Hz', 'warn');
      } else {
        setStatusChip('Nyquist OK · f_s ≥ 2f₀ (' + (2 * f0).toFixed(1) + ' Hz)', 'ok');
      }

      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY + 0.5);
      ctx.lineTo(padL + plotW, midY + 0.5);
      ctx.moveTo(padL + 0.5, 16);
      ctx.lineTo(padL + 0.5, h - 16);
      ctx.stroke();

      function evalOrig(t) {
        return Math.cos(2 * Math.PI * f0 * t + phiRad - phase * 1.2);
      }
      function evalRec(t) {
        return Math.cos(2 * Math.PI * fAlias * t + phiRad - phase * 1.2);
      }

      // Original continuous signal
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = isAliased ? 1.5 : 2.1;
      ctx.globalAlpha = isAliased ? 0.55 : 1;
      ctx.beginPath();
      for (var ox = 0; ox <= plotW; ox += 1.5) {
        var to = (ox / plotW) * tSpan;
        var yo = midY - evalOrig(to) * amp;
        if (ox === 0) ctx.moveTo(padL + ox, yo);
        else ctx.lineTo(padL + ox, yo);
      }
      ctx.stroke();
      ctx.globalAlpha = 1;

      // Reconstructed aliased signal (dashed danger red when aliased!)
      if (isAliased) {
        ctx.save();
        ctx.setLineDash([6, 4]);
        ctx.strokeStyle = p.danger;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (var rx = 0; rx <= plotW; rx += 1.5) {
          var tr = (rx / plotW) * tSpan;
          var yr = midY - evalRec(tr) * amp;
          if (rx === 0) ctx.moveTo(padL + rx, yr);
          else ctx.lineTo(padL + rx, yr);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Discrete sample stems at n / fs
      var nSamples = Math.floor(tSpan * fs);
      var stemColor = isAliased ? p.danger : p.secondary;
      for (var n = 0; n <= nSamples; n++) {
        var ts = n / fs;
        var sx = padL + (ts / tSpan) * plotW;
        var sy = midY - evalOrig(ts) * amp;
        ctx.strokeStyle = stemColor;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(sx, midY);
        ctx.lineTo(sx, sy);
        ctx.stroke();

        ctx.fillStyle = stemColor;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // 1:1 Hover Probe
      if (pointer.inside && pointer.x >= padL && pointer.x <= padL + plotW) {
        var tp = ((pointer.x - padL) / plotW) * tSpan;
        var vp = evalOrig(tp);
        var rp = evalRec(tp);
        var tip = isAliased
          ? 't=' + tp.toFixed(2) + 's | gerçek=' + vp.toFixed(2) + ' · alias=' + rp.toFixed(2)
          : 't=' + tp.toFixed(2) + 's | s(t)=' + vp.toFixed(2);
        drawVerticalProbe(p, pointer.x, midY - vp * amp, tip, stemColor);
        if (readoutEl) readoutEl.textContent = 'f₀=' + f0.toFixed(2) + ' Hz · f_s=' + fs.toFixed(1) + ' Hz · ' + (isAliased ? 'f_alias=' + Math.abs(fAlias).toFixed(2) + ' Hz' : 'Tam Yeniden Kurulum');
      } else if (readoutEl) {
        readoutEl.textContent = 'f₀ = ' + f0.toFixed(2) + ' Hz  ·  f_s = ' + fs.toFixed(1) + ' Hz  ·  T_s = ' + (1000 / fs).toFixed(0) + ' ms';
      }
    }

    /* ==================== HÖMA 3 RENDERERS (3 MODES) ==================== */
    function drawHomaVortex(p, vals, dt) {
      var cx = vortexCenter.nx;
      var cy = vortexCenter.ny;
      var gamma = vals.gamma;
      var source = vals.source;
      var speed = vals.speed;

      setStatusChip('rot_z ≈ ' + (2 * gamma).toFixed(1) + ' · div ≈ ' + (2 * source).toFixed(1), 'ok');

      function fieldAt(nx, ny) {
        var aspect = w / h;
        var dx = (nx - cx) * aspect;
        var dy = ny - cy;
        var r2 = dx * dx + dy * dy + 0.035;
        var vx = (-gamma * dy + source * dx) / r2 * 0.14;
        var vy = (gamma * dx + source * dy) / r2 * 0.14;
        return { vx: vx, vy: vy };
      }

      // Vector grid
      var cols = Math.max(11, Math.round(w / 44));
      var rows = Math.max(5, Math.round(h / 36));
      ctx.lineWidth = 1.25;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var nx = (c + 0.5) / cols;
          var ny = (r + 0.5) / rows;
          var f = fieldAt(nx, ny);
          var mag = Math.hypot(f.vx, f.vy) || 1e-4;
          var len = clamp(6 + mag * 6, 6, 15);
          var ux = f.vx / mag;
          var uy = f.vy / mag;
          var x0 = nx * w - ux * len * 0.5;
          var y0 = ny * h - uy * len * 0.5;
          var x1 = nx * w + ux * len * 0.5;
          var y1 = ny * h + uy * len * 0.5;
          var near = Math.hypot(nx - cx, ny - cy) < 0.25;
          ctx.strokeStyle = near ? p.accent : p.axis;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          var ah = 3.8;
          ctx.moveTo(x1 - ux * ah - uy * ah * 0.65, y1 - uy * ah + ux * ah * 0.65);
          ctx.lineTo(x1, y1);
          ctx.lineTo(x1 - ux * ah + uy * ah * 0.65, y1 - uy * ah - ux * ah * 0.65);
          ctx.stroke();
        }
      }

      // Advected streamline particles
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 1.65;
      for (var i = 0; i < particles.length; i++) {
        var pt = particles[i];
        var v = fieldAt(pt.x, pt.y);
        var m = Math.hypot(v.vx, v.vy) || 1;
        var prevX = pt.x * w;
        var prevY = pt.y * h;
        if (isPlaying && dt > 0) {
          pt.x += (v.vx / m) * dt * 0.14 * speed;
          pt.y += (v.vy / m) * dt * 0.14 * speed;
          pt.life += dt * 0.42 * speed;
        }
        if (pt.x < 0 || pt.x > 1 || pt.y < 0 || pt.y > 1 || pt.life > 1) {
          pt.x = Math.random();
          pt.y = Math.random();
          pt.life = 0;
          continue;
        }
        ctx.globalAlpha = Math.sin(pt.life * Math.PI) * 0.72;
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(pt.x * w + (v.vx / m) * 8, pt.y * h + (v.vy / m) * 8);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Draggable Singularity Center Handle
      var ringX = cx * w;
      var ringY = cy * h;
      ctx.fillStyle = p.dark ? 'rgba(140, 149, 255, 0.16)' : 'rgba(67, 56, 202, 0.10)';
      ctx.beginPath();
      ctx.arc(ringX, ringY, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(ringX, ringY, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(ringX, ringY, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // 1:1 EXACT PIXEL-LOCKED CURSOR PROBE VECTOR!
      if (pointer.inside) {
        var pnx = pointer.x / w;
        var pny = pointer.y / h;
        var pf = fieldAt(pnx, pny);
        var pm = Math.hypot(pf.vx, pf.vy) || 1e-4;
        var plen = clamp(18 + pm * 10, 18, 36);
        var ex = pointer.x + (pf.vx / pm) * plen;
        var ey = pointer.y + (pf.vy / pm) * plen;

        ctx.strokeStyle = p.secondary;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(ex, ey);
        ctx.stroke();

        ctx.fillStyle = p.secondary;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 4, 0, Math.PI * 2);
        ctx.fill();

        drawCursorTooltip(p, pointer.x, pointer.y, 'F = (' + pf.vx.toFixed(2) + ', ' + (-pf.vy).toFixed(2) + ') | |F|=' + pm.toFixed(2));
        if (readoutEl) readoutEl.textContent = 'İmleç (' + (pnx * 2 - 1).toFixed(2) + ', ' + (1 - pny * 2).toFixed(2) + ')  ·  |F| = ' + pm.toFixed(2) + '  ·  Merkez: sürükle';
      } else if (readoutEl) {
        readoutEl.textContent = 'Γ = ' + gamma.toFixed(1) + '  ·  q = ' + source.toFixed(1) + '  ·  Merkez (' + (cx * 2 - 1).toFixed(2) + ', ' + (1 - cy * 2).toFixed(2) + ')';
      }
    }

    function drawHomaPotential(p, vals) {
      var sep = vals.sep;
      var q2 = vals.q2;
      var rings = Math.round(vals.rings);
      var p1x = (0.5 - sep) * w;
      var p2x = (0.5 + sep) * w;
      var py = h * 0.50;

      setStatusChip('Konservatif · rot(∇φ) = 0', 'ok');

      function phiAt(px, pyIn) {
        var r1 = Math.hypot(px - p1x, pyIn - py) / Math.min(w, h) + 0.04;
        var r2 = Math.hypot(px - p2x, pyIn - py) / Math.min(w, h) + 0.04;
        return 1 / r1 + q2 / r2;
      }

      function gradAt(px, pyIn) {
        var eps = 2;
        var gx = (phiAt(px + eps, pyIn) - phiAt(px - eps, pyIn)) / (2 * eps);
        var gy = (phiAt(px, pyIn + eps) - phiAt(px, pyIn - eps)) / (2 * eps);
        return { gx: gx, gy: gy };
      }

      // Draw crisp equipotential circles around poles
      ctx.lineWidth = 1;
      for (var k = 1; k <= rings; k++) {
        var rad = k * (h * 0.095);
        ctx.strokeStyle = p.dark ? 'rgba(140, 149, 255, 0.22)' : 'rgba(67, 56, 202, 0.18)';
        ctx.beginPath();
        ctx.arc(p1x, py, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = q2 < 0
          ? (p.dark ? 'rgba(45, 212, 191, 0.22)' : 'rgba(9, 99, 92, 0.18)')
          : (p.dark ? 'rgba(140, 149, 255, 0.22)' : 'rgba(67, 56, 202, 0.18)');
        ctx.beginPath();
        ctx.arc(p2x, py, rad * clamp(Math.abs(q2), 0.35, 1.3), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Gradient vector grid
      var cols = Math.max(10, Math.round(w / 50));
      var rows = Math.max(5, Math.round(h / 38));
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1.2;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var gx = ((c + 0.5) / cols) * w;
          var gy = ((r + 0.5) / rows) * h;
          var g = gradAt(gx, gy);
          var m = Math.hypot(g.gx, g.gy) || 1e-6;
          var ux = g.gx / m;
          var uy = g.gy / m;
          var len = 11;
          ctx.beginPath();
          ctx.moveTo(gx - ux * len * 0.5, gy - uy * len * 0.5);
          ctx.lineTo(gx + ux * len * 0.5, gy + uy * len * 0.5);
          ctx.stroke();
        }
      }

      // Draw poles
      [
        { x: p1x, lbl: '+1', col: p.accent },
        { x: p2x, lbl: (q2 >= 0 ? '+' : '') + q2.toFixed(1), col: q2 < 0 ? p.secondary : p.accent }
      ].forEach(function (pole) {
        ctx.fillStyle = pole.col;
        ctx.beginPath();
        ctx.arc(pole.x, py, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = p.ink;
        ctx.font = '700 10px ui-monospace, monospace';
        ctx.fillText(pole.lbl, pole.x - 10, py - 11);
      });

      // 1:1 Pixel-Locked Gradient Probe right at mouse tip!
      if (pointer.inside) {
        var phiVal = phiAt(pointer.x, pointer.y);
        var gv = gradAt(pointer.x, pointer.y);
        var gm = Math.hypot(gv.gx, gv.gy) || 1e-6;
        var gLen = clamp(20 + gm * 550, 20, 42);
        var ax = pointer.x + (gv.gx / gm) * gLen;
        var ay = pointer.y + (gv.gy / gm) * gLen;

        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(ax, ay);
        ctx.stroke();

        ctx.fillStyle = p.accent;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 4.2, 0, Math.PI * 2);
        ctx.fill();

        drawCursorTooltip(p, pointer.x, pointer.y, 'φ = ' + phiVal.toFixed(2) + ' | |∇φ| = ' + (gm * 100).toFixed(1));
        if (readoutEl) readoutEl.textContent = 'φ(x,y) = ' + phiVal.toFixed(2) + '  ·  ∇φ = (' + (gv.gx * 100).toFixed(1) + ', ' + (-gv.gy * 100).toFixed(1) + ')';
      } else if (readoutEl) {
        readoutEl.textContent = 'Dipol d = ' + sep.toFixed(2) + '  ·  q₂ = ' + q2.toFixed(1) + '  ·  Eş-potansiyele dik ∇φ';
      }
    }

    function drawHomaHeat(p, vals) {
      var padL = 24;
      var padR = 24;
      var plotW = Math.max(140, w - padL - padR);
      var midY = Math.round(h * 0.54);
      var amp = Math.round(h * 0.34);

      var mode = Math.round(vals.mode);
      var kappa = vals.kappa;
      var mix = vals.mix;
      var tCycle = (phase * 0.65) % 4.0;

      setStatusChip('Mod 1 + Mod ' + mode + ' · t = ' + tCycle.toFixed(1) + ' s', 'ok');

      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padL, midY + 0.5);
      ctx.lineTo(padL + plotW, midY + 0.5);
      ctx.moveTo(padL + 0.5, 16);
      ctx.lineTo(padL + 0.5, h - 16);
      ctx.stroke();

      function evalInit(u) {
        return Math.sin(Math.PI * u) + mix * Math.sin(mode * Math.PI * u);
      }
      function evalHeat(u) {
        var d1 = Math.exp(-kappa * tCycle);
        var dn = Math.exp(-kappa * mode * mode * tCycle);
        return d1 * Math.sin(Math.PI * u) + mix * dn * Math.sin(mode * Math.PI * u);
      }

      var norm = 1 + mix;

      // Dashed initial profile t = 0
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var ix = 0; ix <= plotW; ix += 2) {
        var ui = ix / plotW;
        var yi = midY - (evalInit(ui) / norm) * amp;
        if (ix === 0) ctx.moveTo(padL + ix, yi);
        else ctx.lineTo(padL + ix, yi);
      }
      ctx.stroke();
      ctx.restore();

      // Current heat profile u(x, t)
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var hx = 0; hx <= plotW; hx += 1.5) {
        var uh = hx / plotW;
        var yh = midY - (evalHeat(uh) / norm) * amp;
        if (hx === 0) ctx.moveTo(padL + hx, yh);
        else ctx.lineTo(padL + hx, yh);
      }
      ctx.stroke();

      if (pointer.inside && pointer.x >= padL && pointer.x <= padL + plotW) {
        var up = (pointer.x - padL) / plotW;
        var vp = evalHeat(up);
        drawVerticalProbe(p, pointer.x, midY - (vp / norm) * amp, 'x=' + up.toFixed(2) + 'π | u(x,t)=' + vp.toFixed(2), p.accent);
        if (readoutEl) readoutEl.textContent = 'x = ' + up.toFixed(2) + 'π  ·  u(x,t) = ' + vp.toFixed(3) + '  ·  u(x,0) = ' + evalInit(up).toFixed(2);
      } else if (readoutEl) {
        readoutEl.textContent = 'n = ' + mode + '  ·  κ = ' + kappa.toFixed(2) + '  ·  Yüksek mod n² = ' + (mode * mode) + '× hızlı sönümlenir';
      }
    }

    /* ==================== GET1 RENDERERS (3 MODES) ==================== */
    function drawGet1Phasor3(p, vals) {
      var circleX = w > 520 ? Math.round(Math.min(138, w * 0.19)) : Math.round(w * 0.25);
      var midY = Math.round(h * 0.50);
      var radius = Math.min(Math.round(h * 0.34), Math.round(circleX - 22));
      var waveStartX = circleX + radius + 30;
      var waveW = Math.max(100, w - waveStartX - 20);

      var uPeak = vals.uPeak;
      var dPhiDeg = vals.dPhi;
      var dPhiRad = (dPhiDeg * Math.PI) / 180;
      var rEff = radius * (0.48 + ((uPeak - 100) / 300) * 0.50);
      var theta = manualPhasorAngle !== null ? manualPhasorAngle : phase * 1.45 * vals.speed;
      var deg = (((theta * 180) / Math.PI) % 360 + 360) % 360;

      var balanced = Math.round(dPhiDeg) === 120;
      setStatusChip(balanced ? 'Simetrik · Σuₖ(t) = 0' : 'Asimetrik · Δφ = ' + Math.round(dPhiDeg) + '°', balanced ? 'ok' : 'warn');

      // Circle + axes
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(circleX, midY, radius, 0, Math.PI * 2);
      ctx.moveTo(circleX - radius - 8, midY + 0.5);
      ctx.lineTo(circleX + radius + 8, midY + 0.5);
      ctx.moveTo(circleX + 0.5, midY - radius - 8);
      ctx.lineTo(circleX + 0.5, midY + radius + 8);
      ctx.moveTo(waveStartX, midY + 0.5);
      ctx.lineTo(waveStartX + waveW, midY + 0.5);
      ctx.moveTo(waveStartX + 0.5, 16);
      ctx.lineTo(waveStartX + 0.5, h - 16);
      ctx.stroke();

      var phases = [
        { off: 0, col: p.accent, name: 'L1' },
        { off: -dPhiRad, col: p.secondary, name: 'L2' },
        { off: dPhiRad, col: p.tertiary, name: 'L3' }
      ];

      phases.forEach(function (ph) {
        var ang = theta + ph.off;
        var tipX = circleX + Math.cos(ang) * rEff;
        var tipY = midY - Math.sin(ang) * rEff;

        ctx.strokeStyle = ph.col;
        ctx.lineWidth = ph.off === 0 ? 2.1 : 1.4;
        ctx.globalAlpha = ph.off === 0 ? 1 : 0.78;
        ctx.beginPath();
        for (var x = 0; x <= waveW; x += 2) {
          var wt = (x / waveW) * Math.PI * 3.5;
          var wy = midY - Math.sin(ang - wt) * rEff;
          if (x === 0) ctx.moveTo(waveStartX + x, wy);
          else ctx.lineTo(waveStartX + x, wy);
        }
        ctx.stroke();

        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1;
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(waveStartX, tipY);
        ctx.stroke();
        ctx.restore();

        ctx.globalAlpha = 1;
        ctx.strokeStyle = ph.col;
        ctx.lineWidth = ph.off === 0 ? 2.3 : 1.6;
        ctx.beginPath();
        ctx.moveTo(circleX, midY);
        ctx.lineTo(tipX, tipY);
        ctx.stroke();

        ctx.fillStyle = ph.col;
        ctx.beginPath();
        ctx.arc(tipX, tipY, ph.off === 0 ? 4.5 : 3.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // 1:1 Hover Probe on Wave Side!
      if (pointer.inside && pointer.x >= waveStartX && pointer.x <= waveStartX + waveW) {
        var wtP = ((pointer.x - waveStartX) / waveW) * Math.PI * 3.5;
        var u1 = uPeak * Math.sin(theta - wtP);
        var u2 = uPeak * Math.sin(theta - dPhiRad - wtP);
        var u3 = uPeak * Math.sin(theta + dPhiRad - wtP);
        var y1 = midY - Math.sin(theta - wtP) * rEff;
        drawVerticalProbe(p, pointer.x, y1, 'u₁=' + u1.toFixed(0) + 'V · u₂=' + u2.toFixed(0) + 'V · u₃=' + u3.toFixed(0) + 'V', p.accent);
        if (readoutEl) readoutEl.textContent = 'u₁=' + u1.toFixed(0) + 'V · u₂=' + u2.toFixed(0) + 'V · u₃=' + u3.toFixed(0) + 'V · Σu=' + (u1 + u2 + u3).toFixed(0) + 'V';
      } else if (readoutEl) {
        readoutEl.textContent = 'φ₁ = ' + deg.toFixed(0) + '°  ·  Δφ = ' + Math.round(dPhiDeg) + '°  ·  Û = ' + Math.round(uPeak) + ' V  ·  U_eff = ' + (uPeak / Math.SQRT2).toFixed(0) + ' V';
      }
    }

    function drawGet1Rc(p, vals) {
      var circleX = w > 520 ? Math.round(Math.min(138, w * 0.19)) : Math.round(w * 0.25);
      var midY = Math.round(h * 0.50);
      var radius = Math.min(Math.round(h * 0.34), Math.round(circleX - 22));
      var waveStartX = circleX + radius + 30;
      var waveW = Math.max(100, w - waveStartX - 20);

      var ratio = vals.ratio; // f / f_g
      var uIn = vals.uIn;
      var cycles = vals.cycles;
      var gain = 1 / Math.sqrt(1 + ratio * ratio);
      var db = 20 * Math.log10(gain);
      var phiLag = -Math.atan(ratio); // negative lag in radians
      var phiDeg = (phiLag * 180) / Math.PI;

      setStatusChip('|H| = ' + gain.toFixed(2) + ' (' + db.toFixed(1) + ' dB) · φ = ' + phiDeg.toFixed(1) + '°', Math.abs(ratio - 1) < 0.15 ? 'ok' : '');

      // Axes + phasor circle
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(circleX, midY, radius, 0, Math.PI * 2);
      ctx.moveTo(circleX - radius - 8, midY + 0.5);
      ctx.lineTo(circleX + radius + 8, midY + 0.5);
      ctx.moveTo(circleX + 0.5, midY - radius - 8);
      ctx.lineTo(circleX + 0.5, midY + radius + 8);
      ctx.moveTo(waveStartX, midY + 0.5);
      ctx.lineTo(waveStartX + waveW, midY + 0.5);
      ctx.moveTo(waveStartX + 0.5, 16);
      ctx.lineTo(waveStartX + 0.5, h - 16);
      ctx.stroke();

      // Input phasor u1 (horizontal reference + rotation)
      var baseAng = phase * 1.3;
      var inTipX = circleX + Math.cos(baseAng) * radius;
      var inTipY = midY - Math.sin(baseAng) * radius;
      var outTipX = circleX + Math.cos(baseAng + phiLag) * radius * gain;
      var outTipY = midY - Math.sin(baseAng + phiLag) * radius * gain;

      // Phasor arrows
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(circleX, midY);
      ctx.lineTo(inTipX, inTipY);
      ctx.stroke();

      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(circleX, midY);
      ctx.lineTo(outTipX, outTipY);
      ctx.stroke();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(outTipX, outTipY, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Input wave u1(t) (dashed)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for (var ix = 0; ix <= waveW; ix += 2) {
        var wt = (ix / waveW) * Math.PI * 2 * cycles;
        var iy = midY - Math.sin(baseAng - wt) * radius;
        if (ix === 0) ctx.moveTo(waveStartX + ix, iy);
        else ctx.lineTo(waveStartX + ix, iy);
      }
      ctx.stroke();
      ctx.restore();

      // Output wave u2(t) (solid teal)
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var ox = 0; ox <= waveW; ox += 1.5) {
        var wto = (ox / waveW) * Math.PI * 2 * cycles;
        var oy = midY - Math.sin(baseAng + phiLag - wto) * radius * gain;
        if (ox === 0) ctx.moveTo(waveStartX + ox, oy);
        else ctx.lineTo(waveStartX + ox, oy);
      }
      ctx.stroke();

      if (pointer.inside && pointer.x >= waveStartX && pointer.x <= waveStartX + waveW) {
        var wtP = ((pointer.x - waveStartX) / waveW) * Math.PI * 2 * cycles;
        var v1 = uIn * Math.sin(baseAng - wtP);
        var v2 = uIn * gain * Math.sin(baseAng + phiLag - wtP);
        drawVerticalProbe(p, pointer.x, midY - (v2 / uIn) * radius, 'u₁=' + v1.toFixed(1) + 'V → u₂=' + v2.toFixed(1) + 'V', p.accent);
        if (readoutEl) readoutEl.textContent = 'u₁ = ' + v1.toFixed(2) + ' V  ·  u₂ = ' + v2.toFixed(2) + ' V  ·  |H(f)| = ' + gain.toFixed(3) + ' (' + db.toFixed(1) + ' dB)';
      } else if (readoutEl) {
        readoutEl.textContent = 'f/f_g = ' + ratio.toFixed(1) + '  ·  Û₂ = ' + (uIn * gain).toFixed(2) + ' V  ·  Faz φ = ' + phiDeg.toFixed(1) + '°';
      }
    }

    function drawGet1Euler(p, vals) {
      var splitX = w > 540 ? Math.round(w * 0.58) : w;
      var originX = Math.round(splitX * 0.50);
      var originY = Math.round(h * 0.50);
      var unitR = Math.min(Math.round(h * 0.27), Math.round(originX * 0.52));

      var r = vals.r;
      var deg = vals.deg;
      var rad = (deg * Math.PI) / 180;
      var k = Math.round(vals.pow);

      var re = r * Math.cos(rad);
      var im = r * Math.sin(rad);
      var rk = Math.pow(r, k);
      var radK = rad * k;
      var reK = rk * Math.cos(radK);
      var imK = rk * Math.sin(radK);

      var qNum = (re >= 0 && im >= 0) ? 'I' : (re < 0 && im >= 0 ? 'II' : (re < 0 && im < 0 ? 'III' : 'IV'));
      setStatusChip(qNum + '. Bölge · |z| = ' + r.toFixed(2) + ' · φ = ' + Math.round(deg) + '°', 'ok');

      // Axes + unit circle |z| = 1
      ctx.strokeStyle = p.axis;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(20, originY + 0.5);
      ctx.lineTo(splitX - 18, originY + 0.5);
      ctx.moveTo(originX + 0.5, 16);
      ctx.lineTo(originX + 0.5, h - 16);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = p.muted;
      ctx.beginPath();
      ctx.arc(originX, originY, unitR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = p.muted;
      ctx.font = '600 10px Manrope, sans-serif';
      ctx.fillText('Im{z}', originX + 7, 26);
      ctx.fillText('Re{z}', splitX - 48, originY - 6);
      ctx.fillText('|z|=1', originX + unitR + 4, originY + 13);

      // z^k vector (secondary color)
      var zkX = originX + clamp(reK, -2.4, 2.4) * unitR;
      var zkY = originY - clamp(imK, -1.65, 1.65) * unitR;
      ctx.strokeStyle = p.tertiary;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(zkX, zkY);
      ctx.stroke();
      ctx.fillStyle = p.tertiary;
      ctx.beginPath();
      ctx.arc(zkX, zkY, 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('z^' + k, zkX + 7, zkY - 5);

      // Primary draggable z vector
      var zX = originX + re * unitR;
      var zY = originY - im * unitR;

      // Cartesian projection legs
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = p.secondary;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(zX, originY);
      ctx.lineTo(zX, zY);
      ctx.lineTo(originX, zY);
      ctx.stroke();
      ctx.restore();

      // Angle arc
      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(originX, originY, Math.min(26, r * unitR * 0.5), 0, -rad, rad > 0);
      ctx.stroke();

      ctx.strokeStyle = p.accent;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(originX, originY);
      ctx.lineTo(zX, zY);
      ctx.stroke();

      // Draggable handle glow ring
      ctx.fillStyle = p.dark ? 'rgba(45, 212, 191, 0.20)' : 'rgba(9, 99, 92, 0.14)';
      ctx.beginPath();
      ctx.arc(zX, zY, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(zX, zY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.ink;
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText('z', zX + 9, zY - 6);

      // Right numeric Euler readout panel
      if (w > 540) {
        var rx0 = splitX + 18;
        ctx.strokeStyle = p.axis;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(splitX + 0.5, 14);
        ctx.lineTo(splitX + 0.5, h - 14);
        ctx.stroke();

        ctx.fillStyle = p.muted;
        ctx.font = '700 10.5px Manrope, sans-serif';
        ctx.fillText('KARTEZYEN & EULER FORMU', rx0, 34);

        ctx.fillStyle = p.ink;
        ctx.font = '600 12.5px ui-monospace, Consolas, monospace';
        var signIm = im >= 0 ? ' + j' : ' − j';
        ctx.fillText('z   = ' + re.toFixed(2) + signIm + Math.abs(im).toFixed(2), rx0, 62);
        ctx.fillText('z   = ' + r.toFixed(2) + ' · e^(j·' + Math.round(deg) + '°)', rx0, 86);

        ctx.fillStyle = p.tertiary;
        var signImK = imK >= 0 ? ' + j' : ' − j';
        ctx.fillText('z^' + k + ' = ' + reK.toFixed(2) + signImK + Math.abs(imK).toFixed(2), rx0, 120);
        ctx.fillText('|z^' + k + '| = ' + rk.toFixed(2) + '  ∠ ' + Math.round(deg * k) + '°', rx0, 144);

        ctx.fillStyle = p.muted;
        ctx.font = '500 11px Manrope, sans-serif';
        ctx.fillText('Sol düzlemde z ucunu sürükleyerek değiştir', rx0, h - 26);
      }

      if (pointer.inside && pointer.x <= splitX) {
        var mRe = (pointer.x - originX) / unitR;
        var mIm = (originY - pointer.y) / unitR;
        drawCursorTooltip(p, pointer.x, pointer.y, mRe.toFixed(2) + (mIm >= 0 ? '+j' : '−j') + Math.abs(mIm).toFixed(2));
      }
      if (readoutEl) {
        readoutEl.textContent = 'z = ' + re.toFixed(2) + (im >= 0 ? ' + j' : ' − j') + Math.abs(im).toFixed(2) + '  ·  z^' + k + ' = ' + rk.toFixed(2) + ' ∠ ' + Math.round(deg * k) + '°';
      }
    }

    /* ==================== MASTER RENDER LOOP ==================== */
    function drawFrame(dt) {
      if (!w || !h) return;
      var p = palette();
      var ex = getExample();
      var vals = getParams(activeChannel, ex);

      drawDraftingGrid(p);

      if (activeChannel === 'et3') {
        if (ex.id === 'rlc') drawEt3Rlc(p, vals);
        else if (ex.id === 'fourier') drawEt3Fourier(p, vals);
        else drawEt3Aliasing(p, vals);
      } else if (activeChannel === 'homa3') {
        if (ex.id === 'vortex') drawHomaVortex(p, vals, dt);
        else if (ex.id === 'potential') drawHomaPotential(p, vals);
        else drawHomaHeat(p, vals);
      } else {
        if (ex.id === 'phasor3') drawGet1Phasor3(p, vals);
        else if (ex.id === 'rc') drawGet1Rc(p, vals);
        else drawGet1Euler(p, vals);
      }
    }

    function tick(now) {
      rafId = null;
      if (!isVisible || !isPlaying) return;
      var dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      phase += dt;
      drawFrame(dt);
      rafId = window.requestAnimationFrame(tick);
    }

    function ensureRunning() {
      if (isPlaying && isVisible && !rafId) {
        lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function stopLoop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    /* ==================== EVENT BINDINGS ==================== */
    function switchChannel(chId) {
      if (!CHANNELS[chId]) return;
      activeChannel = chId;
      manualPhasorAngle = null;
      syncAllUi();
      drawFrame(0);
    }

    chTabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchChannel(btn.getAttribute('data-bench-ch'));
      });
    });

    courseBands.forEach(function (band) {
      var ch = band.getAttribute('data-course-channel');
      if (!ch || !CHANNELS[ch]) return;
      band.addEventListener('mouseenter', function () {
        if (activeChannel !== ch) switchChannel(ch);
      });
      band.addEventListener('focusin', function () {
        if (activeChannel !== ch) switchChannel(ch);
      });
    });

    function updatePointerFromEvent(ev) {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      pointer.inside = true;
      pointer.x = ev.clientX - r.left;
      pointer.y = ev.clientY - r.top;
    }

    canvas.addEventListener('pointermove', function (ev) {
      updatePointerFromEvent(ev);
      if (pointer.dragging) {
        handleDirectDrag();
      } else {
        drawFrame(0);
      }
    });

    canvas.addEventListener('pointerdown', function (ev) {
      updatePointerFromEvent(ev);
      pointer.dragging = true;
      if (stage) stage.classList.add('is-dragging');
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      }
      handleDirectDrag();
      drawFrame(0);
    });

    function endDrag(ev) {
      if (!pointer.dragging) return;
      pointer.dragging = false;
      if (stage) stage.classList.remove('is-dragging');
      if (ev && canvas.releasePointerCapture) {
        try { canvas.releasePointerCapture(ev.pointerId); } catch (e) {}
      }
    }

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', function () {
      if (!pointer.dragging) {
        pointer.inside = false;
        drawFrame(0);
      }
    });

    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        if (isPlaying) manualPhasorAngle = null;
        syncPlayUi();
        if (isPlaying) ensureRunning();
        else stopLoop();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetCurrentExample);
    }

    if (typeof IntersectionObserver === 'function') {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          isVisible = e.isIntersecting;
          if (isVisible) {
            drawFrame(0);
            ensureRunning();
          } else {
            stopLoop();
          }
        });
      }, { threshold: 0.05 }).observe(root);
    }

    if (typeof MutationObserver === 'function') {
      new MutationObserver(function () {
        drawFrame(0);
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopLoop();
      else ensureRunning();
    });

    // Expose clean API for programmatic verification
    window.RWTHSignalBench = {
      getState: function () {
        var ex = getExample();
        return {
          channel: activeChannel,
          example: ex.id,
          params: Object.assign({}, getParams(activeChannel, ex)),
          pointer: Object.assign({}, pointer),
          isPlaying: isPlaying
        };
      },
      switchChannel: switchChannel,
      selectExample: function (exId) {
        var ch = getChannel();
        for (var i = 0; i < ch.examples.length; i++) {
          if (ch.examples[i].id === exId) {
            activeExampleIdx[ch.id] = i;
            syncAllUi();
            drawFrame(0);
            return true;
          }
        }
        return false;
      },
      setParam: setParamValue
    };

    syncAllUi();
    syncPlayUi();
    resize();
    ensureRunning();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSignalBench);
  } else {
    initSignalBench();
  }
})();
