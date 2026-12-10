// Google Play App Wizard — Interactive Walkthrough, Contextual Hints & Help/FAQ
// Addresses user onboarding, context-sensitive guidance, and accessible help/FAQ.

(function (global) {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, c => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  // ─── Context-Sensitive Section Hints ───────────────────────────────
  const SECTION_HINTS = {
    'getting-started': {
      title: 'Before you build or upload',
      body: 'Start identity verification early — personal ID checks take days, and organization D-U-N-S numbers can take 30+ days. Remember: Free apps can never be switched to Paid later.'
    },
    'create-app': {
      title: 'Don\'t forget reviewer credentials',
      body: 'If any screen requires login, subscription, or special hardware, explain how reviewers can test it under App Access — blocked access is one of the fastest rejection triggers.'
    },
    'store-listing': {
      title: 'First impressions & exact graphic sizes',
      body: 'Use the built-in Store Listing Drafter and offline Asset Validator below to verify your 512×512 icon, 1024×500 banner, and screenshots before uploading to Play Console.'
    },
    'app-content': {
      title: 'Consistency prevents policy rejections',
      body: 'Make sure your Privacy Policy, Data Safety answers, Ads declaration, and Content Rating all match what your actual app binary and third-party SDKs do.'
    },
    'pricing': {
      title: 'Start focused if you want fewer surprises',
      body: 'Remember Google takes 15% on your first $1M/year in revenue (30% after). If you plan to use Closed Testing services, select all countries/regions on the test track.'
    },
    'build-upload': {
      title: 'AAB + Play App Signing + Target API',
      body: 'New apps must upload a signed .aab bundle (not .apk), opt into Play App Signing, and target Android 16 (API 36) or the latest annual Play requirement.'
    },
    'testing': {
      title: 'Personal account? Plan for 12 testers × 14 days',
      body: 'Personal developer accounts created after Nov 2023 must keep 12+ opted-in testers for 14 consecutive days in Closed Testing before Production unlocks. Log them in the tracker below!'
    },
    'launch': {
      title: 'Use a staged rollout for safety',
      body: 'Even after testing, launching at 20% first lets you watch Android Vitals for crashes before rolling out to 100% of users.'
    },
    'post-launch': {
      title: 'Keep vitals healthy after launch',
      body: 'Stay below Google\'s bad-behavior thresholds (crash rate < 1.09%, ANR rate < 0.47%), reply to early reviews, and watch annual Target SDK deadlines.'
    }
  };

  // ─── FAQ Content ───────────────────────────────────────────────────
  const FAQ_ITEMS = [
    {
      q: 'How do I get started as a first-time developer?',
      a: 'First, click <strong>Take the quiz</strong> on the Home screen so the wizard hides steps that don\'t apply to your app. Then work from <strong>Getting Started</strong> down through <strong>Launch</strong>, checking off tasks and keeping notes as you go.'
    },
    {
      q: 'What is the "12 testers for 14 days" requirement?',
      a: 'Personal Google Play developer accounts created after November 2023 must run a Closed Test with at least 12 testers continuously opted in for 14 consecutive days before Google lets you apply for Production access. Use the <strong>14-Day Test Tracker</strong> under <em>Testing → Closed Testing Track</em> to track your testers and countdown.'
    },
    {
      q: 'Do my images or checklist data leave my device?',
      a: 'No. Everything you check off, draft, or note stays locally on your device. When you drop icons, feature graphics, or screenshots into the <strong>Asset Validator</strong> or <strong>Pro Generators</strong>, all image checks and canvas exports happen 100% offline in your browser/app.'
    },
    {
      q: 'How do I make the app match my phone or OS Dark/Light mode?',
      a: 'Open <strong>Settings</strong> in the sidebar (or tap the theme button in the sidebar tools) and choose <strong>System</strong>. In System mode, the app automatically switches between Light and Dark whenever your device theme changes.'
    },
    {
      q: 'How do Required vs. Optional badges and filters work?',
      a: '<strong>Required</strong> steps must be finished before Google will let your release go live (and some update automatically based on your quiz answers, like Closed Testing for personal accounts). Use the filter pills at the top of any section to focus on <strong>Remaining</strong> or <strong>Required only</strong> steps.'
    },
    {
      q: 'How can I move my progress to another device or back it up?',
      a: 'Click the <strong>📂</strong> button next to the app selector in the sidebar to manage multiple apps or export/import a full <strong>JSON backup</strong> (Pro). You can also export clean <strong>Markdown</strong> checklists or printable <strong>PDF</strong> reports anytime.'
    },
    {
      q: 'What is included in Pro Launch Kit vs. Free?',
      a: 'All 9 checklist stages, the personalization quiz, Store Listing & Release Notes Drafters, offline Asset Validator, SDK → Data Safety Cheat Sheet, 14-Day Closed Test Tracker, notes, search, and filters are completely free. <strong>Pro Launch Kit</strong> (one-time unlock) adds the 1080×1920 Screenshot Studio, 1024×500 Feature Graphic Generator, Privacy Policy HTML Generator, unlimited app projects, JSON backups, and Markdown/PDF exports.'
    }
  ];

  // ─── Interactive Walkthrough Steps ──────────────────────────────────
  const TOUR_STEPS = [
    {
      target: '#welcomeHero, .welcome-hero',
      area: 'main',
      title: 'Welcome to Play Publish: App Wizard',
      body: 'Publishing to Google Play has dozens of hidden rules across store graphics, Data Safety, billing, and testing. This interactive workbench walks you through every step from day one to launch.',
      hint: 'Tip: You can replay this tour or open Help & FAQ anytime from Settings or the sidebar.'
    },
    {
      target: '#profileCard',
      area: 'main',
      title: '1. Personalize Your Checklist',
      body: 'Answer 7 quick questions about your developer account, pricing, ads, login, and target age. Irrelevant steps hide automatically, and relevant steps gain custom "For your app" advice.',
      hint: 'Personal account? The wizard automatically marks the 12-tester / 14-day closed test as Required.'
    },
    {
      target: '#toolsBanner',
      area: 'main',
      title: '2. Built-in Launch Workbench Tools',
      body: 'Jump straight into interactive tools: draft Store Listing copy with live character counters, validate icons & screenshots offline, map SDKs to Data Safety, and track your 14-day closed test.',
      hint: 'Each tool also appears right inside the matching checklist step when you expand it.'
    },
    {
      target: '#sidebarNav',
      area: 'sidebar',
      title: '3. Track All 9 Publishing Stages',
      body: 'Follow the 9 stages in order or jump to any section. As you check items off, progress bars update automatically across every step, section, and app project.',
      hint: 'Inside each section, use the filter pills (Remaining / Required / Has notes) to stay focused.'
    },
    {
      target: '#searchInput',
      area: 'sidebar',
      title: '4. Search & Manage Multiple Apps',
      body: 'Use the top switcher (📂) to track multiple apps separately, and search across all steps, tips, and your personal notes anytime (Ctrl+K on desktop).',
      hint: 'Your notes and checklists auto-save locally on your device.'
    },
    {
      target: '.sidebar-tools',
      area: 'sidebar',
      title: '5. System Theme, Settings, Help & Rate',
      body: 'Switch between System, Light, and Dark themes, toggle contextual hints, open Help & FAQ, export reports, or tap Settings to rate the app on Google Play.',
      hint: 'Choose "System" in Settings to follow your device theme automatically!'
    }
  ];

  // ─── Tour Controller ───────────────────────────────────────────────
  let tourIndex = 0;
  let tourActive = false;
  let tourCallbacks = null;
  let lastTarget = null;

  function clearHighlight() {
    if (lastTarget) {
      lastTarget.classList.remove('tour-highlight-el');
      lastTarget = null;
    }
  }

  function positionCard(card, targetEl) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardRect = card.getBoundingClientRect();
    const cw = Math.min(cardRect.width || 360, vw - 24);
    const ch = cardRect.height || 260;

    if (!targetEl || vw <= 640) {
      // On narrow mobile screens, dock neatly near the bottom with safe padding
      card.style.left = Math.max(12, (vw - cw) / 2) + 'px';
      card.style.top = Math.max(16, vh - ch - 20) + 'px';
      return;
    }

    const r = targetEl.getBoundingClientRect();
    let left, top;

    // Prefer placing to the right of sidebar targets, or below/above main targets
    if (r.right + cw + 24 <= vw) {
      left = r.right + 16;
      top = Math.min(Math.max(16, r.top), vh - ch - 16);
    } else if (r.bottom + ch + 20 <= vh) {
      left = Math.min(Math.max(16, r.left), vw - cw - 16);
      top = r.bottom + 14;
    } else if (r.top - ch - 20 >= 16) {
      left = Math.min(Math.max(16, r.left), vw - cw - 16);
      top = r.top - ch - 14;
    } else {
      left = Math.max(16, (vw - cw) / 2);
      top = Math.max(16, (vh - ch) / 2);
    }

    card.style.left = Math.round(left) + 'px';
    card.style.top = Math.round(top) + 'px';
  }

  function updateSpotlight(spotlight, targetEl) {
    if (!targetEl) {
      spotlight.style.opacity = '0';
      return;
    }
    const r = targetEl.getBoundingClientRect();
    const pad = 6;
    spotlight.style.opacity = '1';
    spotlight.style.left = Math.max(0, r.left - pad) + 'px';
    spotlight.style.top = Math.max(0, r.top - pad) + 'px';
    spotlight.style.width = (r.width + pad * 2) + 'px';
    spotlight.style.height = (r.height + pad * 2) + 'px';
  }

  function renderTourStep() {
    if (!tourActive) return;
    const overlay = document.getElementById('tourOverlay');
    const spotlight = document.getElementById('tourSpotlight');
    const card = document.getElementById('tourCard');
    const step = TOUR_STEPS[tourIndex];
    if (!overlay || !step) return;

    // Ensure home screen is shown for the welcome tour steps
    if (step.area === 'main' && tourCallbacks && tourCallbacks.ensureHome) {
      tourCallbacks.ensureHome();
    }

    // Handle mobile sidebar visibility for sidebar vs main steps
    if (window.innerWidth <= 768 && tourCallbacks) {
      if (step.area === 'sidebar') tourCallbacks.openSidebar();
      else tourCallbacks.closeSidebar();
    }

    clearHighlight();
    const targetEl = document.querySelector(step.target);
    if (targetEl) {
      lastTarget = targetEl;
      targetEl.classList.add('tour-highlight-el');
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
    }

    const isLast = tourIndex === TOUR_STEPS.length - 1;
    card.innerHTML = `
      <div class="tour-step-top">
        <span class="tour-pill">Walkthrough · ${tourIndex + 1} of ${TOUR_STEPS.length}</span>
        <button type="button" class="tour-skip" id="tourSkipBtn">Skip</button>
      </div>
      <h4 class="tour-title">${esc(step.title)}</h4>
      <p class="tour-body">${esc(step.body)}</p>
      ${step.hint ? `<div class="tour-hint">💡 ${esc(step.hint)}</div>` : ''}
      <div class="tour-actions">
        <button type="button" class="tour-help-link" id="tourFaqLink">❓ Help &amp; FAQ</button>
        <div class="tour-nav-btns">
          ${tourIndex > 0 ? '<button type="button" class="btn-cancel" id="tourPrevBtn">Back</button>' : ''}
          <button type="button" class="btn-primary" id="tourNextBtn">${isLast ? 'Finish Tour ✓' : 'Next →'}</button>
        </div>
      </div>`;

    document.getElementById('tourSkipBtn').addEventListener('click', () => endTour(true));
    document.getElementById('tourFaqLink').addEventListener('click', () => {
      endTour(true);
      if (tourCallbacks && tourCallbacks.openHelp) tourCallbacks.openHelp();
    });
    const prevBtn = document.getElementById('tourPrevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { tourIndex--; renderTourStep(); });
    document.getElementById('tourNextBtn').addEventListener('click', () => {
      if (isLast) endTour(true);
      else { tourIndex++; renderTourStep(); }
    });

    // Wait briefly for smooth scroll / sidebar animation to settle before measuring rects
    setTimeout(() => {
      if (!tourActive) return;
      updateSpotlight(spotlight, targetEl);
      positionCard(card, targetEl);
    }, window.innerWidth <= 768 ? 280 : 120);
  }

  function startTour(callbacks) {
    tourCallbacks = callbacks || {};
    tourIndex = 0;
    tourActive = true;
    const overlay = document.getElementById('tourOverlay');
    if (overlay) {
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
    }
    renderTourStep();
  }

  function endTour(markDone) {
    tourActive = false;
    clearHighlight();
    const overlay = document.getElementById('tourOverlay');
    if (overlay) {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
    }
    if (window.innerWidth <= 768 && tourCallbacks && tourCallbacks.closeSidebar) {
      tourCallbacks.closeSidebar();
    }
    if (markDone && tourCallbacks && tourCallbacks.onComplete) {
      tourCallbacks.onComplete();
    }
  }

  // Reposition spotlight cleanly on resize/scroll
  window.addEventListener('resize', () => {
    if (!tourActive) return;
    const step = TOUR_STEPS[tourIndex];
    const targetEl = step && document.querySelector(step.target);
    updateSpotlight(document.getElementById('tourSpotlight'), targetEl);
    positionCard(document.getElementById('tourCard'), targetEl);
  });

  // ─── Contextual Hint Banner ────────────────────────────────────────
  function renderSectionHint(sectionId, hintsEnabled, onDisableHints) {
    if (!hintsEnabled) return null;
    const info = SECTION_HINTS[sectionId];
    if (!info) return null;

    const el = document.createElement('div');
    el.className = 'context-hint-banner';
    el.innerHTML = `
      <div class="context-hint-icon">💡</div>
      <div class="context-hint-copy">
        <strong>${esc(info.title)}:</strong> ${esc(info.body)}
      </div>
      <button type="button" class="context-hint-hide" title="Turn off contextual hints">Hide hints</button>`;
    el.querySelector('.context-hint-hide').addEventListener('click', () => {
      if (onDisableHints) onDisableHints();
    });
    return el;
  }

  // ─── Help & FAQ Rendering ──────────────────────────────────────────
  function renderFaqList(container, query) {
    const q = (query || '').trim().toLowerCase();
    const filtered = q
      ? FAQ_ITEMS.filter(item => (item.q + ' ' + item.a).toLowerCase().includes(q))
      : FAQ_ITEMS;

    if (!filtered.length) {
      container.innerHTML = `<div class="tool-empty">No FAQ topics match "${esc(query)}".</div>`;
      return;
    }

    container.innerHTML = filtered.map((item, idx) => `
      <details class="faq-item" ${idx === 0 || q ? 'open' : ''}>
        <summary class="faq-q">${esc(item.q)}</summary>
        <div class="faq-a">${item.a}</div>
      </details>`).join('');
  }

  global.WIZARD_HELP = {
    startTour,
    endTour,
    isTourActive: () => tourActive,
    renderSectionHint,
    renderFaqList
  };
})(window);
