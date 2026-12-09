(function () {
  'use strict';

  const DATA = window.HM3_WATCHLIST_DATA;
  if (!DATA) return;

  const STORAGE_THEME = 'rwth_hub_theme_v1';
  const STORAGE_SIDEBAR = 'rwth_sidebar_collapsed_v1';
  const STORAGE_DONE = 'rwth_hm3_videos_done_v1';
  const STORAGE_ACTIVE = 'rwth_hm3_videos_active_v1';

  const ICON_SUN = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><line x1="12" y1="2" x2="12" y2="5"></line><line x1="12" y1="19" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"></line><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="5" y2="12"></line><line x1="19" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"></line><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"></line></svg>';
  const ICON_MOON = '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  const ICON_PLAY = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
  const ICON_CHECK = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  const ICON_EXT = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>';
  const ICON_LIST = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>';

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
    return String(s || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLocaleLowerCase('tr-TR').replace(/\u0307/g, '');
  }
  function openConfirmModal(title, message, onConfirm) {
    let bd = document.getElementById('izConfirmBackdrop');
    if (bd) bd.remove();
    bd = document.createElement('div');
    bd.id = 'izConfirmBackdrop';
    bd.style.cssText = 'position:fixed;inset:0;z-index:9992;background:rgba(7,10,18,.58);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:16px';
    bd.innerHTML =
      '<div role="dialog" aria-modal="true" style="width:100%;max-width:410px;background:var(--surface,#fff);color:var(--text,#0f172a);border:1px solid var(--border-strong,#cbd5e1);border-radius:14px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,.35)">' +
        '<h3 style="margin:0 0 8px;font-size:16px;font-weight:700">' + escHtml(title) + '</h3>' +
        '<p style="margin:0 0 18px;font-size:13.5px;line-height:1.55;color:var(--text-muted,#475569)">' + escHtml(message) + '</p>' +
        '<div style="display:flex;justify-content:flex-end;gap:8px">' +
          '<button type="button" class="iz-btn subtle" id="izModalCancel">Vazgeç</button>' +
          '<button type="button" class="iz-btn primary" id="izModalOk">Evet, Sıfırla</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bd);
    const close = () => { if (bd && bd.parentNode) bd.parentNode.removeChild(bd); };
    bd.addEventListener('click', (e) => { if (e.target === bd) close(); });
    bd.querySelector('#izModalCancel').addEventListener('click', close);
    bd.querySelector('#izModalOk').addEventListener('click', () => { close(); onConfirm(); });
    const onEsc = (e) => { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onEsc); } };
    document.addEventListener('keydown', onEsc);
  }
  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  /* ---------- STATE ---------- */
  const savedDone = safeJsonParse(safeGet(STORAGE_DONE, '[]'), []);
  const watchedSet = new Set(Array.isArray(savedDone) ? savedDone : []);

  function resolveViewFromHash() {
    const raw = decodeURIComponent((window.location.hash || '').replace(/^#/, '')).split('/')[0].trim();
    if (!raw) return null;
    if (raw === 'overview') return 'overview';
    if (DATA.CHAPTERS.some((c) => c.id === raw)) return raw;
    return null;
  }

  const hashInit = resolveViewFromHash();
  let activeView = hashInit || safeGet(STORAGE_ACTIVE, 'overview');
  if (activeView !== 'overview' && !DATA.CHAPTERS.some((c) => c.id === activeView)) {
    activeView = 'overview';
  }

  const filterState = {
    tier: 'all',     // 'all' | '1' | '2' | '3' | 'unwatched'
    lang: 'all'      // 'all' | 'TR' | 'DE' | 'EN'
  };

  function persistDone() {
    safeSet(STORAGE_DONE, JSON.stringify(Array.from(watchedSet)));
  }

  function getAllVideosFlat() {
    const out = [];
    DATA.CHAPTERS.forEach((ch) => {
      ch.videos.forEach((vid, idx) => {
        out.push({ chapter: ch, video: vid, chapterStep: idx + 1 });
      });
    });
    return out;
  }

  function getStats() {
    const all = getAllVideosFlat();
    const total = all.length;
    let done = 0;
    const tierTotals = { 1: 0, 2: 0, 3: 0 };
    const tierDone = { 1: 0, 2: 0, 3: 0 };

    all.forEach(({ video }) => {
      tierTotals[video.tier] = (tierTotals[video.tier] || 0) + 1;
      if (watchedSet.has(video.id)) {
        done++;
        tierDone[video.tier] = (tierDone[video.tier] || 0) + 1;
      }
    });

    const nextItem = all.find(({ video }) => !watchedSet.has(video.id)) || null;
    return { total, done, tierTotals, tierDone, nextItem };
  }

  function getChapterStats(ch) {
    const total = ch.videos.length;
    let done = 0;
    const tTotal = { 1: 0, 2: 0, 3: 0 };
    const tDone = { 1: 0, 2: 0, 3: 0 };
    ch.videos.forEach((vid) => {
      tTotal[vid.tier]++;
      if (watchedSet.has(vid.id)) {
        done++;
        tDone[vid.tier]++;
      }
    });
    return { total, done, pct: total ? Math.round((done / total) * 100) : 0, tTotal, tDone };
  }

  /* ---------- RENDER: TOPBAR PROGRESS & SIDEBAR ---------- */
  function updateTopProgress() {
    const stats = getStats();
    const pt = document.getElementById('progressText');
    const pb = document.getElementById('progressBar');
    if (pt) pt.textContent = `${stats.done} / ${stats.total} Video`;
    if (pb) pb.style.width = `${stats.total ? Math.round((stats.done / stats.total) * 100) : 0}%`;
  }

  function renderSidebar() {
    const mount = document.getElementById('sidebarNavMount');
    if (!mount) return;

    const groups = [
      { id: 'vektor', title: 'Kap. 1–6 · Vektör Analizi & İntegraller' },
      { id: 'analiz', title: 'Kap. 7–9 · Analiz, Fourier & Stokastik' },
      { id: 'final', title: 'Sınav Kapanışı' }
    ];

    let html = `
      <div class="nav-group">
        <div class="nav-group-title">Başlangıç</div>
        <button class="nav-item ${activeView === 'overview' ? 'active' : ''}" data-view="overview" type="button">
          <span class="nav-item-main"><span class="nav-code">00</span><span class="nav-label">Genel Bakış &amp; Sıradaki Video</span></span>
        </button>
      </div>
    `;

    groups.forEach((g) => {
      const chs = DATA.CHAPTERS.filter((c) => c.group === g.id);
      if (!chs.length) return;
      html += `<div class="nav-group"><div class="nav-group-title">${escHtml(g.title)}</div>`;
      chs.forEach((ch) => {
        const st = getChapterStats(ch);
        const isDone = st.total > 0 && st.done === st.total;
        const shortLabel = ch.title.replace(/^Kapitel \d+\s+—\s+/, '').replace(/^Final\s+—\s+/, '');
        html += `
          <button class="nav-item ${activeView === ch.id ? 'active' : ''} ${isDone ? 'done' : ''}" data-view="${escHtml(ch.id)}" type="button">
            <span class="nav-item-main">
              <span class="nav-code">${escHtml(ch.code)}</span>
              <span class="nav-label">${escHtml(shortLabel)}</span>
            </span>
            <span class="nav-count">${isDone ? '✓' : `${st.done}/${st.total}`}</span>
          </button>
        `;
      });
      html += `</div>`;
    });

    mount.innerHTML = html;
  }

  /* ---------- RENDER: VIDEO ROW ---------- */
  function renderVideoRow(video, stepNum, extraChapterBadge) {
    const watched = watchedSet.has(video.id);
    const tierInfo = DATA.TIERS[video.tier];
    return `
      <div class="iz-video-row ${watched ? 'is-watched' : ''}" data-vid="${escHtml(video.id)}">
        <button class="iz-check-btn" type="button" data-toggle-vid="${escHtml(video.id)}" aria-pressed="${watched ? 'true' : 'false'}" title="${watched ? 'İzlenmedi olarak işaretle' : 'İzlendi olarak işaretle'}">
          ${ICON_CHECK}
        </button>
        <span class="iz-step-num">${pad2(stepNum)}</span>
        <div class="iz-video-main">
          <a class="iz-video-title-link" href="${escHtml(video.url)}" target="_blank" rel="noopener noreferrer">${escHtml(video.title)}</a>
          <div class="iz-video-meta">
            ${extraChapterBadge ? `<span class="iz-chip ref-chip">${escHtml(extraChapterBadge)}</span>` : ''}
            ${extraChapterBadge && tierInfo ? `<span class="iz-mini-pill t${video.tier}">${escHtml(tierInfo.badge)}</span>` : ''}
            <span class="iz-chip lang-${escHtml(video.lang)}">${escHtml(video.lang)}</span>
            <span class="iz-chip">${escHtml(video.channel)}</span>
            <span class="iz-chip ref-chip">${escHtml(video.ref)}</span>
          </div>
          ${video.note ? `<div class="iz-video-note">${escHtml(video.note)}</div>` : ''}
        </div>
        <a class="iz-btn watch" href="${escHtml(video.url)}" target="_blank" rel="noopener noreferrer">
          ${ICON_PLAY}
          <span>İzle</span>
        </a>
      </div>
    `;
  }

  /* ---------- RENDER: OVERVIEW ---------- */
  function renderOverview() {
    const stats = getStats();
    const pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

    let nextCardHtml = '';
    if (stats.nextItem) {
      const { chapter, video, chapterStep } = stats.nextItem;
      const tierInfo = DATA.TIERS[video.tier];
      nextCardHtml = `
        <section class="iz-next-card" aria-label="Sıradaki Video">
          <div class="iz-next-info">
            <div class="iz-next-eyebrow">
              <span>Sıradaki Video</span>
              <span>·</span>
              <span>${escHtml(chapter.code)} (${pad2(chapterStep)}/${chapter.videos.length})</span>
              <span>·</span>
              <span>${escHtml(tierInfo.badge)}</span>
            </div>
            <div class="iz-next-title">${escHtml(video.title)}</div>
            <div class="iz-next-meta">
              <span class="iz-chip lang-${escHtml(video.lang)}">${escHtml(video.lang)}</span>
              <span class="iz-chip">${escHtml(video.channel)}</span>
              <span class="iz-chip ref-chip">${escHtml(video.ref)}</span>
              ${video.note ? `<span>${escHtml(video.note)}</span>` : ''}
            </div>
          </div>
          <div class="iz-next-actions">
            <a class="iz-btn primary" href="${escHtml(video.url)}" target="_blank" rel="noopener noreferrer">${ICON_PLAY}<span>YouTube’da İzle</span></a>
            <button class="iz-btn" type="button" data-toggle-vid="${escHtml(video.id)}">${ICON_CHECK}<span>İzlendi İşaretle</span></button>
            <button class="iz-btn subtle" type="button" data-view="${escHtml(chapter.id)}">${escHtml(chapter.code)}’e Git →</button>
          </div>
        </section>
      `;
    } else {
      nextCardHtml = `
        <section class="iz-next-card" style="border-left-color:var(--accent-green)">
          <div class="iz-next-info">
            <div class="iz-next-eyebrow" style="color:var(--accent-green)">Tebrikler · %100 Tamamlandı</div>
            <div class="iz-next-title">Tüm HÖMA 3 İzlenecekler listesini bitirdin!</div>
            <div class="iz-next-meta">Artık Study Hub’daki 35 soruluk zamanlı Skript simülatörü, 65 görevlik Übung &amp; KGÜ (Blatt 1–9 + 5 SVG Lab + 36 soruluk quiz) ve 19 Soru Reçetesi ile son tekrarını yapabilirsin.</div>
          </div>
          <div class="iz-next-actions">
            <a class="iz-btn primary" href="../index.html">Skript &amp; Simülatör →</a>
          </div>
        </section>
      `;
    }

    const cardsHtml = DATA.CHAPTERS.map((ch) => {
      const st = getChapterStats(ch);
      const isComplete = st.total > 0 && st.done === st.total;
      return `
        <button class="iz-chapter-card ${isComplete ? 'is-complete' : ''}" type="button" data-view="${escHtml(ch.id)}">
          <div class="iz-ch-top">
            <span class="iz-ch-code">${escHtml(ch.code)}</span>
            <span class="iz-ch-frac">${st.done} / ${st.total} (${st.pct}%)</span>
          </div>
          <div class="iz-ch-title">${escHtml(ch.title)}</div>
          <div class="iz-ch-sub">${escHtml(ch.subtitle)}</div>
          <div class="iz-ch-bar"><div class="iz-ch-bar-fill" style="width:${st.pct}%"></div></div>
          <div class="iz-ch-tiers">
            ${st.tTotal[1] ? `<span class="iz-mini-pill t1">Giriş ${st.tDone[1]}/${st.tTotal[1]}</span>` : ''}
            ${st.tTotal[2] ? `<span class="iz-mini-pill t2">Geliştirme ${st.tDone[2]}/${st.tTotal[2]}</span>` : ''}
            ${st.tTotal[3] ? `<span class="iz-mini-pill t3">Üst Seviye ${st.tDone[3]}/${st.tTotal[3]}</span>` : ''}
          </div>
        </button>
      `;
    }).join('');

    return `
      <section class="iz-hero">
        <div class="iz-hero-kicker">HÖMA 3 · Kap. 1 → Kap. 9 · 3 Seviye Video Planı</div>
        <h1>Höhere Mathematik III — İzlenecekler &amp; Sıralı Video Rehberi</h1>
        <p class="iz-hero-sub">
          Türkçe (<strong>BUders</strong>), Almanca (<strong>MathePeter</strong>, <strong>Die Sonnenseite</strong>, <strong>Prof. Weitz</strong>) ve İngilizce (<strong>3Blue1Brown</strong>, <strong>Dr. Trefor Bazett</strong>, <strong>Bright Side of Maths</strong>, <strong>Harvard Stat 110</strong>) kaynaklarının tamamı tek bir net sırada birleştirildi. Her Kapitel içinde <strong>1. Giriş → 2. Geliştirme → 3. Üst Seviye</strong> sırasıyla ilerle.
        </p>

        <div class="iz-stats-grid">
          <div class="iz-stat-card all">
            <span class="iz-stat-label">Toplam İlerleme</span>
            <span class="iz-stat-val">${pct}%</span>
            <span class="iz-stat-sub">${stats.done} / ${stats.total} video izlendi</span>
          </div>
          <div class="iz-stat-card t1">
            <span class="iz-stat-label">1 · Giriş &amp; Temel</span>
            <span class="iz-stat-val">${stats.tierDone[1]} / ${stats.tierTotals[1]}</span>
            <span class="iz-stat-sub">Öğrenme &amp; sezgi</span>
          </div>
          <div class="iz-stat-card t2">
            <span class="iz-stat-label">2 · Geliştirme</span>
            <span class="iz-stat-val">${stats.tierDone[2]} / ${stats.tierTotals[2]}</span>
            <span class="iz-stat-sub">Hafif zorlukta sorular</span>
          </div>
          <div class="iz-stat-card t3">
            <span class="iz-stat-label">3 · Üst Seviye</span>
            <span class="iz-stat-val">${stats.tierDone[3]} / ${stats.tierTotals[3]}</span>
            <span class="iz-stat-sub">Derin teori &amp; sınav soruları</span>
          </div>
        </div>
      </section>

      ${nextCardHtml}

      <div class="iz-roadmap-head">
        <h2>Kapitel Kapitel İzleme Sırası (Kap. 1 → Kap. 9 + Altklausur)</h2>
        ${stats.done > 0 ? `<button class="iz-btn subtle" type="button" id="resetProgressBtn">İlerlemeyi Sıfırla</button>` : ''}
      </div>

      <div class="iz-chapter-grid">
        ${cardsHtml}
      </div>
    `;
  }

  /* ---------- RENDER: SINGLE CHAPTER ---------- */
  function renderChapter(chId) {
    const chIdx = DATA.CHAPTERS.findIndex((c) => c.id === chId);
    const ch = DATA.CHAPTERS[chIdx];
    if (!ch) return renderOverview();

    const st = getChapterStats(ch);
    const prevCh = chIdx > 0 ? DATA.CHAPTERS[chIdx - 1] : null;
    const nextCh = chIdx < DATA.CHAPTERS.length - 1 ? DATA.CHAPTERS[chIdx + 1] : null;
    const allChapterDone = st.total > 0 && st.done === st.total;

    // Assign continuous chapter step numbers (1..N) in exact tier 1 -> 2 -> 3 order
    const numberedVideos = ch.videos.map((vid, idx) => ({ vid, step: idx + 1 }));

    // Filter toolbar
    const toolbarHtml = `
      <div class="iz-toolbar" role="region" aria-label="Video Filtreleri">
        <div class="iz-filter-group">
          <span class="iz-filter-label">Seviye</span>
          <button class="iz-pill-btn ${filterState.tier === 'all' ? 'active' : ''}" type="button" data-filter-tier="all">Tümü (${st.total})</button>
          ${st.tTotal[1] ? `<button class="iz-pill-btn t1 ${filterState.tier === '1' ? 'active' : ''}" type="button" data-filter-tier="1">1 · Giriş (${st.tTotal[1]})</button>` : ''}
          ${st.tTotal[2] ? `<button class="iz-pill-btn t2 ${filterState.tier === '2' ? 'active' : ''}" type="button" data-filter-tier="2">2 · Geliştirme (${st.tTotal[2]})</button>` : ''}
          ${st.tTotal[3] ? `<button class="iz-pill-btn t3 ${filterState.tier === '3' ? 'active' : ''}" type="button" data-filter-tier="3">3 · Üst Seviye (${st.tTotal[3]})</button>` : ''}
          <button class="iz-pill-btn ${filterState.tier === 'unwatched' ? 'active' : ''}" type="button" data-filter-tier="unwatched">İzlenmeyenler (${st.total - st.done})</button>
        </div>
        <div class="iz-filter-group">
          <span class="iz-filter-label">Dil</span>
          <button class="iz-pill-btn ${filterState.lang === 'all' ? 'active' : ''}" type="button" data-filter-lang="all">Tümü</button>
          <button class="iz-pill-btn ${filterState.lang === 'TR' ? 'active' : ''}" type="button" data-filter-lang="TR">TR</button>
          <button class="iz-pill-btn ${filterState.lang === 'DE' ? 'active' : ''}" type="button" data-filter-lang="DE">DE</button>
          <button class="iz-pill-btn ${filterState.lang === 'EN' ? 'active' : ''}" type="button" data-filter-lang="EN">EN</button>
        </div>
      </div>
    `;

    // Render each tier (1, 2, 3)
    let tiersHtml = '';
    [1, 2, 3].forEach((tNum) => {
      if (filterState.tier !== 'all' && filterState.tier !== 'unwatched' && Number(filterState.tier) !== tNum) {
        return;
      }
      const inTierAll = numberedVideos.filter((x) => x.vid.tier === tNum);
      if (!inTierAll.length) return;

      const filtered = inTierAll.filter(({ vid }) => {
        if (filterState.tier === 'unwatched' && watchedSet.has(vid.id)) return false;
        if (filterState.lang !== 'all' && vid.lang !== filterState.lang) return false;
        return true;
      });

      if (!filtered.length) return;

      const tierMeta = DATA.TIERS[tNum];
      const tierDoneCount = inTierAll.filter(({ vid }) => watchedSet.has(vid.id)).length;
      const tierAllDone = tierDoneCount === inTierAll.length;

      tiersHtml += `
        <section class="iz-tier-block tier-${tNum}">
          <div class="iz-tier-head">
            <div class="iz-tier-title-wrap">
              <span class="iz-tier-badge">${escHtml(tierMeta.badge)}</span>
              <div>
                <div class="iz-tier-name">${escHtml(tierMeta.title)}</div>
                <div class="iz-tier-desc">${escHtml(tierMeta.desc)}</div>
              </div>
            </div>
            <div class="iz-tier-right">
              <span class="iz-tier-count">${tierDoneCount} / ${inTierAll.length}</span>
              <button class="iz-btn subtle" type="button" data-toggle-tier="${escHtml(ch.id)}:${tNum}">
                ${tierAllDone ? 'Seviyeyi Temizle' : 'Tümünü İşaretle'}
              </button>
            </div>
          </div>
          <div class="iz-video-list">
            ${filtered.map(({ vid, step }) => renderVideoRow(vid, step, '')).join('')}
          </div>
        </section>
      `;
    });

    if (!tiersHtml) {
      tiersHtml = `
        <div class="iz-tier-block">
          <div class="iz-empty-state">
            Seçili filtrelere uyan video bulunamadı. Filtreleri <strong>Tümü</strong> olarak sıfırlayabilirsin.
          </div>
        </div>
      `;
    }

    const playlistsHtml = ch.playlists && ch.playlists.length ? `
      <div class="iz-playlists-box">
        <div class="iz-playlists-title">Bu Bölümdeki Kaynak Oynatma Listeleri</div>
        <div class="iz-playlist-links">
          ${ch.playlists.map((pl) => `
            <a class="iz-btn" href="${escHtml(pl.url)}" target="_blank" rel="noopener noreferrer">
              ${ICON_LIST}
              <span>${escHtml(pl.label)}</span>
              <span class="iz-chip lang-${escHtml(pl.lang)}">${escHtml(pl.lang)}</span>
              ${ICON_EXT}
            </a>
          `).join('')}
        </div>
      </div>
    ` : '';

    const studyLinksHtml = ch.studyLinks && ch.studyLinks.length
      ? ch.studyLinks.map((l) => `<a class="iz-btn" href="${escHtml(l.href)}">${escHtml(l.label)} →</a>`).join('')
      : '';

    return `
      <section class="iz-hero">
        <div class="iz-hero-top">
          <div>
            <div class="iz-hero-kicker">${escHtml(ch.code)} · ${st.done} / ${st.total} Video (%${st.pct})</div>
            <h1>${escHtml(ch.title)}</h1>
            <p class="iz-hero-sub">${escHtml(ch.subtitle)}</p>
          </div>
        </div>
        <div class="iz-ch-bar" style="margin-top:14px;height:6px"><div class="iz-ch-bar-fill" style="width:${st.pct}%;background:${allChapterDone ? 'var(--accent-green)' : 'var(--rwth-blue)'}"></div></div>
        <div class="iz-hero-actions">
          <button class="iz-btn" type="button" data-toggle-chapter="${escHtml(ch.id)}">
            ${ICON_CHECK}
            <span>${allChapterDone ? 'Bölüm İşaretlerini Kaldır' : 'Bölümü Tamamlandı İşaretle'}</span>
          </button>
          ${studyLinksHtml}
          <button class="iz-btn subtle" type="button" data-view="overview">← Genel Bakış</button>
        </div>
      </section>

      ${ch.studyHubNote ? `<div class="iz-bridge-note"><strong>RWTH Sınav Notu:</strong> ${escHtml(ch.studyHubNote)}</div>` : ''}

      ${playlistsHtml}
      ${toolbarHtml}
      ${tiersHtml}

      <footer class="iz-chapter-footer">
        <div>
          ${prevCh ? `<button class="iz-btn" type="button" data-view="${escHtml(prevCh.id)}">← ${escHtml(prevCh.code)}: ${escHtml(prevCh.title.replace(/^Kapitel \d+ — /, ''))}</button>` : `<button class="iz-btn" type="button" data-view="overview">← Genel Bakış</button>`}
        </div>
        <div>
          ${nextCh ? `<button class="iz-btn primary" type="button" data-view="${escHtml(nextCh.id)}">${escHtml(nextCh.code)}: ${escHtml(nextCh.title.replace(/^Kapitel \d+ — /, '').replace(/^Final — /, ''))} →</button>` : `<button class="iz-btn primary" type="button" data-view="overview">Genel Bakışa Dön →</button>`}
        </div>
      </footer>
    `;
  }

  /* ---------- RENDER: GLOBAL SEARCH ---------- */
  function renderSearch(query) {
    const searchMount = document.getElementById('searchResultsMount');
    const viewMount = document.getElementById('viewMount');
    if (!searchMount || !viewMount) return;

    const q = normTr(query.trim());
    if (!q) {
      searchMount.hidden = true;
      searchMount.innerHTML = '';
      viewMount.hidden = false;
      return;
    }

    const matches = getAllVideosFlat().filter(({ chapter, video }) => {
      const hay = normTr(`${chapter.code} ${chapter.title} ${video.title} ${video.channel} ${video.lang} ${video.ref} ${video.note}`);
      return hay.includes(q);
    });

    viewMount.hidden = true;
    searchMount.hidden = false;

    if (!matches.length) {
      searchMount.innerHTML = `
        <div class="iz-search-banner">
          <div class="iz-search-head">
            <span>Arama: "${escHtml(query.trim())}" — 0 sonuç</span>
            <button class="iz-btn subtle" type="button" id="clearSearchBtn">Temizle</button>
          </div>
          <div class="iz-empty-state">Bu aramayla eşleşen video bulunamadı. Başka bir konu, kanal adı (ör. MathePeter, Trefor, BUders) veya numara dene.</div>
        </div>
      `;
      return;
    }

    searchMount.innerHTML = `
      <div class="iz-search-banner">
        <div class="iz-search-head">
          <span>Arama: "${escHtml(query.trim())}" — ${matches.length} video bulundu</span>
          <button class="iz-btn subtle" type="button" id="clearSearchBtn">Aramayı Kapat</button>
        </div>
        <div class="iz-video-list">
          ${matches.map(({ chapter, video, chapterStep }) => renderVideoRow(video, chapterStep, chapter.code)).join('')}
        </div>
      </div>
    `;
  }

  /* ---------- MAIN RENDER & NAVIGATION ---------- */
  function renderAll(scrollTop) {
    updateTopProgress();
    renderSidebar();

    const navSearch = document.getElementById('navSearch');
    const q = navSearch ? navSearch.value : '';
    const viewMount = document.getElementById('viewMount');
    if (viewMount) {
      viewMount.innerHTML = activeView === 'overview' ? renderOverview() : renderChapter(activeView);
    }
    if (q && q.trim()) {
      renderSearch(q);
    }

    if (scrollTop) {
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }
  }

  function navigateTo(viewId, fromHash) {
    activeView = viewId;
    filterState.tier = 'all';
    filterState.lang = 'all';
    safeSet(STORAGE_ACTIVE, activeView);

    if (!fromHash) {
      try {
        const nextHash = activeView === 'overview' ? '' : '#' + activeView;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash || window.location.pathname + window.location.search);
        }
      } catch (e) {}
    }

    const navSearch = document.getElementById('navSearch');
    if (navSearch && navSearch.value) {
      navSearch.value = '';
      renderSearch('');
    }

    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.remove('open');

    renderAll(true);
  }

  /* ---------- CHROME & EVENTS ---------- */
  function initChrome() {
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.getElementById('menuBtn');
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

    // Theme button synced with Study Hub
    const themeBtn = document.getElementById('themeBtn');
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
        document.documentElement.classList.add('theme-switching');
        document.documentElement.classList.toggle('dark', nextDark);
        document.body.classList.toggle('dark', nextDark);
        safeSet(STORAGE_THEME, nextDark ? 'dark' : 'light');
        syncThemeBtn();
        void document.documentElement.offsetHeight;
        document.documentElement.classList.remove('theme-switching');
      });
    }
    window.addEventListener('storage', (ev) => {
      if (!ev) return;
      if (ev.key === STORAGE_THEME) {
        const nextDark = ev.newValue === 'dark';
        document.documentElement.classList.toggle('dark', nextDark);
        document.body.classList.toggle('dark', nextDark);
        syncThemeBtn();
      } else if (ev.key === STORAGE_DONE) {
        const latest = safeJsonParse(ev.newValue || '[]', []);
        watchedSet.clear();
        if (Array.isArray(latest)) latest.forEach((id) => watchedSet.add(id));
        renderAll(false);
      }
    });

    // Live search
    const navSearch = document.getElementById('navSearch');
    if (navSearch) {
      navSearch.addEventListener('input', () => renderSearch(navSearch.value));
    }

    // Delegated click handler
    document.body.addEventListener('click', (e) => {
      const clearBtn = e.target.closest('#clearSearchBtn');
      if (clearBtn) {
        if (navSearch) navSearch.value = '';
        renderSearch('');
        return;
      }

      const resetBtn = e.target.closest('#resetProgressBtn');
      if (resetBtn) {
        openConfirmModal(
          'İzleme İlerlemesini Sıfırla',
          'Tüm izlenen video işaretleri temizlenecek. Onaylıyor musun?',
          () => {
            watchedSet.clear();
            persistDone();
            renderAll(false);
          }
        );
        return;
      }

      const viewBtn = e.target.closest('[data-view]');
      if (viewBtn) {
        navigateTo(viewBtn.dataset.view);
        return;
      }

      const toggleVidBtn = e.target.closest('[data-toggle-vid]');
      if (toggleVidBtn) {
        const vidId = toggleVidBtn.dataset.toggleVid;
        if (watchedSet.has(vidId)) watchedSet.delete(vidId);
        else watchedSet.add(vidId);
        persistDone();
        renderAll(false);
        return;
      }

      const toggleTierBtn = e.target.closest('[data-toggle-tier]');
      if (toggleTierBtn) {
        const parts = toggleTierBtn.dataset.toggleTier.split(':');
        const ch = DATA.CHAPTERS.find((c) => c.id === parts[0]);
        const tNum = Number(parts[1]);
        if (ch) {
          const vids = ch.videos.filter((v) => v.tier === tNum);
          const allDone = vids.every((v) => watchedSet.has(v.id));
          vids.forEach((v) => {
            if (allDone) watchedSet.delete(v.id);
            else watchedSet.add(v.id);
          });
          persistDone();
          renderAll(false);
        }
        return;
      }

      const toggleChBtn = e.target.closest('[data-toggle-chapter]');
      if (toggleChBtn) {
        const ch = DATA.CHAPTERS.find((c) => c.id === toggleChBtn.dataset.toggleChapter);
        if (ch) {
          const allDone = ch.videos.every((v) => watchedSet.has(v.id));
          ch.videos.forEach((v) => {
            if (allDone) watchedSet.delete(v.id);
            else watchedSet.add(v.id);
          });
          persistDone();
          renderAll(false);
        }
        return;
      }

      const fTierBtn = e.target.closest('[data-filter-tier]');
      if (fTierBtn) {
        filterState.tier = fTierBtn.dataset.filterTier;
        renderAll(false);
        return;
      }

      const fLangBtn = e.target.closest('[data-filter-lang]');
      if (fLangBtn) {
        filterState.lang = fLangBtn.dataset.filterLang;
        renderAll(false);
        return;
      }
    });
  }

  window.addEventListener('hashchange', () => {
    const target = resolveViewFromHash();
    if (target && target !== activeView) {
      navigateTo(target, true);
    }
  });

  initChrome();
  renderAll(false);
})();
