/* ============================================================================
   RWTH STUDY HUB — ZERO-DEPENDENCY SERVICE WORKER
   Subdirectory-safe for GitHub Pages (/rwth-study-hub/)
   HTML: Network-First • Static Assets: Stale-While-Revalidate
   ============================================================================ */

'use strict';

const SHELL_CACHE = 'rwth-hub-shell-v52';
const RUNTIME_CACHE = 'rwth-hub-runtime-v52';

const PRECACHE_PATHS = [
  './',
  './index.html',
  './404.html',
  './hub.css',
  './manifest.webmanifest',

  './assets/icon.svg',
  './assets/icon.ico',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/apple-touch-icon.png',

  './shared/tokens.css',
  './shared/math.css',
  './shared/math-render.js',
  './shared/study-ui.css',
  './shared/notebook-mode.js',
  './shared/hub-tools.js',
  './shared/signal-bench.js',
  './shared/fonts/shantell-sans-latin-400.woff2',
  './shared/fonts/shantell-sans-latin-600.woff2',
  './shared/fonts/shantell-sans-latin-ext-400.woff2',
  './shared/fonts/shantell-sans-latin-ext-600.woff2',
  './shared/fonts/instrument-sans-latin.woff2',
  './shared/fonts/instrument-sans-latin-ext.woff2',
  './shared/fonts/manrope-latin.woff2',
  './shared/fonts/manrope-latin-ext.woff2',
  './shared/fonts/syne-latin-var.woff2',
  './shared/fonts/syne-latin-ext-var.woff2',
  './shared/fonts/jura-latin-var.woff2',
  './shared/fonts/jura-latin-ext-var.woff2',
  './shared/vendor/gsap.min.js',
  './shared/pwa.js',

  './planner/',
  './planner/index.html',

  './srs/',
  './srs/index.html',
  './srs/styles.css',
  './srs/engine.js',
  './srs/data.js',
  './srs/app.js',

  './strategies/',
  './strategies/index.html',
  './strategies/styles.css',
  './strategies/recipes.js',
  './strategies/app.js',

  './et3/',
  './et3/index.html',
  './et3/styles.css',
  './et3/js/app.js',
  './et3/js/section-overview-detector.js',
  './et3/js/section-casio.js',
  './et3/js/section-glossary-compare.js',
  './et3/js/section-v01-signals.js',
  './et3/js/section-v02-faltung.js',
  './et3/js/section-v0304-laplace.js',
  './et3/js/section-v04-rlc.js',
  './et3/js/section-v05v06-synth.js',
  './et3/js/section-v07v08-fourier.js',
  './et3/js/section-v09v10-hilbert-pn.js',
  './et3/js/section-v11v12-discrete-dft.js',
  './et3/js/section-practice-quiz.js',

  './et3/uebung/',
  './et3/uebung/index.html',
  './et3/uebung/uebung.css',
  './et3/uebung/js/app.js',
  './et3/uebung/js/section-u0-overview.js',
  './et3/uebung/js/section-u1-kap1.js',
  './et3/uebung/js/section-u2-kap2.js',
  './et3/uebung/js/section-u3-kap3.js',
  './et3/uebung/js/section-u4a-sampling-dtft.js',
  './et3/uebung/js/section-u4b-ztrans-dft.js',
  './et3/uebung/js/section-u5-labs-quiz.js',

  './et3/kgu/',
  './et3/kgu/index.html',
  './et3/kgu/js/app.js',
  './et3/kgu/js/section-k0-overview.js',
  './et3/kgu/js/section-k1-kap1.js',
  './et3/kgu/js/section-k2-kap2.js',
  './et3/kgu/js/section-k3-kap3.js',
  './et3/kgu/js/section-k4-kap4.js',
  './et3/kgu/js/section-k5-kap5.js',
  './et3/kgu/js/section-k67-kap67.js',
  './et3/kgu/js/section-k6-labs-quiz.js',

  './homa3/',
  './homa3/index.html',
  './homa3/styles.css',
  './homa3/js/app.js',
  './homa3/js/section-overview-detector.js',
  './homa3/js/section-glossary-compare.js',
  './homa3/js/section-k1-vektoranalysis.js',
  './homa3/js/section-k2-kurvenintegrale.js',
  './homa3/js/section-k3-integrale.js',
  './homa3/js/section-k4-ebene.js',
  './homa3/js/section-k7-folgen.js',
  './homa3/js/section-k8-fourier.js',
  './homa3/js/section-k9-stochastik.js',
  './homa3/js/section-practice-quiz.js',

  './homa3/uebung-kgu/',
  './homa3/uebung-kgu/index.html',
  './homa3/uebung-kgu/uebung-kgu.css',
  './homa3/uebung-kgu/js/app.js',
  './homa3/uebung-kgu/js/section-uk0-overview.js',
  './homa3/uebung-kgu/js/section-uk1-blatt12.js',
  './homa3/uebung-kgu/js/section-uk2-blatt34.js',
  './homa3/uebung-kgu/js/section-uk3-blatt5-t1.js',
  './homa3/uebung-kgu/js/section-uk5-blatt67.js',
  './homa3/uebung-kgu/js/section-uk6-blatt89.js',
  './homa3/uebung-kgu/js/section-uk4-labs-quiz.js',

  './homa3/izlenecekler/',
  './homa3/izlenecekler/index.html',
  './homa3/izlenecekler/izlenecekler.css',
  './homa3/izlenecekler/js/data.js',
  './homa3/izlenecekler/js/app.js',

  './get1/',
  './get1/index.html',
  './get1/styles.css',
  './get1/js/app.js',
  './get1/js/section-overview.js',
  './get1/js/section-glossary.js',
  './get1/js/section-compare.js',
  './get1/js/section-casio.js',
  './get1/js/section-complex.js',
  './get1/js/section-linalg.js',
  './get1/js/section-et1-kap234.js',
  './get1/js/section-et1-kap5a.js',
  './get1/js/section-et1-kap5b.js',
  './get1/js/section-extra-quiz.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    const scopeUrl = self.registration.scope;
    await Promise.allSettled(
      PRECACHE_PATHS.map((relPath) => {
        const targetUrl = new URL(relPath, scopeUrl).href;
        return cache.add(new Request(targetUrl, { cache: 'reload' }));
      })
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== SHELL_CACHE && k !== RUNTIME_CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

function isHtmlRequest(request, url) {
  if (request.mode === 'navigate' || request.destination === 'document') {
    return true;
  }
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/html')) {
    return true;
  }
  return url.pathname.endsWith('/') || /\.html?$/i.test(url.pathname);
}

async function matchRuntimeFirst(request, opts) {
  const rtCache = await caches.open(RUNTIME_CACHE);
  const rtHit = await rtCache.match(request, opts);
  if (rtHit) return rtHit;
  const shCache = await caches.open(SHELL_CACHE);
  return shCache.match(request, opts);
}

async function networkFirstHtml(request, url) {
  const htmlReq = isHtmlRequest(request, url);
  try {
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
      const cache = await caches.open(RUNTIME_CACHE);
      await cache.put(request, networkResponse.clone());
      return networkResponse;
    }
    // If server returned 404/5xx, prefer a valid cached copy when available
    const cachedFallback = await matchRuntimeFirst(request) || await matchRuntimeFirst(request, { ignoreSearch: true });
    if (cachedFallback) return cachedFallback;
    return networkResponse;
  } catch (err) {
    const exactMatch = await matchRuntimeFirst(request);
    if (exactMatch) return exactMatch;

    const cleanMatch = await matchRuntimeFirst(request, { ignoreSearch: true });
    if (cleanMatch) return cleanMatch;

    if (htmlReq && url.pathname.endsWith('/')) {
      const dirIndexUrl = new URL('index.html', url.href).href;
      const dirIndexMatch = await matchRuntimeFirst(dirIndexUrl);
      if (dirIndexMatch) return dirIndexMatch;
    }

    if (htmlReq && !/-Master\.html$/i.test(url.pathname)) {
      const rootFallback = await matchRuntimeFirst(new URL('./index.html', self.registration.scope).href);
      if (rootFallback) return rootFallback;
    }

    return new Response(htmlReq ? 'Çevrimdışı önbellekte bu sayfa bulunamadı.' : '', {
      status: 503,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

async function staleWhileRevalidateAsset(request) {
  const cached = await matchRuntimeFirst(request, { ignoreSearch: true });

  const updatePromise = fetch(request)
    .then(async (networkResponse) => {
      if (networkResponse && networkResponse.ok && (networkResponse.type === 'basic' || networkResponse.type === 'cors')) {
        const cache = await caches.open(RUNTIME_CACHE);
        await cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  if (cached) {
    return { response: cached, bg: updatePromise };
  }

  const fresh = await updatePromise;
  if (fresh) {
    return { response: fresh, bg: null };
  }

  return {
    response: new Response('', { status: 504, statusText: 'Offline' }),
    bg: null
  };
}

function isCodeOrDocRequest(request, url) {
  if (isHtmlRequest(request, url)) return true;
  return /\.(?:js|css|json|webmanifest)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (!url.href.startsWith(self.registration.scope)) return;

  if (isCodeOrDocRequest(request, url)) {
    event.respondWith(networkFirstHtml(request, url));
    return;
  }

  event.respondWith((async () => {
    const result = await staleWhileRevalidateAsset(request);
    if (result.bg) {
      event.waitUntil(result.bg);
    }
    return result.response;
  })());
});
