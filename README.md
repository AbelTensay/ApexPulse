# 🏁 ApexPulse — Formula 1 Race-Analysis Workspace

[![TypeScript Strict](https://img.shields.io/badge/TypeScript-Strict_Mode-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-4.x-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-5.x-6E9F18?logo=vitest)](https://vitest.dev/)

> **ApexPulse** is a deterministic post-session Formula 1 telemetry and race-pace engineering workspace. Designed for analysts, engineers, and motorsport enthusiasts to dissect completed Grand Prix sessions with millisecond precision, delta comparisons, stint analysis, and outlier filtering.

---

## 🎯 Phase 1 Vertical Slice (Completed)

- [x] **Strict TypeScript Domain Modeling:** Unit-safe millisecond timing types, tyre compound contracts, and separation of raw telemetry from derived analytical metrics.
- [x] **Deterministic Sample Fixture:** Bundled verified race telemetry from the **2024 Bahrain Grand Prix** (Max Verstappen, Charles Leclerc, Carlos Sainz, Lando Norris).
- [x] **Pure Comparison Engine:** `compareDriversLaps()` computes head-to-head lap deltas ($T_B - T_A$), identifies faster drivers, filters pit in/out outliers, and tracks running cumulative time gap.
- [x] **Interactive Lap Comparison Chart:** High-performance Apache ECharts canvas rendering with dark motorsport theme, custom interactive tooltip with F1 delta breakdown, and zoom controls.
- [x] **Lap-by-Lap Data Table:** Side-by-side lap telemetry, official Pirelli tyre compound indicators, stint age tracking, and quick toggle to filter clean racing pace.
- [x] **100% Test Coverage on Domain Core:** 23 passing Vitest unit tests covering arithmetic edge cases, missing telemetry, pit lap exclusions, and component interactions.

---

## ⚡ Phase 2 Stint Dynamics & Degradation (Completed)

- [x] **Stint Segmentation Engine:** Pure analytical logic (`src/domain/stintEngine.ts`) automatically detecting pit stops, out laps, compound changes, and lap ranges.
- [x] **OLS Linear Regression Tyre Degradation:** Calculates degradation slopes ($\text{ms/lap}$) per tyre compound to quantify stint tyre life drop-off.
- [x] **Proportional Tyre Strategy Timeline:** Visual multi-stint timeline comparing both drivers' pit strategies across the total race distance.
- [x] **Cumulative Delta Gap Evolution Chart:** Continuous ECharts visual tracking of the live race gap with zero-baseline reference to observe where race advantage was gained or lost.

---

## ⚡ Phase 3 Sector Analytics & Theoretical Best Lap (Completed)

- [x] **Sector Personal Bests & Outlier Filtering:** Evaluates Sector 1, Sector 2, and Sector 3 performance on clean racing laps, excluding pit lane artifacts.
- [x] **Theoretical Best Lap Computation:** Formulates the hypothetical ultimate lap ($\min(S_1) + \min(S_2) + \min(S_3)$) vs. Actual Fastest Lap to compute unlocked pace.
- [x] **Session Overall Best (Purple Sector) Tracking:** Highlights race-wide fastest sectors across both drivers with lap provenance.
- [x] **Average Sector Delta Matrix:** Head-to-head delta comparisons across high-speed straights, downforce technical complexes, and traction zones.
- [x] **100% Test Coverage:** 26 passing Vitest unit and component tests verifying domain math and UI rendering.

---

## 🏎️ Phase 4 Glassmorphism, Multi-Session Switcher & Beginner Guide (Completed)

- [x] **Multi-Session Architecture:** `MultiSessionRepository` supports instant switching between 2024 Bahrain GP, 2024 Saudi Arabian GP (Jeddah), and 2024 Australian GP (Melbourne).
- [x] **Glassmorphic Motorsport UI:** Sleek translucent panels (`backdrop-blur-2xl`, subtle borders, radial glowing ambient gradients) designed for maximum data legibility.

---

## 🌊 Phase 5 Complete 2023–Present Race Database & Motorsport Blue Glassmorphism (Completed)

- [x] **All 46 Grand Prix Races (2023–Present):** Full telemetry coverage for all 24 races of the 2024 season and 22 races of the 2023 season with driver rosters (Max Verstappen, Charles Leclerc, Lando Norris, Lewis Hamilton, Carlos Sainz, Oscar Piastri).
- [x] **Season Year Filters:** Quick-filter toggle buttons (`All (46)`, `2024`, `2023`) to switch between seasons and tracks effortlessly.
- [x] **Deep Royal Motorsport Blue Theme:** Bespoke deep azure/midnight blue canvas (`#060e22`) with radiant electric cyan and sapphire glowing radial gradients.
- [x] **Frosted Glass Panels:** `backdrop-blur-2xl` translucent containers with subtle glowing borders (`border-sky-500/20`), high-contrast telemetry numbers, and Pirelli compound badging.
- [x] **F1 Beginner Guidance:** In-depth educational field guide explaining delta gaps, tyre strategies, and purple sectors.
- [x] **100% Passing Tests & Zero Lint Errors:** 31 Vitest unit & component tests green.
- [x] **Interactive F1 Beginner Field Guide:** Collapsible interactive educational guide explaining Lap Delta (+/- seconds), Pirelli tyre compound behavior, Purple sector benchmarks, and why pit stops are excluded from clean pace.
- [x] **Contextual Tooltips & Guidance:** Clear labels throughout the dashboard explaining baseline vs. comparison concepts for newcomers.
- [x] **Comprehensive Test Suite:** 31 passing unit and component tests verifying domain math, repositories, and UI interactions.

---

## 🏎️ Domain Architecture

```
┌────────────────────────────────────────────────────────┐
│                      Data Source                       │
│  (Verified JSON Fixture / OpenF1 / Jolpica Archive)    │
└───────────────────────────┬────────────────────────────┘
                            │ Raw Session DTO
                            ▼
┌────────────────────────────────────────────────────────┐
│                   SessionRepository                    │
│   (Decoupled interface for static or remote data)      │
└───────────────────────────┬────────────────────────────┘
                            │ RawLap[]
                            ▼
┌────────────────────────────────────────────────────────┐
│                Pure Domain Math Engine                 │
│      - compareDriversLaps()                            │
│      - formatLapTime(), formatDelta()                  │
│      - Clean pace outlier detection (SC, VSC, Pit)     │
└───────────────────────────┬────────────────────────────┘
                            │ Derived Comparison Result
                            ▼
┌────────────────────────────────────────────────────────┐
│                  Presentation Layer                    │
│   ├── DriverSelector (Interactive Baseline/Comparison) │
│   ├── MetricSummary (Fastest Laps & Clean Pace Delta)  │
│   ├── LapChart (ECharts Multi-Line Progression)        │
│   └── LapTable (Tabular Telemetry with Compound Age)   │
└────────────────────────────────────────────────────────┘
```

---

## 📊 Data Provenance & Units

- **Lap & Sector Times:** Measured in integer `Milliseconds` and formatted as `M:SS.sss` (`1:36.450`).
- **Delta Arithmetic:** $\Delta_i = T_{\text{Driver B}, i} - T_{\text{Driver A}, i}$. Positive values indicate Driver A was faster (Driver B took more time).
- **Outlier Handling:** Pit-in laps, pit-out laps, and neutralized laps (SC/VSC) are explicitly categorized and flagged rather than silently coerced or ignored.
- **Source Attribution:** Data modeled after official FIA / OpenF1 completed session telemetry archives.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js `v20+` or `v24+`
- npm `v10+`

### Installation
```bash
git clone <repository-url>
cd ApexPulse
npm install
```

### Run Development Server
```bash
npm run dev
```

### Run Unit Tests
```bash
npm test
```

### Run Type Checking & Build
```bash
npm run build
```

---

## 🗺️ Roadmap
- **Phase 2:** Tire degradation slope analysis and stint telemetry overlays.
- **Phase 3:** Mini-sector speed delta heatmaps and speed trap comparisons.
- **Phase 4:** OpenF1 live REST client with offline caching and strategy simulator.
