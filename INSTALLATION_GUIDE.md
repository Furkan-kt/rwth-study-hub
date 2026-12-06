# Installation & Development Guide

This guide explains how to run **RWTH Study Hub** locally, install it as an offline desktop/mobile app (PWA), build the standalone Master HTML files, and run the automated test suite.

---

## 1. Prerequisites

| Tool | Required? | Purpose |
|---|---|---|
| **Modern Browser** (Chrome, Edge, Firefox, Safari) | Required | Running the Hub, Planner, SRS, and interactive course labs. |
| **Python 3.10+** | Recommended | Local static HTTP server (`http.server`), standalone portal builds (`build_all.py`), and running the automated test suite (`tests/run_tests.py`). |
| **Node.js 18+** | Optional | Direct execution of `node --test tests/unit/srs_engine.test.js` (not needed if you run `python tests/run_tests.py` with Chrome/Edge). |

> **No `npm install`, bundler, or database is required.** The platform runs entirely on static HTML, CSS, and vanilla JavaScript.

---

## 2. Running Locally

### Step 1 — Clone or Download the Repository

```bash
git clone <repository-url>
cd rwth-study-hub
```

### Step 2 — Start a Local Web Server

Opening `index.html` directly via `file://` works for basic browsing, but a local HTTP server is strongly recommended so that Service Worker caching, relative PWA paths, and browser tests behave identically to production.

**Using Python (recommended):**

```bash
python -m http.server 8080 --bind 127.0.0.1
```

**Alternative (VS Code / Cursor):**
- Install the **Live Server** extension and click **Go Live** on `index.html`.

### Step 3 — Open in Browser

Visit:

```text
http://127.0.0.1:8080/
```

Useful direct URLs:
- Main Hub: `http://127.0.0.1:8080/`
- Optional Cosmic Intro Screen: `http://127.0.0.1:8080/?intro=1`
- Smart SRS Hub: `http://127.0.0.1:8080/srs/`
- Study Planner v3: `http://127.0.0.1:8080/planner/`
- Exam Solution Recipes: `http://127.0.0.1:8080/strategies/`
- In-Browser JS Test Runner: `http://127.0.0.1:8080/tests/runner.html`

---

## 3. Installing as an Offline App (PWA)

1. Open the hosted site (HTTPS / GitHub Pages) or `http://127.0.0.1:8080/` in Chrome or Edge.
2. Wait 2–3 seconds for `sw.js` to precache all offline assets.
3. Click the **Install App** icon in the browser address bar (or **Browser Menu → Install RWTH Study Hub**).
4. Once installed, all portals, fonts, labs, SRS, and Planner work with **zero internet connection**.

### Clearing Stale Service Worker Cache During Development

If you edit CSS/JS files while a Service Worker is active:
1. Open DevTools (`F12`) → **Application → Service Workers** → check **Update on reload** (or click **Unregister**).
2. When shipping changes, increment `SHELL_CACHE` and `RUNTIME_CACHE` in `sw.js`.

---

## 4. Building Standalone Single-File Master Portals

All 7 course portals can be bundled into standalone, self-contained HTML files (helpful for sharing a single file or archiving offline):

```bash
python build_all.py
```

This runs each portal's `build.py`, pre-compiles LaTeX expressions via `shared/math_render.py`, embeds CSS/fonts/scripts, and verifies there are no broken relative links.

Generated files:
- `et3/ET3-Master.html`
- `et3/ET3-Uebung-Master.html`
- `et3/ET3-KGU-Master.html`
- `get1/GET1-LSK-Master.html`
- `homa3/HOMA3-Master.html`
- `homa3/HOMA3-Uebung-KGU-Master.html`
- `homa3/HOMA3-Izlenecekler-Master.html`

Optional environment variable to mirror builds to an external folder:

```powershell
# PowerShell
$env:RWTH_ARTIFACT_DIR = "C:\path\to\export"
python build_all.py
```

---

## 5. Running Unit & Integration Tests

### Unified Suite (Recommended — Python + Headless Browser)

```bash
python tests/run_tests.py
```

This executes:
1. **Python Unit Tests** (`tests/unit/test_math_render.py`)
2. **Python Integration Tests** (`tests/integration/test_project_integrity.py` — validates `sw.js` precache list, `manifest.webmanifest`, local asset links, and standalone builds)
3. **JavaScript Unit & Integration Tests** (`tests/unit/srs_engine.test.js` & `tests/integration/srs_planner_sync.test.js`) executed in headless Chrome/Edge against a local test server (or automatically via `node` if installed).

### Running Individual Suites

```bash
# Python tests only
python -m unittest discover -s tests -p "test_*.py" -v

# JavaScript engine unit tests via Node.js (if Node 18+ is installed)
node --test tests/unit/srs_engine.test.js
```

---

## 6. Deploying to GitHub Pages

1. Push the repository to GitHub.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`.
4. Wait ~1 minute. All paths in `index.html`, `manifest.webmanifest`, and `sw.js` are relative (`./`), so subdirectory hosting (`https://<user>.github.io/rwth-study-hub/`) works out of the box.

---

## 7. Troubleshooting

| Symptom | Cause & Fix |
|---|---|
| Styles or edits don't show up after refresh | Old Service Worker cache. Open DevTools → Application → Clear site data, then hard-reload (`Ctrl+Shift+R`). |
| `python` command not found on Windows | Use `py -m http.server 8080` or install Python 3.10+ from python.org and check *Add Python to PATH*. |
| `build_all.py` fails on a LaTeX expression | Check the printed module filename and command name; add supported symbols to `shared/math_render.py` or fix unbalanced `\(...\)` / `\[...\]` delimiters. |
| Planner or SRS data needs backup | Use **Yedek (Export JSON)** inside `srs/index.html` or `planner/index.html` to save/restore your `localStorage` state across browsers. |
