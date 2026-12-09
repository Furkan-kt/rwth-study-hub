# RWTH Study Hub

> **100% offline-capable engineering study platform** for RWTH Aachen courses (**ET3**, **HÖMA 3**, **GET1**), combining interactive bilingual (DE/TR) lecture & exercise portals, a dynamic **FSRS spaced-repetition & course-weighting engine**, a constraint-aware **weekly study planner**, and 49 exam solution recipes.

Zero runtime dependencies (no npm build chain required to run), offline-first PWA (`sw.js`), and single-command standalone HTML builds (`build_all.py`).

---

## Quick Start

```bash
# 1. Start a local static server (required for Service Worker & ES/fetch features)
python -m http.server 8080

# 2. Open in browser
# http://localhost:8080/
```

For full local setup, PWA installation, standalone Master HTML builds, and troubleshooting, see **[INSTALLATION_GUIDE.md](./INSTALLATION_GUIDE.md)**.

---

## Core Modules

| Module | Entry Point | Purpose |
|---|---|---|
| **Study Hub** | `index.html` | Central dashboard: daily study command deck (Today / Quick Recall / Focus Timer), course portals, live exam countdown, and dynamic SRS load overview. |
| **Smart SRS & Dynamic Weighting** | `srs/index.html` (`srs/engine.js`) | FSRS-inspired spaced repetition (`R(t) = e^(-t/S)`), Error Log priority queue, phase-aware dynamic course weighting (5% starvation floor), and constraint-checked weekly block allocation. |
| **Study Planner v3** | `planner/index.html` | Daily & weekly 2-hour block scheduler with RWTH exam calendar sync, hard scheduling rules (`HÖMA 3` Mon–Wed, `ET3 ≠ MMET` same day, max 2 courses/day, 1 rest day), and focus timer. |
| **Exam Solution Recipes** | `strategies/index.html` | 49 structured RWTH exam question patterns (ET3: 18, HÖMA 3: 19, GET1: 12) with 1–2–3 solution algorithms and trap checklists. |
| **ET3 Portals** | `et3/index.html`, `et3/uebung/`, `et3/kgu/` | Elektrotechnik 3 (Signale & Systeme): V01–V12 Vorlesung (22 modules, 11 labs), Übung (66 solutions), KGÜ (68 solutions). |
| **HÖMA 3 Portals** | `homa3/index.html`, `homa3/uebung-kgu/`, `homa3/izlenecekler/` | Höhere Mathematik 3: Kap. 1–4 & 7–9 Skript (19 modules, 8 labs), combined Übung+KGÜ (Blatt 1–9 + Teil 1, 65 tasks, 5 SVG labs, 36-question quiz), and curated video roadmap. |
| **GET1 Portal** | `get1/index.html` | Elektrotechnik 1 & Foundations (Complex Numbers, Linear Algebra, Kap. 02–05, 17 modules). |

---

## Architecture & Directory Structure

```text
rwth-study-hub/
├── index.html                 # Main Hub entry shell
├── hub.css                    # Hub layout, responsive docking & theme styles
├── sw.js                      # Offline Service Worker (Network-First HTML, SWR assets)
├── manifest.webmanifest       # PWA manifest
├── build_all.py               # Builds & verifies all 7 standalone Master HTML portals
├── shared/
│   ├── tokens.css             # Canonical design tokens, typography & browser-surface styling
│   ├── study-ui.css           # Shared course portal shell, sidebar & responsive drawer
│   ├── math.css               # Offline LaTeX-to-HTML typography rules
│   ├── math-render.js         # Client-side math renderer
│   ├── math_render.py         # Build-time LaTeX-to-HTML compiler (used by all build.py)
│   ├── hub-tools.js           # Shared theme, command search (Ctrl+K), settings & sync helpers
│   ├── notebook-mode.js       # Notebook reading mode toggle
│   ├── pwa.js                 # Service Worker registration & update prompts
│   └── fonts/                 # Self-hosted WOFF2 fonts (100% offline, Latin + TR/DE)
├── srs/
│   ├── engine.js              # Pure UMD engine (Browser + Node): FSRS, weights & constraint solver
│   ├── data.js                # Default courses, topics & Error Log seed data
│   ├── app.js                 # SRS UI controller & Planner v3 localStorage bridge
│   ├── styles.css             # SRS workspace styles
│   └── index.html
├── planner/
│   └── index.html             # Self-contained Planner v3 application
├── strategies/                # Exam recipe database & filterable UI
├── et3/                       # ET3 Vorlesung, uebung/, kgu/ + build scripts
├── homa3/                     # HÖMA 3 Skript, uebung-kgu/, izlenecekler/ + build scripts
├── get1/                      # GET1 LSK portal + build script
└── tests/
    ├── run_tests.py           # Unified test runner (Python + headless Chromium JS suite)
    ├── runner.html            # Zero-dependency in-browser JS test runner
    ├── unit/                  # Unit tests (srs/engine.js, shared/math_render.py)
    └── integration/           # Integration tests (SRS↔Planner sync, SW cache, asset & build checks)
```

### Data Synchronization (`localStorage`)

All modules work offline and stay synchronized locally through namespaced keys:
- `rwth_hub_theme_v1` — shared light/dark theme preference
- `sinav_lsk_plan_v3` — Planner v3 schedule, exam dates, and completed blocks
- `rwth_srs_state_v1` — Smart SRS topic intervals, stability (`S`), ease factor, and Error Log items

---

## Testing

The repository includes both **Unit Tests** and **Integration Tests** with zero third-party packages required:

```bash
# Run the full test suite (Python unit + integration + JS engine tests via headless Chrome/Edge)
python tests/run_tests.py
```

If you have Node.js installed, you can also run the JS engine unit tests directly:

```bash
node --test tests/unit/srs_engine.test.js
```

Or open `http://localhost:8080/tests/runner.html` in any browser to execute the JavaScript unit & integration suites interactively.

### What is Covered
- **Unit Tests (`srs/engine.js`):** ISO date arithmetic, study phase transitions (`FOUNDATION → INTENSIVE → CRUNCH → FINAL_SPRINT → COMPLETED`), dynamic course weight normalization & 5% starvation floor, FSRS retrievability (`R(t) = e^(-t/S)`), rating transitions (`AGAIN / HARD / GOOD / EASY`), interleaved review queue ordering, and hard constraint enforcement in `generateWeeklyAllocation` (`HÖMA 3` Mon–Wed, `ET3 ≠ MMET`, max 2 courses/day, rest day protection, non-overlapping time slots).
- **Unit Tests (`shared/math_render.py`):** LaTeX-to-HTML conversion for fractions, roots, Greek symbols, blackboard bold (`\mathbb{R}`), environments, and unknown-command detection.
- **Integration Tests:** End-to-end SRS ↔ Planner v3 allocation sync, Service Worker `PRECACHE_PATHS` integrity (every cached asset exists on disk), local HTML/CSS/JS link verification across all portals, manifest validation, and standalone build script verification.

---

## Building Standalone Portals

Each course portal can be compiled into a single offline HTML file (with fonts, CSS, and compiled math embedded):

```bash
python build_all.py
```

Outputs are written next to each course (`et3/ET3-Master.html`, `homa3/HOMA3-Master.html`, `get1/GET1-LSK-Master.html`, etc.).

---

## Design & Usability Principles

- **Offline-first & fast:** Self-hosted fonts and zero external CDN calls.
- **Split-screen ready:** Responsive docking from `1440px` desktop down to `768px–900px` split-screen (for side-by-side PDF + Study Hub use) and `390px` mobile.
- **Task-first hierarchy:** Hub opens with the Observatory welcome screen on a fresh session (then skips directly to the workspace within the session), and SRS prioritizes Today's Review Queue before simulation controls.
