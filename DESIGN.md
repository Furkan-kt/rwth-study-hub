# RWTH Study Hub — Design System & Art Direction (`DESIGN.md`)

## Concept Card
- **Idea:** An offline-first RWTH Aachen electrical engineering & mathematics workbench designed like a Swiss laboratory precision instrument.
- **Metaphor:** Calibrated engineering test bench (Braun / Swiss Index × oscilloscope precision) — hairline grids, tabular measurements, zero decorative clutter.
- **Signature:** Unified 56px precision navigation shell with true multi-step Back memory, hover-triggered distraction-free reading bar on course portals, calibrated top reading progress rail, and tactile detent transitions between states.
- **Emotion:** Calm authority and instant orientation within 2 seconds — the tool disappears into study flow.
- **Motion verb:** *Calibrate & settle into detent* (`cubic-bezier(0.22, 1, 0.36, 1)`, 160–240ms; zero bounce, zero scroll-jacking, 100% disabled under `prefers-reduced-motion`).
- **Screenshot:** The 1440×900 Hub hero + Live Command Deck + Swiss architectural Course Ledger, and the 4-cell hairline KPI ledger + Focus Queue on Smart SRS.
- **Protected surface:** `#cosmicIntro` (Aachen Observatory welcome screen) is explicitly preserved verbatim as the project's authored intro experience.

## Palette Roles (Light: Alabaster / Dark: Graphite)
| Role | Light | Dark | Usage |
|---|---|---|---|
| `ground` (`--bg`) | `#F5F7FA` | `#0B0F17` | Page canvas |
| `surface` (`--surface`) | `#FFFFFF` | `#121826` | Primary elevated panels & navigation |
| `surface-alt` (`--surface-alt`) | `#ECF0F6` | `#182032` | Recessed toolbars, search pills, secondary rails |
| `ink` (`--text`) | `#0F172A` | `#F1F5F9` | Primary copy & headings (≥ 14:1 contrast) |
| `muted` (`--text-muted`) | `#526076` | `#94A3B8` | Metadata, labels, captions (≥ 4.6:1 AA) |
| `line` (`--border`) | `#DCE3EE` | `#243047` | 1px architectural hairlines |
| `accent` (`--rwth-blue`) | `#00549F` | `#4F96FF` | Primary actions, active nav rail, focus rings |

## Typography
- **Primary UI & Display:** Self-hosted `Manrope` (400–700, Latin + Latin-Ext TR/DE) — zero external font CDNs.
- **Data & Shortcuts:** System monospace (`ui-monospace`, `Cascadia Mono`, `Consolas`) with `font-variant-numeric: tabular-nums`.
- **Rules:** Sentence case on UI labels (no decorative ALL-CAPS eyebrows), negative tracking on display headings (`-0.025em` to `-0.04em`), body measure 65–75ch on reading prose.

## Radius & Elevation
- **Single radius ladder:** `6px` badges/kbd · `8px` controls/buttons · `10px` panels/cards · `12px` popovers/sheets.
- **Depth:** Crisp `1px` hairlines first; soft neutral offset shadows only for floating overlays/popovers (zero neon chromatic glow halos, zero one-sided thick accent bars on rounded cards).

## Accessibility & Developer Floor
- Skip-to-content link (`#main-content`) as first Tab stop on all top-level pages.
- Full `:focus-visible` outlines (`2px solid var(--rwth-blue)`, `2px` offset).
- Native cursor always preserved; zero hover-only traps on touch devices (`@media (hover: hover)`).
- Full `prefers-reduced-motion: reduce` compliance.
- Bespoke `404.html`, Open Graph metadata, PWA manifest, and automated Unit + Integration tests (`python tests/run_tests.py`).
