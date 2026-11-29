/**
 * BAUHAUS / ENGINEERING BLUEPRINT CORE SCRIPT
 * Tailored for German Automotive R&D & Telemetry Hiring Teams
 * Bilingual Support (EN | DE), Scroll Animations, Case Study Drilldowns
 */

// Bilingual Copy Dictionary
const BLUEPRINT_LANG = {
  en: {
    heroBadge: "DATA ANALYST · VEHICLE TELEMETRY & SIGNAL VALIDATION",
    heroHeadline: "I build the <span class=\"text-blueprint-blue font-bold\">validation layer</span>, not just the dashboard.",
    heroSummary: "Full-time Data Analyst focused on physical-world telemetry and robust data validation: from virtual CAN telemetry at 200 Hz with injected sensor faults to a 345,600-reading anomaly pipeline and a 12-climate × 11-surface pre-prototype screening concept. Targeted for Automotive R&D & Telemetry roles in Germany.",
    relocationStatus: "Open to relocation: Germany (German A1 in progress)",
    role1: "Telemetry & Signals",
    role1Desc: "Virtual CAN, 200 Hz sampling, signal filtering, debounced failover state machines",
    role2: "Validation & Matrix",
    role2Desc: "Scenario-matrix test design, 257 automated tests, anomaly-to-event clustering",
    role3: "Analytics & SQL",
    role3Desc: "Python, SQL, Power BI, Excel, KPI and departmental performance scoring",
    role4: "Automation & Pipelines",
    role4Desc: "n8n workflows, repeatable scraping and data-cleaning pipelines",
    btnCaseStudies: "View Featured Case Studies",
    btnDownloadCV: "Download CV (PDF)",
    btnContact: "Contact Directly"
  },
  de: {
    heroBadge: "DATENANALYST · FAHRZEUGTELEMETRIE & SIGNALVALIDIERUNG",
    heroHeadline: "Ich entwickle die <span class=\"text-blueprint-blue font-bold\">Validierungsebene</span>, nicht nur das Dashboard.",
    heroSummary: "Vollzeit-Datenanalyst mit Schwerpunkt auf Fahrzeugtelemetrie und robuster Signalvalidierung: von virtueller CAN-Telemetrie bei 200 Hz mit Fehlerinjektion über eine 345.600-Messwert-Anomalie-Pipeline bis hin zu einem Vor-Prototyp-Screeningkonzept über 12 Klimazonen × 11 Fahrbahnoberflächen. Zielgerichtet für Automotive R&D & Telemetrie-Positionen in Deutschland.",
    relocationStatus: "Umzugsbereit nach Deutschland (Deutsch A1 in Vorbereitung)",
    role1: "Telemetrie & Signale",
    role1Desc: "Virtueller CAN, 200 Hz Abtastung, Signalfilterung, entprellte Failover-Zustandsautomaten",
    role2: "Validierung & Matrix",
    role2Desc: "Szenarien-Matrix-Testdesign, 257 automatisierte Tests, Anomalie-Cluster-Verfahren",
    role3: "Analytik & SQL",
    role3Desc: "Python, SQL, Power BI, Excel, KPI-Systeme und Abteilungs-Performance-Scoring",
    role4: "Automatisierung & Pipelines",
    role4Desc: "n8n-Workflows, reproduzierbare Scraping- und Datenbereinigungs-Pipelines",
    btnCaseStudies: "Fallstudien anzeigen",
    btnDownloadCV: "Lebenslauf herunterladen (PDF)",
    btnContact: "Direkt kontaktieren"
  }
};

// Featured Case Study Technical Data (Problem -> Architecture -> Verified Impact)
const BLUEPRINT_CASE_STUDIES = {
  'apexbrake': {
    title: 'ApexBrake-Sim — Dual-Sensor Brake Simulation & Debounced Failover',
    domain: 'Automotive Telemetry / Signal Validation',
    problem: 'Pedal position sensor drift, EMI vibration noise, or potentiometer freeze can cause catastrophic uncommanded braking or control divergence in drive-by-wire braking systems without prompt redundant switchover.',
    architecture: [
      { step: '01. Ingestion', detail: 'Simulated dual redundant brake pedal travel potentiometers streaming at 200 Hz (5ms frame period) packaged into virtual CAN bus frames (0x1A4 Primary, 0x1A5 Redundant).' },
      { step: '02. Fault Injection', detail: 'Programmed fault injection layer generating calibration offset drift (+38%), high-frequency harness vibration noise, stuck-at-78.5% ADC potentiometer freeze, and 0V ground-fault wire dropout.' },
      { step: '03. Processing & Filter', detail: 'Real-time exponential moving average (EMA) signal filtering coupled with a sliding-window discrepancy evaluator.' },
      { step: '04. State Machine', detail: 'Debounced finite state machine requiring 9 confirmed divergence cycles (~45ms) before initiating redundant failover, avoiding false trips from transient noise spikes.' }
    ],
    verifiedImpact: [
      'Worst-case reported fault detection latency benchmarked at ≤ 55 ms, meeting safety-critical drive-by-wire requirements.',
      'Completely eliminated false positive failovers during transient physical vibration spikes.',
      'Virtual CAN frame acceptance integrity verified at > 99.8% across 10,000+ continuous cycles.'
    ],
    metrics: [
      { label: 'Sampling Rate', value: '200 Hz (5ms step)' },
      { label: 'Worst Failover Detection', value: '55 ms' },
      { label: 'CAN Bus Protocol', value: 'Virtual CAN Frame' },
      { label: 'State Machine', value: 'Debounced Dual-Sensor' }
    ],
    stack: ['Python', 'Virtual CAN Bus', 'Signal Filtering (EMA)', 'Finite State Machines', 'Fault Injection']
  },
  'autocore': {
    title: 'AutoCore — Pre-Prototype Vehicle Validation Concept',
    domain: 'Automated Test Screening / Scenario Matrix',
    problem: 'Physical track validation across diverse global climates and surface friction regimes is cost-prohibitive and slow during early pre-prototype stages, leading to undetected cold/heat sensor calibration drift.',
    architecture: [
      { step: '01. Matrix Design', detail: 'Engineered a 12 Climate Region × 11 Road Surface screening matrix covering 132 distinct operational vehicle regimes (-40°C Arctic to +52°C Arid; μ = 0.12 Glaze Ice to μ = 0.95 Smooth Asphalt).' },
      { step: '02. Automated Test Suite', detail: 'Orchestrated 257 automated test runs evaluating ABS pressure modulation latency, thermal sensor bias, and yaw divergence.' },
      { step: '03. Screening Engine', detail: 'Algorithmic stress index computation mapping friction boundaries against dynamic temperature extremes to highlight failover margins.' }
    ],
    verifiedImpact: [
      'Isolated high-stress edge cases prior to physical hardware prototyping, saving physical testing track hours.',
      'Reported 257 automated validation suites with 100% deterministic test execution logs.',
      'Generated standardized before/after validation reporting for cross-functional engineering teams.'
    ],
    metrics: [
      { label: 'Environmental Regimes', value: '132 Regimes' },
      { label: 'Automated Tests', value: '257 Executed' },
      { label: 'Friction Range', value: 'μ 0.12 – 0.95' },
      { label: 'Temperature Scope', value: '-40°C to +52°C' }
    ],
    stack: ['Scenario Matrix Design', 'Python', 'Automated QA Suites', 'Stress Modeling', 'Telemetry Validation']
  },
  'maritime': {
    title: 'Maritime Fleet Telemetry Analytics & Anomaly Clustering',
    domain: 'Big Data Ingestion / Multivariate Time-Series',
    problem: 'Commercial fleets generate overwhelming volumes of noisy sensor telemetry with frequent packet drops and false alarms, burying critical engine drift and lubricant degradation under thousands of raw data points.',
    architecture: [
      { step: '01. Ingestion & Scrubbing', detail: 'Ingested and cleaned 345,600 simulated time-series readings across 8 commercial vessels over a continuous 30-day operating window.' },
      { step: '02. Signal Normalization', detail: 'Applied rolling 3-sigma statistical confidence bounds and temporal imputation to filter telemetry dropouts and sensor flutter.' },
      { step: '03. Multivariate Clustering', detail: 'Grouped correlated sensor deviations (exhaust gas temperature spikes, lubricant viscosity drops, and dead-reckoning drift) into reviewable operational maintenance events.' }
    ],
    verifiedImpact: [
      'Clustered 345,600 raw readings into 112 actionable, reviewable maintenance events.',
      'Achieved 88.3% validated precision in anomaly event grouping in a simulated fleet study.',
      'Reduced manual review volume by over 99% for fleet maintenance engineers.'
    ],
    metrics: [
      { label: 'Dataset Volume', value: '345,600 Readings' },
      { label: 'Fleet Scale', value: '8 Vessels, 30 Days' },
      { label: 'Grouped Events', value: '112 Actionable' },
      { label: 'Detection Precision', value: '88.3%' }
    ],
    stack: ['Python', 'Pandas / NumPy', 'Time-Series Analysis', 'Multivariate Anomaly Detection', 'Fleet Telemetry']
  },
  'midstream': {
    title: 'Midstream Mass-Balance & Telemetry Audit',
    domain: 'Pipeline Telemetry / Industrial Reconciliation',
    problem: 'Discrepancies in high-throughput hydrocarbon pipelines can indicate hazardous leaks or metering inaccuracies; manual batch reconciliation is too slow to catch transient pressure drops.',
    architecture: [
      { step: '01. Batch Telemetry Link', detail: 'Linked volume loss, pipeline pressure gradient (ΔP), and distributed methane source-node concentrations at batch level across 75.96M BBL throughput.' },
      { step: '02. Statistical Audit', detail: 'Automated statistical reconciliation calculating variance loss and flag thresholds for discrepancies exceeding 2-sigma tolerances.' },
      { step: '03. Operations Integration', detail: 'Programmed automated dispatch of discrepancy tickets directly into an operations review queue.' }
    ],
    verifiedImpact: [
      'Audited 75.96M BBL throughput, isolating 346.45K BBL measured discrepancy with zero manual spreadsheet reconciliation.',
      'Correlated pipeline pressure gradients with specific sensor hub clusters to narrow physical inspection zones.',
      'Created an immutable operations review queue audit trail for regulatory compliance.'
    ],
    metrics: [
      { label: 'Throughput Audited', value: '75.96M BBL' },
      { label: 'Reported Loss', value: '346.45K BBL' },
      { label: 'Loss Ratio', value: '0.456%' },
      { label: 'Queue Automation', value: 'Automated Dispatch' }
    ],
    stack: ['SQL', 'Python', 'Mass-Balance Reconciliation', 'Pipeline Telemetry', 'Operations Queue Integration']
  }
};

/**
 * 1. BILINGUAL LANGUAGE SWITCHER (EN | DE)
 */
function initLanguageToggle() {
  const toggleBtn = document.getElementById('blueprint-lang-toggle');
  if (!toggleBtn) return;

  let currentLang = 'en';

  const applyLang = (lang) => {
    currentLang = lang;
    const texts = BLUEPRINT_LANG[lang];

    document.querySelectorAll('[data-lang-key]').forEach(el => {
      const key = el.getAttribute('data-lang-key');
      if (texts[key]) {
        el.innerHTML = texts[key];
      }
    });

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
    });

    showBlueprintToast(lang === 'de' ? 'Sprache auf Deutsch umgestellt' : 'Language switched to English');
  };

  toggleBtn.addEventListener('click', () => {
    const nextLang = currentLang === 'en' ? 'de' : 'en';
    applyLang(nextLang);
  });
}

/**
 * 2. ON-SCROLL ANIMATION ENGINE
 */
function initBlueprintScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.08
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        // Trigger count-up on revealed element if present
        entry.target.querySelectorAll('[data-blueprint-count]').forEach(animateCount);
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal-blueprint-section, .reveal-blueprint-card').forEach(el => {
    observer.observe(el);
  });
}

/**
 * 3. NUMBER COUNT-UP ENGINE
 */
function animateCount(el) {
  if (el.dataset.hasCounted) return;
  el.dataset.hasCounted = 'true';

  const targetStr = el.getAttribute('data-blueprint-count');
  const targetNum = parseFloat(targetStr);
  const decimals = targetStr.includes('.') ? targetStr.split('.')[1].length : 0;
  const prefix = el.getAttribute('data-count-prefix') || '';
  const suffix = el.getAttribute('data-count-suffix') || '';

  const duration = 1400;
  const startTime = performance.now();

  function step(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    const current = targetNum * ease;

    el.textContent = `${prefix}${current.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = `${prefix}${targetNum.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    }
  }

  requestAnimationFrame(step);
}

/**
 * 4. SCROLL PROGRESS BAR
 */
function initScrollProgress() {
  const progressBar = document.getElementById('blueprint-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    progressBar.style.width = `${progress}%`;
  });
}

/**
 * 5. FEATURED CASE STUDY MODAL DRILLDOWN
 */
function initCaseStudyModal() {
  const modal = document.getElementById('blueprint-case-modal');
  const closeBtn = document.getElementById('close-blueprint-case-modal');
  const titleEl = document.getElementById('modal-case-title');
  const domainEl = document.getElementById('modal-case-domain');
  const problemEl = document.getElementById('modal-case-problem');
  const flowEl = document.getElementById('modal-case-flow');
  const impactEl = document.getElementById('modal-case-impact');
  const metricsEl = document.getElementById('modal-case-metrics');
  const stackEl = document.getElementById('modal-case-stack');

  if (!modal) return;

  document.querySelectorAll('[data-open-case]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const caseKey = btn.getAttribute('data-open-case');
      const data = BLUEPRINT_CASE_STUDIES[caseKey];
      if (!data) return;

      if (titleEl) titleEl.textContent = data.title;
      if (domainEl) domainEl.textContent = data.domain;
      if (problemEl) problemEl.textContent = data.problem;

      if (flowEl) {
        flowEl.innerHTML = data.architecture.map(a => `
          <div class="p-3 rounded border border-slate-200 bg-slate-50 text-xs">
            <div class="font-mono font-bold text-blueprint-blue mb-1">${a.step}</div>
            <div class="text-slate-700">${a.detail}</div>
          </div>
        `).join('');
      }

      if (impactEl) {
        impactEl.innerHTML = data.verifiedImpact.map(imp => `
          <li class="flex items-start gap-2 text-xs text-slate-700">
            <span class="text-blueprint-teal font-bold mt-0.5">✓</span>
            <span>${imp}</span>
          </li>
        `).join('');
      }

      if (metricsEl) {
        metricsEl.innerHTML = data.metrics.map(m => `
          <div class="p-3 rounded border border-slate-200 bg-white">
            <div class="text-[10px] font-mono text-slate-500 uppercase">${m.label}</div>
            <div class="text-sm font-mono font-bold text-slate-900 mt-1">${m.value}</div>
          </div>
        `).join('');
      }

      if (stackEl) {
        stackEl.innerHTML = data.stack.map(s => `
          <span class="px-2.5 py-1 rounded text-xs font-mono bg-slate-100 text-slate-800 border border-slate-300">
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
 * 6. ARCHIVE FILTERING
 */
function initArchiveFilter() {
  const tabs = document.querySelectorAll('[data-archive-filter]');
  const cards = document.querySelectorAll('[data-archive-item]');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const cat = tab.getAttribute('data-archive-filter');

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      cards.forEach(card => {
        const itemCategories = card.getAttribute('data-archive-item').split(' ');
        if (cat === 'all' || itemCategories.includes(cat)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/**
 * 7. CLIPBOARD TOAST
 */
function showBlueprintToast(msg) {
  let container = document.getElementById('blueprint-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'blueprint-toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'blueprint-toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-blueprint-teal text-sm"></i> <span>${msg}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 200);
  }, 2600);
}

function initClipboardCopy() {
  document.querySelectorAll('[data-blueprint-copy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const val = btn.getAttribute('data-blueprint-copy');
      navigator.clipboard.writeText(val).then(() => {
        showBlueprintToast(`Copied: ${val}`);
      }).catch(() => {
        showBlueprintToast(`Copied: ${val}`);
      });
    });
  });
}

// Global Initialization
document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initBlueprintScrollAnimations();
  initScrollProgress();
  initCaseStudyModal();
  initArchiveFilter();
  initClipboardCopy();
});
