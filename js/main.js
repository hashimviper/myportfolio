/**
 * MOHAMED HASHIM — PORTFOLIO CORE JAVASCRIPT
 * Scroll reveals, spotlight + tilt cards, count-up metrics, signal trace, filters & accessible modals
 */

// Project Case Study Details Database
const PROJECT_DETAILS = {
  'apexbrake': {
    title: 'ApexBrake-Sim — Dual-Sensor Brake Telemetry & Failover',
    category: 'Vehicle Telemetry & Signal Validation',
    metrics: [
      { label: 'Sampling Rate', value: '200 Hz (5ms step)' },
      { label: 'Worst Fault Detection', value: '55 ms' },
      { label: 'CAN Protocol', value: 'Virtual CAN Bus' },
      { label: 'State Machine', value: 'Debounced Failover' }
    ],
    overview: 'High-frequency vehicle braking telemetry simulation evaluating dual redundant pedal travel sensors under realistic automotive noise and physical vibration. Designed to validate sensor consistency before physical ECU hardware release.',
    highlights: [
      'Simulated dual sensor potentiometers streaming at 200 Hz with virtual CAN bus frame packaging.',
      'Injected 4 real-world fault modes: slow calibration offset drift (+38%), high-frequency harness vibration noise, stuck-at-78.5% ADC potentiometer freeze, and 0V ground-fault wire dropout.',
      'Engineered an EMA signal filtering layer combined with a debounced failover state machine that monitors sliding-window discrepancy.',
      'Benchmarked worst-case fault detection and seamless switch to secondary sensor within 55 ms, eliminating uncommanded braking transients.'
    ],
    stack: ['Python', 'Virtual CAN', 'EMA Filtering', 'Finite State Machines', 'Sensor Fault Injection']
  },
  'autocore': {
    title: 'AutoCore — Pre-Prototype Vehicle Validation Concept',
    category: 'Scenario-Matrix Test Design',
    metrics: [
      { label: 'Climate Regimes', value: '12 Regions' },
      { label: 'Surface Types', value: '11 Road Profiles' },
      { label: 'Automated Tests', value: '257 Executed' },
      { label: 'Total Regimes', value: '132 Matrices' }
    ],
    overview: 'Pre-prototype vehicle screening framework designed to systematically test braking, stability, and sensor calibration across multi-dimensional environmental stress boundaries.',
    highlights: [
      'Screening matrix spanning 12 climate extremes (from -40°C Arctic Extreme and 3,800m Alpine High-Altitude to +52°C Arid Desert and 98% RH Monsoon) crossed with 11 friction profiles (μ = 0.12 Glaze Ice to μ = 0.95 Smooth Asphalt, plus Belgian Cobblestone and Split-μ surfaces).',
      'Reported 257 automated test suites evaluating thermal sensor drift, yaw divergence, and ABS pressure modulation latency.',
      'Structured automated pass/fail validation metrics and before/after reporting to isolate vehicle vulnerability before expensive track testing.'
    ],
    stack: ['Automated Test Suites', 'Scenario Matrix Design', 'Python', 'Stress Analysis', 'Telemetry Validation']
  },
  'maritime': {
    title: 'Maritime Vessel Telemetry Analytics',
    category: 'Big Data & Multivariate Anomaly Analytics',
    metrics: [
      { label: 'Sensor Readings', value: '345,600' },
      { label: 'Fleet Scope', value: '8 Vessels, 30 Days' },
      { label: 'Grouped Events', value: '112 Reviewable' },
      { label: 'Cluster Precision', value: '88.3%' }
    ],
    overview: 'Large-scale multivariate time-series ingestion and cleaning pipeline for simulated commercial fleet telemetry, detecting mechanical drift and clustering anomalies into operational maintenance events.',
    highlights: [
      'Ingested, scrubbed, and normalized 345,600 simulated telemetry points across 8 commercial vessels operating over a 30-day voyage window.',
      'Applied rolling statistical envelopes and multivariate anomaly detection to filter out high-frequency sensor flutter and packet loss.',
      'Clustered raw sensor anomalies into 112 actionable maintenance events (such as exhaust gas thermal spikes, shaft lubricant viscosity drops, and dead-reckoning drift) at 88.3% validated precision.'
    ],
    stack: ['Python', 'Pandas / NumPy', 'Time-Series Anomaly Detection', 'Multivariate Clustering', 'Fleet Telemetry']
  },
  'midstream': {
    title: 'Midstream Mass-Balance & Telemetry Audit',
    category: 'Pipeline Telemetry & Reconciliation',
    metrics: [
      { label: 'Throughput Volume', value: '75.96M BBL' },
      { label: 'Reported Loss', value: '346.45K BBL' },
      { label: 'Loss Ratio', value: '0.456%' },
      { label: 'Integration', value: 'Ops Review Queue' }
    ],
    overview: 'High-throughput midstream hydrocarbon pipeline auditing system reconciling batch mass-balance against pressure gradients and distributed sensor node emissions.',
    highlights: [
      'Reconciled 75.96M BBL throughput against 346.45K BBL measured discrepancy at individual batch level.',
      'Linked pipeline pressure drops (ΔP) and distributed methane sensor hub spikes to isolate potential valve leaks and calibration offsets.',
      'Automated dispatch into an operations review queue whenever batch loss exceeded 2-sigma tolerance thresholds.'
    ],
    stack: ['SQL', 'Python', 'Mass-Balance Reconciliation', 'Pipeline Telemetry', 'Operations Queue Automation']
  },
  'retailsales': {
    title: 'Retail Sales Performance & Margin Degradation Analysis',
    category: 'Commercial Analytics & Pricing Guardrails',
    metrics: [
      { label: 'Order Records', value: '9,994 Transactions' },
      { label: 'Margin Collapse', value: '-77% at >40% Disc' },
      { label: 'Tooling', value: 'SQL, Python, Power BI' },
      { label: 'Output', value: 'Executive KPI Suite' }
    ],
    overview: 'Comprehensive profitability and transactional discount analysis across 9,994 commercial orders uncovering destructive margin degradation thresholds.',
    highlights: [
      'Engineered multi-table SQL queries and Python exploratory data analysis on 9,994 order records.',
      'Uncovered a critical inflection point where discount rates exceeding 40% triggered a -77% net profit collapse despite driving top-line volume.',
      'Built interactive Power BI drill-through dashboards delivering actionable pricing guardrails adopted by product managers.'
    ],
    stack: ['SQL', 'Python', 'Power BI (DAX)', 'Profitability Modeling', 'Executive KPI Dashboards']
  },
  'webscraping': {
    title: 'Automated Web Scraping & BI Reporting Pipeline',
    category: 'Data Automation & Pipelines',
    metrics: [
      { label: 'Daily Data Points', value: '500+ Extracted' },
      { label: 'BI Dashboards', value: '3 Executive Suites' },
      { label: 'Orchestration', value: 'n8n & Python' },
      { label: 'Data Destination', value: 'Excel & Power BI' }
    ],
    overview: 'End-to-end data harvesting and transformation architecture automatically pulling unstructured web market points into standardized relational schemas and executive dashboards.',
    highlights: [
      'Built resilient Python scrapers with automated retry backoffs and schema validation.',
      'Funneled 500+ daily data points into automated Excel sheets and three executive Power BI dashboards with scheduled refreshes.',
      'Orchestrated recurring runs using n8n workflows, eliminating manual data entry completely.'
    ],
    stack: ['Python', 'n8n Workflows', 'Power BI', 'Excel Automation', 'REST APIs']
  },
  'datatidy': {
    title: 'Data Tidy (Beta) — Automated Data Quality Engine',
    category: 'Data Engineering & Validation',
    metrics: [
      { label: 'Quality Issue Types', value: '4+ Automated' },
      { label: 'Audit Output', value: 'Before/After Reports' },
      { label: 'Engine', value: 'Python Validation Lib' },
      { label: 'Target', value: 'Automated Pipeline Prep' }
    ],
    overview: 'Automated data hygiene engine that programmatically identifies, resolves, and reports on 4+ critical data-quality issue types prior to pipeline ingestion.',
    highlights: [
      'Detects type mismatches, missing boundary violations, extreme statistical outliers, and encoding corruptions.',
      'Generates automated before/after validation audit reports documenting exact transformation provenance.',
      'Provides configurable remediation rules (imputation, boundary clamping, or quarantine routing).'
    ],
    stack: ['Python', 'Pandas', 'Data Quality Frameworks', 'Validation Reporting', 'ETL Pipelines']
  },
  'specialized': {
    title: 'VisoryBI, DevTrust Protocol, Cyclosys & HR Analytics',
    category: 'Architecture & Enterprise Systems',
    metrics: [
      { label: 'BI Templates', value: '18+ Offline Views' },
      { label: 'Audit Concept', value: 'SHA-256 Fingerprint' },
      { label: 'Infrastructure', value: '100 MW Sustainability' },
      { label: 'Workforce', value: '6-Chart Dashboard' }
    ],
    overview: 'Suite of analytical architectures including offline business intelligence suites, cryptographic data provenance auditing, and data center energy sustainability models.',
    highlights: [
      'VisoryBI: Offline BI engine featuring 18+ modular reporting templates for secure air-gapped environments.',
      'DevTrust Protocol: Cryptographic SHA-256 project-fingerprint concept for immutable analytical artifact tracking.',
      'Cyclosys: Sustainability and thermal dissipation simulation for a 100 MW hyperscale data-centre facility.',
      'HR Analytics Dashboard: 6-chart workforce intelligence framework analyzing retention and department performance.'
    ],
    stack: ['Power BI', 'SHA-256 Cryptography', 'Workforce Analytics', 'Sustainability Modeling', 'SQL']
  }
};

/* ==========================================================================
   HELPERS
   ========================================================================== */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const formatCount = (value, decimals) =>
  value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/**
 * Accessible modal: focus moves in on open, is trapped while open, and is
 * restored to the trigger on close. Escape / backdrop click close it.
 */
function createModal(modal, { onClose } = {}) {
  let lastFocus = null;
  const focusables = () => Array.from(modal.querySelectorAll(
    'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter(el => el.offsetParent !== null);

  const open = (trigger) => {
    lastFocus = trigger || document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const box = modal.querySelector('.modal-box');
    if (box) { box.scrollTop = 0; box.focus({ preventScroll: true }); }
  };
  const close = () => {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    if (onClose) onClose();
  };

  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
  });

  return { open, close, isOpen: () => modal.classList.contains('open') };
}

/* ==========================================================================
   1. SCROLL REVEAL ENGINE
   ========================================================================== */
function initScrollAnimations() {
  const targets = document.querySelectorAll('.reveal-section, .reveal-card');

  const reveal = (el) => {
    el.classList.add('is-revealed');
    el.querySelectorAll('[data-count-target]').forEach(animateCounter);
    if (el.matches('[data-count-target]')) animateCounter(el);
  };

  // Counters start from zero only once JS is running (HTML ships the real values)
  document.querySelectorAll('[data-count-target]').forEach(el => {
    if (prefersReducedMotion) return;
    const prefix = el.getAttribute('data-count-prefix') || '';
    const suffix = el.getAttribute('data-count-suffix') || '';
    el.textContent = `${prefix}0${suffix}`;
  });

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    targets.forEach(reveal);
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        reveal(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.08 });

  targets.forEach(el => observer.observe(el));
}

/* ==========================================================================
   2. COUNT-UP METRICS
   ========================================================================== */
function animateCounter(el) {
  if (el.dataset.hasCounted) return;
  el.dataset.hasCounted = 'true';

  const targetStr = el.getAttribute('data-count-target');
  const targetNum = parseFloat(targetStr);
  const decimals = targetStr.includes('.') ? targetStr.split('.')[1].length : 0;
  const prefix = el.getAttribute('data-count-prefix') || '';
  const suffix = el.getAttribute('data-count-suffix') || '';
  const render = (v) => { el.textContent = `${prefix}${formatCount(v, decimals)}${suffix}`; };

  if (prefersReducedMotion) { render(targetNum); return; }

  const duration = 1600;
  const start = performance.now();
  (function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    render(targetNum * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick); else render(targetNum);
  })(start);
}

/* ==========================================================================
   3. SPOTLIGHT GLOW + SUBTLE 3D TILT
   ========================================================================== */
function initCardEffects() {
  if (!hasFinePointer) return;
  const MAX_TILT = 4; // degrees

  document.querySelectorAll('.interactive-card').forEach(card => {
    const tilt = card.hasAttribute('data-tilt') && !prefersReducedMotion;
    let frame = null;

    card.addEventListener('mousemove', (e) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        if (tilt) {
          card.style.setProperty('--ry', `${((x / rect.width) - 0.5) * 2 * MAX_TILT}deg`);
          card.style.setProperty('--rx', `${-((y / rect.height) - 0.5) * 2 * MAX_TILT}deg`);
        }
      });
    });
    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ==========================================================================
   4. AMBIENT CURSOR GLOW
   ========================================================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow || !hasFinePointer || prefersReducedMotion) return;

  let tx = 0, ty = 0, x = 0, y = 0, running = false;
  const loop = () => {
    x += (tx - x) * 0.12;
    y += (ty - y) * 0.12;
    glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) requestAnimationFrame(loop);
    else running = false;
  };
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    glow.classList.add('is-active');
    if (!running) { running = true; requestAnimationFrame(loop); }
  }, { passive: true });
  document.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
}

/* ==========================================================================
   5. SCROLL PROGRESS, HEADER STATE & SCROLL-SPY (dock + top nav)
   ========================================================================== */
function initScrollProgressAndSpy() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const header = document.querySelector('.site-header');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const links = document.querySelectorAll('.dock-item, .nav-link');
  let ticking = false;

  const update = () => {
    ticking = false;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) progressBar.style.width = `${docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0}%`;
    if (header) header.classList.toggle('is-scrolled', scrollTop > 12);

    // Active section = last one whose top has passed 35% of the viewport
    const line = window.innerHeight * 0.35;
    let currentId = sections[0] ? sections[0].id : '';
    sections.forEach(sec => { if (sec.getBoundingClientRect().top <= line) currentId = sec.id; });
    if (docHeight > 0 && scrollTop >= docHeight - 4 && sections.length) currentId = sections[sections.length - 1].id;

    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
  };

  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ==========================================================================
   6. PROJECT CATEGORY FILTERING
   ========================================================================== */
function initProjectFilters() {
  const tabs = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-project-category]');
  if (!tabs.length) return;

  // Live counts on every tab, so the labels can never go stale
  tabs.forEach(tab => {
    const cat = tab.getAttribute('data-filter');
    const n = cat === 'all' ? cards.length
      : Array.from(cards).filter(c => c.getAttribute('data-project-category').split(' ').includes(cat)).length;
    tab.textContent = `${tab.textContent.replace(/\s*\(\d+\)\s*$/, '')} (${n})`;
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter');
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-pressed', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-pressed', 'true');

      let i = 0;
      cards.forEach(card => {
        const match = cat === 'all' || card.getAttribute('data-project-category').split(' ').includes(cat);
        card.classList.toggle('is-filtered-out', !match);
        card.classList.remove('filter-pop');
        if (match) {
          // make sure filtered-in cards are visible even if they were never scrolled into view
          card.classList.add('is-revealed');
          void card.offsetWidth;                       // restart the animation
          card.style.animationDelay = `${i++ * 60}ms`;
          if (!prefersReducedMotion) card.classList.add('filter-pop');
        }
      });
    });
  });
}

/* ==========================================================================
   7. PROJECT CASE-STUDY MODAL (click card or button, prev / next, arrow keys)
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  if (!modal) return;

  const titleEl = document.getElementById('modal-project-title');
  const catEl = document.getElementById('modal-project-cat');
  const metricsEl = document.getElementById('modal-project-metrics');
  const overviewEl = document.getElementById('modal-project-overview');
  const highlightsEl = document.getElementById('modal-project-highlights');
  const stackEl = document.getElementById('modal-project-stack');
  const prevBtn = document.getElementById('modal-prev');
  const nextBtn = document.getElementById('modal-next');
  const counterEl = document.getElementById('modal-counter');

  const order = Array.from(document.querySelectorAll('[data-open-project]'))
    .map(b => b.getAttribute('data-open-project'));
  let currentIndex = 0;

  const ui = createModal(modal);

  const render = (key) => {
    const data = PROJECT_DETAILS[key];
    if (!data) return false;
    currentIndex = Math.max(0, order.indexOf(key));

    titleEl.textContent = data.title;
    catEl.textContent = data.category;
    overviewEl.textContent = data.overview;
    metricsEl.innerHTML = data.metrics.map(m => `
      <div class="p-3 rounded-xl bg-white/[0.03] border border-white/5">
        <div class="text-[10px] font-mono text-slate-400 uppercase tracking-wider">${m.label}</div>
        <div class="text-sm font-bold font-mono text-white mt-1">${m.value}</div>
      </div>`).join('');
    highlightsEl.innerHTML = data.highlights.map(h => `
      <li class="flex items-start gap-2.5 text-xs text-slate-300 font-light leading-relaxed">
        <span class="text-sky-400 mt-1">•</span><span>${h}</span>
      </li>`).join('');
    stackEl.innerHTML = data.stack.map(s => `
      <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10">${s}</span>`).join('');
    counterEl.textContent = `${currentIndex + 1} / ${order.length}`;

    // replay the little entrance animation on every project change
    const box = modal.querySelector('.modal-box');
    box.classList.remove('modal-stagger'); void box.offsetWidth;
    if (!prefersReducedMotion) box.classList.add('modal-stagger');
    box.scrollTop = 0;
    return true;
  };

  const go = (delta) => {
    const next = (currentIndex + delta + order.length) % order.length;
    render(order[next]);
  };

  document.querySelectorAll('[data-open-project]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (render(btn.getAttribute('data-open-project'))) ui.open(btn);
    });
  });

  // The whole card is clickable too
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) return;
      const btn = card.querySelector('[data-open-project]');
      if (btn) btn.click();
    });
  });

  document.getElementById('close-project-modal').addEventListener('click', ui.close);
  prevBtn.addEventListener('click', () => go(-1));
  nextBtn.addEventListener('click', () => go(1));
  window.addEventListener('keydown', (e) => {
    if (!ui.isOpen()) return;
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
}

/* ==========================================================================
   8. CLIPBOARD COPY & TOASTS
   ========================================================================== */
function showToast(text, icon = 'fa-circle-check') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast-pill';
  toast.setAttribute('role', 'status');
  const i = document.createElement('i');
  i.className = `fa-solid ${icon} text-sky-400 text-sm`;
  const span = document.createElement('span');
  span.textContent = text;
  toast.append(i, span);
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

async function copyText(value) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch (_) { /* fall through to legacy path */ }
  try {                                     // works on file:// and older browsers
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (_) { return false; }
}

function initClipboardAndToasts() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      const val = btn.getAttribute('data-copy');
      const ok = await copyText(val);
      showToast(ok ? `Copied: ${val}` : `Copy failed — please copy manually: ${val}`,
                ok ? 'fa-circle-check' : 'fa-circle-exclamation');
    });
  });
}

/* ==========================================================================
   9. RESUME MODAL
   ========================================================================== */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  if (!resumeModal) return;
  const ui = createModal(resumeModal);

  ['open-resume-modal', 'open-resume-modal-bottom'].forEach(id => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => ui.open(btn));
  });
  const closeBtn = document.getElementById('close-resume-modal');
  if (closeBtn) closeBtn.addEventListener('click', ui.close);
  const printBtn = document.getElementById('print-resume');
  if (printBtn) printBtn.addEventListener('click', () => window.print());
}

/* ==========================================================================
   10. ILLUSTRATIVE DUAL-SENSOR SIGNAL TRACE (hero canvas)
   Purely decorative: two noisy, slightly offset traces scrolling at "200 Hz".
   Pauses when off-screen / tab hidden; draws a still frame if motion is reduced.
   ========================================================================== */
function initSignalTrace() {
  const canvas = document.getElementById('signal-canvas');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, dpr = 1, t = 0, rafId = null, visible = true;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const wave = (x, phase, offset) => {
    const u = x / w * 5 + phase;
    const base = Math.sin(u) * 0.62 + Math.sin(u * 2.1 + 1.2) * 0.24 + Math.sin(u * 0.45) * 0.14;
    const noise = (Math.sin(u * 11 + offset * 5) + Math.sin(u * 17.3 + offset * 2)) * 0.03;
    return base + noise + offset * 0.1;
  };

  const draw = () => {
    const top = 20, plotH = h - top - 4;   // leave room for the legend row
    ctx.clearRect(0, 0, w, h);

    // faint grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = 0; gx <= w; gx += 24) { ctx.moveTo(gx + 0.5, top); ctx.lineTo(gx + 0.5, h); }
    ctx.moveTo(0, top + plotH / 2 + 0.5); ctx.lineTo(w, top + plotH / 2 + 0.5);
    ctx.stroke();

    [['rgba(56,189,248,0.95)', 0, 1.6], ['rgba(16,185,129,0.8)', 1, 1.2]].forEach(([color, off, lw]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.shadowColor = color;
      ctx.shadowBlur = off === 0 ? 6 : 0;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 1) {
        const y = top + plotH / 2 - wave(x, t, off) * (plotH * 0.46);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.shadowBlur = 0;
  };

  const loop = () => {
    t += 0.025;
    draw();
    rafId = (visible && !document.hidden) ? requestAnimationFrame(loop) : null;
  };
  const start = () => { if (!rafId && !prefersReducedMotion) rafId = requestAnimationFrame(loop); };

  resize();
  draw();
  window.addEventListener('resize', () => { resize(); draw(); });
  document.addEventListener('visibilitychange', start);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) start(); }).observe(canvas);
  }
  start();
}

/* ==========================================================================
   INIT  (each feature is isolated so one failure can never break the page)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  [
    initScrollAnimations,
    initCardEffects,
    initCursorGlow,
    initScrollProgressAndSpy,
    initProjectFilters,
    initProjectModal,
    initClipboardAndToasts,
    initResumeModal,
    initSignalTrace
  ].forEach(fn => {
    try { fn(); } catch (err) { console.error(`[portfolio] ${fn.name} failed:`, err); }
  });
});
