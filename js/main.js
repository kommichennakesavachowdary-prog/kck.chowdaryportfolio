/**
 * Main Application Entry Point
 * Initializes components, theme switcher, scroll progress,
 * navbar interactions, resume actions, contact form validation, and modals.
 */

document.addEventListener('DOMContentLoaded', () => {
  const data = window.PORTFOLIO_DATA;
  const animations = window.PortfolioAnimations;
  const components = window.PortfolioComponents;

  if (!data || !animations || !components) return;

  // Set Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme Switcher (Midnight Dark Bento -> Daylight -> Cyber)
  const THEMES = [
    { id: 'midnight', label: 'Midnight' },
    { id: 'light', label: 'Daylight' },
    { id: 'cyber', label: 'Cyber' },
  ];
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabelEl = document.getElementById('theme-label');

  function applyTheme(themeId) {
    const normalized = themeId === 'carbon' ? 'midnight' : themeId;
    const valid = THEMES.find((t) => t.id === normalized) || THEMES[0];
    document.documentElement.setAttribute('data-theme', valid.id);
    if (themeLabelEl) themeLabelEl.textContent = valid.label;
    try {
      localStorage.setItem('kck-theme', valid.id);
    } catch {}
    window.dispatchEvent(new CustomEvent('kck-theme-change', { detail: valid.id }));
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'midnight';
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'midnight';
      const idx = THEMES.findIndex((t) => t.id === current);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id);
    });
  }

  // Profile Photo Fallback (reveals placeholder if image fails to load)
  const profileImg = document.getElementById('profile-photo');
  const profilePlaceholder = document.getElementById('profile-placeholder');
  if (profileImg && profilePlaceholder) {
    profileImg.addEventListener('error', () => {
      profileImg.hidden = true;
      profilePlaceholder.hidden = false;
    });
  }

  // Render Dynamic Sections
  components.renderTechnicalSkills(data.technicalSkills);
  components.renderCreativeSkills(data.creativeSkills);
  components.renderProjects(data.projects);

  // Certifications Section Initialization (Filters, Search, Viewer)
  const certData = window.PORTFOLIO_CERTIFICATES;
  const certFiltersEl = document.getElementById('cert-filters');
  const certSearchInput = document.getElementById('cert-search');
  const certSearchClearBtn = document.getElementById('cert-search-clear');
  const certTotalEl = document.getElementById('cert-total-count');
  const certStatusEl = document.getElementById('cert-results-status');
  const certEmptyEl = document.getElementById('cert-empty-state');
  const certResetBtn = document.getElementById('cert-reset-filters-btn');
  let activeCertFilter = 'All';
  let certSearchQuery = '';

  function updateCertificationsView(shouldRevealNow) {
    if (!certData || !Array.isArray(certData.items)) return;

    const allItems = certData.items;
    if (certTotalEl) certTotalEl.textContent = String(allItems.length);

    const query = certSearchQuery.trim().toLowerCase();
    const filtered = allItems.filter((item) => {
      const matchesCategory =
        activeCertFilter === 'All' ||
        (Array.isArray(item.filterCategories) && item.filterCategories.includes(activeCertFilter));
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = `${item.title} ${item.organization} ${item.date} ${item.badge} ${(item.filterCategories || []).join(' ')}`.toLowerCase();
      return haystack.includes(query);
    });

    components.renderCertifications(filtered);

    if (certEmptyEl) {
      certEmptyEl.hidden = filtered.length > 0;
    }
    if (certSearchClearBtn) {
      certSearchClearBtn.hidden = query.length === 0;
    }
    if (certStatusEl) {
      if (activeCertFilter === 'All' && !query) {
        certStatusEl.textContent = `Showing ${filtered.length} of ${allItems.length} certificates`;
      } else if (activeCertFilter !== 'All' && !query) {
        certStatusEl.textContent = `Showing ${filtered.length} of ${allItems.length} certificates in ${activeCertFilter}`;
      } else {
        certStatusEl.textContent = `Showing ${filtered.length} matching certificate${filtered.length === 1 ? '' : 's'}`;
      }
    }

    if (shouldRevealNow) {
      animations.revealSectionImmediately('certifications');
    } else {
      animations.observeReveals();
    }
  }

  if (certData && certFiltersEl) {
    const filterList = certData.filters || ['All'];
    certFiltersEl.innerHTML = filterList
      .map(
        (cat) => `
      <button
        type="button"
        class="cert-filter-btn ${cat === activeCertFilter ? 'is-active' : ''}"
        data-cert-filter="${cat}"
        aria-pressed="${cat === activeCertFilter ? 'true' : 'false'}"
      >${cat}</button>
    `
      )
      .join('');

    certFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cert-filter]');
      if (!btn) return;
      activeCertFilter = btn.getAttribute('data-cert-filter') || 'All';
      certFiltersEl.querySelectorAll('.cert-filter-btn').forEach((el) => {
        const isSelected = el.getAttribute('data-cert-filter') === activeCertFilter;
        el.classList.toggle('is-active', isSelected);
        el.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      });
      updateCertificationsView(true);
    });

    if (certSearchInput) {
      certSearchInput.addEventListener('input', () => {
        certSearchQuery = certSearchInput.value;
        updateCertificationsView(true);
      });
    }

    if (certSearchClearBtn && certSearchInput) {
      certSearchClearBtn.addEventListener('click', () => {
        certSearchInput.value = '';
        certSearchQuery = '';
        updateCertificationsView(true);
        certSearchInput.focus();
      });
    }

    if (certResetBtn) {
      certResetBtn.addEventListener('click', () => {
        activeCertFilter = 'All';
        certSearchQuery = '';
        if (certSearchInput) certSearchInput.value = '';
        certFiltersEl.querySelectorAll('.cert-filter-btn').forEach((el) => {
          const isAll = el.getAttribute('data-cert-filter') === 'All';
          el.classList.toggle('is-active', isAll);
          el.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        updateCertificationsView(true);
      });
    }

    updateCertificationsView(false);
  }

  // Initialize Animations & Scroll Tracking
  animations.observeReveals();
  animations.initActiveNavTracking();

  // Sticky Navbar, Scroll Progress Bar & Back-to-Top
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');
  let scrollRaf = false;

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? Math.min(100, (y / maxScroll) * 100) : 0;

    if (scrollProgress) scrollProgress.style.width = `${pct.toFixed(1)}%`;
    if (navbar) navbar.classList.toggle('is-scrolled', y > 20);
    if (backToTopBtn) backToTopBtn.hidden = y < 380;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRaf) {
        window.requestAnimationFrame(() => {
          updateScrollUI();
          scrollRaf = false;
        });
        scrollRaf = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Reveal target section immediately when clicking anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const targetId = anchor.getAttribute('href').slice(1);
      if (targetId) animations.revealSectionImmediately(targetId);
    });
  });

  // Mobile Hamburger Menu
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenuOpen(isOpen) {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileMenu.hidden = !isOpen;
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!expanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });
  }

  // Delegated Clicks: Project Concept Modal & Modal Close
  document.addEventListener('click', (e) => {
    const projectBtn = e.target.closest('[data-project-id]');
    if (projectBtn) {
      const id = projectBtn.getAttribute('data-project-id');
      const project = data.projects.find((p) => p.id === id);
      components.openProjectModal(project);
      return;
    }

    const certBtn = e.target.closest('[data-cert-id]');
    if (certBtn && certData && Array.isArray(certData.items)) {
      const certId = certBtn.getAttribute('data-cert-id');
      const cert = certData.items.find((c) => c.id === certId);
      components.openCertificateModal(cert);
      return;
    }

    const closeTarget = e.target.closest('[data-close-modal]');
    if (closeTarget) {
      closeModal(closeTarget.getAttribute('data-close-modal'));
    }
  });

  // Escape to close Modals/Menu & +/-/0 Zoom inside Certificate Modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach((m) => {
        m.hidden = true;
      });
      document.body.style.overflow = '';
      setMobileMenuOpen(false);
      return;
    }

    const certModal = document.getElementById('certificate-modal');
    if (certModal && !certModal.hidden) {
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        components.adjustCertificateZoom(0.25);
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        components.adjustCertificateZoom(-0.25);
      } else if (e.key === '0') {
        e.preventDefault();
        components.resetCertificateZoom();
      }
    }
  });

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
      modal.hidden = true;
      document.body.style.overflow = '';
    }
  }

  // Resume Download & View Modal Actions
  const resumeFeedback = document.getElementById('resume-feedback');

  function buildPrintableResumeHtml() {
    const b = data.brand;
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${b.fullName} - Resume Placeholder</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111827; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 26px; }
    .sub { color: #4b5563; margin-bottom: 12px; font-size: 14px; }
    .notice { background: #f3f4f6; border-left: 4px solid #0284c7; padding: 10px 14px; font-size: 13px; margin-bottom: 20px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; border-bottom: 1px solid #d1d5db; padding-bottom: 4px; margin-top: 20px; }
    ul { padding-left: 18px; }
  </style>
</head>
<body>
  <h1>${b.fullName}</h1>
  <div class="sub">${b.title}</div>
  <div class="sub">Email: ${b.email} | GitHub: ${b.github} | LinkedIn: ${b.linkedin}</div>
  <div class="notice"><strong>Resume Placeholder:</strong> Replace this placeholder by placing your finalized PDF at <code>assets/resume/KCK_Chowdary_Resume.pdf</code> and updating <code>resumePdfPath</code> in <code>js/data.js</code>.</div>
  <h2>Education</h2>
  <p><strong>B.Tech – CSE (AI &amp; DS)</strong><br />${b.college}</p>
  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Programming:</strong> Python, C, JavaScript</li>
    <li><strong>Web Development:</strong> HTML5, CSS3, JavaScript</li>
    <li><strong>Developer Tools:</strong> Git, GitHub, VS Code</li>
  </ul>
  <h2>Creative Skills</h2>
  <p>Video Editing, YouTube Video Editing, Instagram Reels Editing, Thumbnail Design, Poster Design, AI Video Creation</p>
  <h2>Featured Project Concepts</h2>
  <ul>
    <li><strong>CrickAuction – IPL Auction Simulator:</strong> IPL franchise auction simulator concept with player selection, bidding systems, and team budget management.</li>
    <li><strong>Nova AI – Personal AI Assistant:</strong> Personal AI assistant concept combining chat, voice, coding/study support, image generation, and document analysis.</li>
  </ul>
</body>
</html>`;
  }

  function handleDownloadResume() {
    if (data.brand.resumePdfPath) {
      const a = document.createElement('a');
      a.href = data.brand.resumePdfPath;
      a.download = 'KCK_Chowdary_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (resumeFeedback) {
        resumeFeedback.textContent = 'Downloading KCK_Chowdary_Resume.pdf...';
      }
      return;
    }

    const html = buildPrintableResumeHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'KCK_Chowdary_Resume_Placeholder.html';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (resumeFeedback) {
      resumeFeedback.textContent =
        'Downloaded Resume Placeholder (open to Print/Save as PDF, or add your PDF to assets/resume/).';
    }
  }

  function handleViewResume() {
    const modal = document.getElementById('resume-modal');
    const body = document.getElementById('resume-modal-body');
    if (!modal || !body) return;

    const b = data.brand;

    if (b.resumePdfPath) {
      let resumeZoom = 1;
      const previewSrc = b.resumePreviewPath || '';

      body.innerHTML = `
        <div class="cert-modal-header">
          <div class="cert-modal-meta">
            <span class="pill-badge pill-badge--cyan">Official Resume</span>
            <span class="tech-tag">PDF Document</span>
          </div>
          <h3 id="resume-modal-title" class="card-heading">${b.fullName}</h3>
          <p class="cert-modal-sub">B.Tech – Artificial Intelligence &amp; Data Science &bull; Dhanalakshmi Srinivasan University</p>
        </div>

        <div class="cert-viewer-toolbar">
          <div class="cert-zoom-controls" role="group" aria-label="Resume zoom controls">
            <button type="button" id="resume-zoom-out" class="btn btn-xs btn-outline" aria-label="Zoom out">&minus;</button>
            <span id="resume-zoom-level" class="cert-zoom-readout" aria-live="polite">100%</span>
            <button type="button" id="resume-zoom-in" class="btn btn-xs btn-outline" aria-label="Zoom in">+</button>
            <button type="button" id="resume-zoom-reset" class="btn btn-xs btn-outline">Reset</button>
          </div>

          <div class="cert-modal-downloads">
            <a
              href="${b.resumePdfPath}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
            >Open Original PDF</a>
            <a
              href="${b.resumePdfPath}"
              download="KCK_Chowdary_Resume.pdf"
              class="btn btn-primary btn-sm"
            >Download Resume PDF</a>
          </div>
        </div>

        <div id="resume-viewer-stage" class="cert-viewer-stage" tabindex="0" aria-label="Resume preview">
          ${
            previewSrc
              ? `<img
                  id="resume-modal-img"
                  src="${previewSrc}"
                  alt="${b.fullName} Resume"
                  class="cert-modal-img"
                />`
              : `<iframe src="${b.resumePdfPath}#view=FitH" title="${b.fullName} Resume" style="width:100%;height:60vh;border:0;border-radius:6px;background:#fff;"></iframe>`
          }
        </div>
      `;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      const applyResumeZoom = (nextZoom) => {
        resumeZoom = Math.min(2.5, Math.max(0.75, Math.round(nextZoom * 100) / 100));
        const img = document.getElementById('resume-modal-img');
        const readout = document.getElementById('resume-zoom-level');
        const outBtn = document.getElementById('resume-zoom-out');
        const inBtn = document.getElementById('resume-zoom-in');
        const stage = document.getElementById('resume-viewer-stage');

        if (img) {
          img.style.width = `${Math.round(resumeZoom * 100)}%`;
          img.classList.toggle('is-zoomed', resumeZoom > 1);
        }
        if (readout) readout.textContent = `${Math.round(resumeZoom * 100)}%`;
        if (outBtn) outBtn.disabled = resumeZoom <= 0.75;
        if (inBtn) inBtn.disabled = resumeZoom >= 2.5;
        if (stage) stage.classList.toggle('is-zoomed', resumeZoom > 1);
      };

      applyResumeZoom(1);
      document.getElementById('resume-zoom-out')?.addEventListener('click', () => applyResumeZoom(resumeZoom - 0.25));
      document.getElementById('resume-zoom-in')?.addEventListener('click', () => applyResumeZoom(resumeZoom + 0.25));
      document.getElementById('resume-zoom-reset')?.addEventListener('click', () => applyResumeZoom(1));
      document.getElementById('resume-modal-img')?.addEventListener('click', () => {
        applyResumeZoom(resumeZoom === 1 ? 1.5 : 1);
      });
      return;
    }

    body.innerHTML = `
      <span class="pill-badge pill-badge--cyan">Resume Preview</span>
      <h3 id="resume-modal-title" class="card-heading" style="margin-top:0.85rem;">${b.fullName}</h3>
      <p style="color:var(--accent-primary-bright); margin-bottom:0.5rem;">${b.title}</p>
      <p style="color:var(--text-muted); font-size:0.9rem; margin-bottom:1.15rem;">
        <a href="mailto:${b.email}" style="text-decoration:underline;">${b.email}</a> &bull;
        <a href="${b.github}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">GitHub</a> &bull;
        <a href="${b.linkedin}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;">LinkedIn</a>
      </p>

      <div class="sheet-block" style="margin-bottom:0.95rem;">
        <h5>Profile Summary</h5>
        <p>Computer Science and Engineering student specializing in Artificial Intelligence and Data Science at ${b.college}, passionate about programming, web development, technology, and creative video editing.</p>
      </div>

      <div class="resume-sheet-grid" style="margin-bottom:1.15rem;">
        <div class="sheet-block">
          <h5>Education</h5>
          <p><strong>B.Tech – CSE (AI &amp; DS)</strong></p>
          <p>${b.college}</p>
        </div>
        <div class="sheet-block">
          <h5>Technical Skills</h5>
          <p><strong>Programming:</strong> Python, C, JavaScript</p>
          <p><strong>Web:</strong> HTML5, CSS3, JavaScript</p>
          <p><strong>Tools:</strong> Git, GitHub, VS Code</p>
        </div>
        <div class="sheet-block">
          <h5>Creative Skills</h5>
          <p>Video Editing, YouTube Video Editing, Instagram Reels Editing, Thumbnail Design, Poster Design, AI Video Creation</p>
        </div>
        <div class="sheet-block">
          <h5>Featured Project Concepts</h5>
          <p><strong>CrickAuction</strong> – IPL Auction Simulator</p>
          <p><strong>Nova AI</strong> – Personal AI Assistant</p>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
        <button type="button" id="modal-download-resume-btn" class="btn btn-primary btn-sm">Download Resume Placeholder</button>
        <button type="button" id="modal-print-resume-btn" class="btn btn-secondary btn-sm">Print / Save as PDF</button>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';

    document
      .getElementById('modal-download-resume-btn')
      ?.addEventListener('click', handleDownloadResume);
    document.getElementById('modal-print-resume-btn')?.addEventListener('click', () => {
      const printWin = window.open('', '_blank', 'width=840,height=900');
      if (printWin) {
        printWin.document.write(buildPrintableResumeHtml());
        printWin.document.close();
        printWin.focus();
        printWin.print();
      }
    });
  }

  document.querySelectorAll('[data-action="download-resume"]').forEach((btn) => {
    btn.addEventListener('click', handleDownloadResume);
  });
  document.querySelectorAll('[data-action="view-resume"]').forEach((btn) => {
    btn.addEventListener('click', handleViewResume);
  });

  // Copy Email Button
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const contactEmailEl = document.getElementById('contact-email-text');
  if (copyEmailBtn && contactEmailEl) {
    copyEmailBtn.addEventListener('click', async () => {
      const text = contactEmailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        copyEmailBtn.textContent = 'Copied';
        window.setTimeout(() => {
          copyEmailBtn.textContent = 'Copy';
        }, 1800);
      } catch {
        copyEmailBtn.textContent = 'Select';
      }
    });
  }

  // Contact Form Validation & Reliable Delivery (Web3Forms AJAX or Native FormSubmit POST + Gmail Fallback)
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('contact-submit-btn');
  const submitLabel = document.getElementById('contact-submit-label');
  const honeyInput = document.getElementById('contact-honey');
  const hiddenSubjectInput = document.getElementById('contact-hidden-subject');

  function buildFallbackActions(subjectVal, formattedBody) {
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'status-actions';

    const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      data.brand.email
    )}&su=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(formattedBody)}`;

    const mailtoHref = `mailto:${encodeURIComponent(
      data.brand.email
    )}?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(formattedBody)}`;

    const gmailLink = document.createElement('a');
    gmailLink.href = gmailHref;
    gmailLink.target = '_blank';
    gmailLink.rel = 'noopener noreferrer';
    gmailLink.className = 'btn btn-primary btn-xs';
    gmailLink.textContent = 'Send via Gmail';

    const mailLink = document.createElement('a');
    mailLink.href = mailtoHref;
    mailLink.className = 'btn btn-secondary btn-xs';
    mailLink.textContent = 'Open Mail App';

    const copyMsgBtn = document.createElement('button');
    copyMsgBtn.type = 'button';
    copyMsgBtn.className = 'btn btn-outline btn-xs';
    copyMsgBtn.textContent = 'Copy Message';
    copyMsgBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`Subject: ${subjectVal}\n${formattedBody}`);
        copyMsgBtn.textContent = 'Message Copied!';
      } catch {
        copyMsgBtn.textContent = 'Copy Unavailable';
      }
    });

    actionsDiv.appendChild(gmailLink);
    actionsDiv.appendChild(mailLink);
    actionsDiv.appendChild(copyMsgBtn);
    return actionsDiv;
  }

  if (contactForm && formStatus) {
    const fields = {
      name: {
        input: document.getElementById('contact-name'),
        error: document.getElementById('error-name'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).'),
      },
      email: {
        input: document.getElementById('contact-email'),
        error: document.getElementById('error-email'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())
            ? ''
            : 'Please enter a valid email address.',
      },
      subject: {
        input: document.getElementById('contact-subject'),
        error: document.getElementById('error-subject'),
        validate: (v) => (v.trim().length >= 3 ? '' : 'Please enter a subject (at least 3 characters).'),
      },
      message: {
        input: document.getElementById('contact-message'),
        error: document.getElementById('error-message'),
        validate: (v) =>
          v.trim().length >= 10
            ? ''
            : 'Please enter a message (at least 10 characters).',
      },
    };

    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input || !error) return;
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          const msg = validate(input.value);
          error.textContent = msg;
          input.classList.toggle('is-invalid', Boolean(msg));
        }
      });
    });

    contactForm.addEventListener('submit', async (e) => {
      // Honeypot bot guard
      if (honeyInput && honeyInput.value.trim() !== '') {
        e.preventDefault();
        return;
      }

      let hasErrors = false;
      Object.values(fields).forEach(({ input, error, validate }) => {
        if (!input || !error) return;
        const msg = validate(input.value);
        error.textContent = msg;
        input.classList.toggle('is-invalid', Boolean(msg));
        if (msg) hasErrors = true;
      });

      if (hasErrors) {
        e.preventDefault();
        formStatus.hidden = false;
        formStatus.className = 'form-status form-status--error';
        formStatus.textContent = 'Please fix the highlighted fields before sending.';
        return;
      }

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();
      const formattedBody = `Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`;

      // Direct AJAX delivery to data.brand.email (FormSubmit primary, automatic Web3Forms failover)
      e.preventDefault();
      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending...';
      formStatus.hidden = false;
      formStatus.className = 'form-status form-status--info';
      formStatus.textContent = `Sending your message to ${data.brand.email}...`;

      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 150000);
      const slowHintId = window.setTimeout(() => {
        if (!formStatus.classList.contains('form-status--info')) return;
        formStatus.textContent =
          data.brand.contactProvider === 'formsubmit'
            ? `Delivering your message to ${data.brand.email} (FormSubmit relay can take 30–90 seconds, please keep this tab open)...`
            : `Still sending your message to ${data.brand.email}...`;
      }, 4500);

      async function postJson(url, bodyObj, signal) {
        const resp = await fetch(url, {
          method: 'POST',
          signal,
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(bodyObj),
        });
        const result = await resp.json().catch(() => ({}));
        const ok =
          resp.ok &&
          (result.ok === true || result.success === true || result.success === 'true');
        return { ok, status: resp.status, result };
      }

      try {
        let delivered = false;
        let lastMessage = '';
        const formspreeUrl = (data.brand.formspreeEndpoint || '').trim();

        // 1. Primary fast path (< 1s): Formspree when configured
        if (formspreeUrl) {
          const fsController = new AbortController();
          const fsTimeout = window.setTimeout(() => fsController.abort(), 15000);
          try {
            const spRes = await postJson(
              formspreeUrl,
              {
                name: nameVal,
                email: emailVal,
                _replyto: emailVal,
                _subject: `Portfolio Contact: ${subjectVal}`,
                subject: subjectVal,
                message: messageVal,
              },
              fsController.signal
            );
            if (spRes.ok) {
              delivered = true;
            } else {
              lastMessage = String(
                spRes.result.error || spRes.result.message || `HTTP ${spRes.status}`
              );
            }
          } catch (spErr) {
            lastMessage = spErr && spErr.name === 'AbortError' ? 'Request timed out' : (spErr && spErr.message) || '';
          } finally {
            window.clearTimeout(fsTimeout);
          }
        }

        // 2. FormSubmit path (when configured as active provider)
        const formSubmitEnabled = !delivered && data.brand.contactProvider === 'formsubmit';
        if (formSubmitEnabled) {
          try {
            const fsRes = await postJson(
              `https://formsubmit.co/ajax/${encodeURIComponent(data.brand.email)}`,
              {
                name: nameVal,
                email: emailVal,
                _subject: `Portfolio Contact: ${subjectVal}`,
                message: messageVal,
              },
              controller.signal
            );
            if (fsRes.ok) {
              delivered = true;
            } else {
              lastMessage = String(fsRes.result.message || `HTTP ${fsRes.status}`);
              if (/activat/i.test(lastMessage)) {
                formStatus.className = 'form-status form-status--info';
                formStatus.innerHTML = '';
                const actP = document.createElement('p');
                actP.textContent = `One-time email activation required: FormSubmit sent an "Activate Form" link to ${data.brand.email} (check Primary, Spam, or Promotions). Click it once, then resend, or use a quick option below:`;
                formStatus.appendChild(actP);
                formStatus.appendChild(buildFallbackActions(subjectVal, formattedBody));
                return;
              }
            }
          } catch (fsErr) {
            lastMessage = fsErr && fsErr.name === 'AbortError' ? 'Request timed out' : (fsErr && fsErr.message) || '';
          }
        }

        // 3. Explicit Web3Forms path (only when selected as contactProvider)
        if (!delivered && data.brand.contactProvider === 'web3forms' && data.brand.web3formsAccessKey) {
          const w3Controller = new AbortController();
          const w3Timeout = window.setTimeout(() => w3Controller.abort(), 15000);
          try {
            const w3Res = await postJson(
              'https://api.web3forms.com/submit',
              {
                access_key: data.brand.web3formsAccessKey.trim(),
                from_name: 'KCK CHOWDARY Portfolio',
                name: nameVal,
                email: emailVal,
                replyto: emailVal,
                subject: `Portfolio Contact: ${subjectVal}`,
                message: messageVal,
              },
              w3Controller.signal
            );
            if (w3Res.ok) {
              delivered = true;
            } else if (!lastMessage) {
              lastMessage = String(w3Res.result.message || `HTTP ${w3Res.status}`);
            }
          } finally {
            window.clearTimeout(w3Timeout);
          }
        }

        if (delivered) {
          formStatus.className = 'form-status form-status--success';
          formStatus.textContent = `Message sent successfully to ${data.brand.email}! Thank you for reaching out.`;
          contactForm.reset();
          return;
        }

        throw new Error(lastMessage || 'Automatic delivery unavailable');
      } catch (err) {
        formStatus.className = 'form-status form-status--error';
        formStatus.innerHTML = '';
        const errP = document.createElement('p');
        const detail = err && err.message ? ` (${err.message})` : '';
        errP.textContent = `Could not complete automatic delivery right now${detail}. Send directly via Gmail, Mail App, or Copy below:`;
        formStatus.appendChild(errP);
        formStatus.appendChild(buildFallbackActions(subjectVal, formattedBody));
      } finally {
        window.clearTimeout(timeoutId);
        window.clearTimeout(slowHintId);
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = 'Send Message';
      }
    });
  }
});
