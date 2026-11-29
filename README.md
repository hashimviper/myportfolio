# Mohamed Hashim — Data Analyst Portfolio

Interactive, clean, and modern portfolio website for **Mohamed Hashim**, Data Analyst specializing in **Vehicle Telemetry, Signal Validation, and Anomaly Analytics**.

---

## ⚡ Highlights & Key Features

1. **Clean, High-Contrast Typography & Modern Design**:
   - Geometrically crisp typography using `Outfit` paired with `JetBrains Mono` for telemetry specifications.
   - Deep obsidian palette (`#07090e`, `#0f1422`) with high-contrast text (`#ffffff`, `#e2e8f0`), electric cyan/blue accents, and glassmorphic card borders.

2. **Fluid On-Scroll Animation Engine (Every Section & Every Card)**:
   - **Every single section** smoothly reveals (`.reveal-section`) with an upward translation, subtle blur dissipation, and fade-in.
   - **Every single card** has an individualized or staggered entrance animation (`.reveal-card`) driven by an IntersectionObserver.
   - Dynamic **number count-up animations** for key metrics (`200 Hz`, `55 ms`, `345,600 readings`, `257 tests`, `75.96M BBL`).

3. **Interactive Project Case Studies & Drilldown Modal**:
   - Simulation widgets removed in favor of structured, professional case study presentations.
   - Click **"View Case Study"** on any project to open a technical drilldown modal with:
     - Architecture & telemetry flow
     - Problem and failure modes
     - Test suite methodology & metrics
     - Technology stack tags
   - Instant category filtering: *All*, *Telemetry & Vehicle*, *Big Data & Anomaly*, *Power BI & SQL*, and *Automation*.

4. **Interactive Card Spotlight Hover Glow**:
   - Every card dynamically tracks mouse position to cast a subtle, interactive radial light cone following the cursor.

5. **Top Scroll Progress Bar & Floating Dock**:
   - Top progress bar dynamically tracks scroll depth.
   - Floating navigation dock highlights the active section in view.

6. **Direct Contact & Printable Resume**:
   - One-click copy for email (`hashimcomcod@gmai.com`) and phone (`+91 99444 04775`) with toast notifications.
   - Full curriculum vitae modal with integrated print/PDF export.

---

## 🚀 How to Run Locally

Double-click `index.html` to open in any browser, or run a local Python server:

```powershell
python -m http.server 8000
```
Then visit `http://localhost:8000`.
