/**
 * MOHAMED HASHIM — PORTFOLIO CORE JAVASCRIPT
 * On-Scroll Animations, Spotlight Glow, Count-Up Metrics & Interactive Modals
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

/**
 * 1. ON-SCROLL ANIMATION ENGINE
 * Observes every single section and every single card for fluid scroll reveals
 */
function initScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -60px 0px',
    threshold: 0.08
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        
        // Trigger count-up if card has counter targets
        const counters = entry.target.querySelectorAll('[data-count-target]');
        counters.forEach(counter => animateCounter(counter));

        // Unobserve once revealed
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('.reveal-section').forEach(section => {
    revealObserver.observe(section);
  });

  // Observe all cards
  document.querySelectorAll('.reveal-card').forEach(card => {
    revealObserver.observe(card);
  });
}

/**
 * 2. NUMBER COUNT-UP ANIMATION
 */
function animateCounter(el) {
  if (el.dataset.hasCounted) return;
  el.dataset.hasCounted = 'true';

  const targetStr = el.getAttribute('data-count-target');
  const targetNum = parseFloat(targetStr);
  const decimals = targetStr.includes('.') ? targetStr.split('.')[1].length : 0;
  const prefix = el.getAttribute('data-count-prefix') || '';
  const suffix = el.getAttribute('data-count-suffix') || '';

  const duration = 1600;
  const startTime = performance.now();

  function updateCount(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Smooth ease-out cubic
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = targetNum * easeProgress;

    el.textContent = `${prefix}${current.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      el.textContent = `${prefix}${targetNum.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    }
  }

  requestAnimationFrame(updateCount);
}

/**
 * 3. MOUSE SPOTLIGHT GLOW EFFECT ON CARDS
 */
function initCardSpotlights() {
  const cards = document.querySelectorAll('.interactive-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/**
 * 4. TOP SCROLL PROGRESS BAR & FLOATING DOCK TRACKING
 */
function initScrollProgressAndDock() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const sections = document.querySelectorAll('section[id]');
  const dockItems = document.querySelectorAll('.dock-item');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    // Active dock tracking
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 200;
      const height = sec.offsetHeight;
      if (scrollTop >= top && scrollTop < top + height) {
        currentId = sec.getAttribute('id');
      }
    });

    if (currentId) {
      dockItems.forEach(item => {
        if (item.getAttribute('href') === `#${currentId}`) {
          item.classList.add('active', 'text-white');
        } else {
          item.classList.remove('active', 'text-white');
        }
      });
    }
  });
}

/**
 * 5. PROJECT CATEGORY FILTERING
 */
function initProjectFilters() {
  const filterTabs = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-project-category]');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-filter');

      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      cards.forEach(card => {
        const cardCategories = card.getAttribute('data-project-category').split(' ');
        if (cat === 'all' || cardCategories.includes(cat)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/**
 * 6. PROJECT DETAIL MODAL DRILLDOWN
 */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('close-project-modal');
  const titleEl = document.getElementById('modal-project-title');
  const catEl = document.getElementById('modal-project-cat');
  const metricsContainer = document.getElementById('modal-project-metrics');
  const overviewEl = document.getElementById('modal-project-overview');
  const highlightsEl = document.getElementById('modal-project-highlights');
  const stackEl = document.getElementById('modal-project-stack');

  if (!modal) return;

  document.querySelectorAll('[data-open-project]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-open-project');
      const data = PROJECT_DETAILS[projKey];
      if (!data) return;

      if (titleEl) titleEl.textContent = data.title;
      if (catEl) catEl.textContent = data.category;
      if (overviewEl) overviewEl.textContent = data.overview;

      if (metricsContainer) {
        metricsContainer.innerHTML = data.metrics.map(m => `
          <div class="p-3 rounded-xl bg-white/[0.03] border border-white/5">
            <div class="text-[10px] font-mono text-slate-400 uppercase tracking-wider">${m.label}</div>
            <div class="text-sm font-bold font-mono text-white mt-1">${m.value}</div>
          </div>
        `).join('');
      }

      if (highlightsEl) {
        highlightsEl.innerHTML = data.highlights.map(h => `
          <li class="flex items-start gap-2.5 text-xs text-slate-300 font-light leading-relaxed">
            <span class="text-sky-400 mt-1">•</span>
            <span>${h}</span>
          </li>
        `).join('');
      }

      if (stackEl) {
        stackEl.innerHTML = data.stack.map(s => `
          <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
            ${s}
          </span>
        `).join('');
      }

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}

/**
 * 7. CLIPBOARD COPY & TOASTS
 */
function initClipboardAndToasts() {
  const showToast = (text) => {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast-pill';
    toast.innerHTML = `<i class="fa-solid fa-circle-check text-sky-400 text-sm"></i> <span>${text}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  };

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(val).then(() => {
        showToast(`Copied to clipboard: ${val}`);
      }).catch(() => {
        showToast(`Copied: ${val}`);
      });
    });
  });
}

/**
 * 8. RESUME MODAL
 */
function initResumeModal() {
  const resumeModal = document.getElementById('resume-modal');
  const openBtn = document.getElementById('open-resume-modal');
  const closeBtn = document.getElementById('close-resume-modal');

  if (!resumeModal) return;

  const openModal = () => {
    resumeModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    resumeModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && resumeModal.classList.contains('open')) closeModal();
  });
}

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initCardSpotlights();
  initScrollProgressAndDock();
  initProjectFilters();
  initProjectModal();
  initClipboardAndToasts();
  initResumeModal();
});
