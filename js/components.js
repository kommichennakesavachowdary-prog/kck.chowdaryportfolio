/**
 * Simplified Component Renderers: Clean Technical Skill Chips,
 * Clean Creative Skill Cards, Projects, and Project Details Modal.
 */

window.PortfolioComponents = (function () {
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTechnicalSkills(categories) {
    const container = document.getElementById('technical-skills-grid');
    if (!container) return;

    container.innerHTML = categories
      .map(
        (cat) => `
      <article class="skill-category-card glass-card reveal">
        <div class="skill-cat-head">
          <h3 class="skill-cat-title">${escapeHtml(cat.category)}</h3>
        </div>
        <div class="skill-chips-row">
          ${cat.items
            .map((item) => `<span class="skill-chip">${escapeHtml(item.name)}</span>`)
            .join('')}
        </div>
      </article>
    `
      )
      .join('');
  }

  function renderCreativeSkills(skills) {
    const container = document.getElementById('creative-skills-grid');
    if (!container) return;

    container.innerHTML = skills
      .map(
        (skill) => `
      <article class="creative-simple-card glass-card reveal">
        <h3 class="creative-card-title">${escapeHtml(skill.title)}</h3>
        <p class="creative-card-desc">${escapeHtml(skill.description)}</p>
      </article>
    `
      )
      .join('');
  }

  function renderProjects(projects) {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    container.innerHTML = projects
      .map(
        (project) => `
      <article class="project-card glass-card reveal">
        <div class="project-thumb-wrap">
          <img
            src="${escapeHtml(project.thumbnail)}"
            alt="${escapeHtml(project.thumbnailAlt)}"
            class="project-thumb"
            loading="lazy"
          />
          <span class="project-status-badge">${escapeHtml(project.status)}</span>
        </div>

        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>

          <div class="project-tags">
            ${project.categories
              .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
              .join('')}
          </div>

          <div class="project-actions">
            <a
              href="${escapeHtml(project.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              <span>GitHub</span>
            </a>
            <button
              type="button"
              class="btn btn-secondary btn-sm"
              data-project-id="${escapeHtml(project.id)}"
            >
              <span>Details</span>
            </button>
            ${
              project.demoUrl
                ? `<a
                    href="${escapeHtml(project.demoUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-outline btn-sm"
                  >
                    <span>Live Demo</span>
                  </a>`
                : ''
            }
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function openProjectModal(project) {
    const modal = document.getElementById('project-modal');
    const body = document.getElementById('project-modal-body');
    if (!modal || !body || !project) return;

    body.innerHTML = `
      <span class="pill-badge pill-badge--cyan">${escapeHtml(project.status)}</span>
      <h3 id="project-modal-title" class="card-heading" style="margin-top:0.85rem;">${escapeHtml(project.title)}</h3>
      <img
        src="${escapeHtml(project.thumbnail)}"
        alt="${escapeHtml(project.thumbnailAlt)}"
        style="width:100%; border-radius:12px; margin-bottom:1.1rem; border:1px solid var(--border-glass);"
      />
      <p class="about-paragraph" style="margin-bottom:1rem;">${escapeHtml(project.description)}</p>
      <div class="project-tags" style="margin-bottom:1.1rem;">
        ${project.categories.map((c) => `<span class="tech-tag">${escapeHtml(c)}</span>`).join('')}
      </div>
      <div class="project-modules" style="margin-bottom:1.25rem;">
        <span class="project-modules-label">${escapeHtml(project.modulesLabel)}</span>
        <ul class="project-modules-list">
          ${project.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join('')}
        </ul>
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
        <a
          href="${escapeHtml(project.githubUrl)}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-primary btn-sm"
        >
          ${project.demoUrl ? 'View GitHub Repo' : 'Visit GitHub Profile'}
        </a>
        ${
          project.demoUrl
            ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Open Live Demo</a>`
            : ''
        }
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  let currentCertZoom = 1;

  function renderCertifications(certificates) {
    const container = document.getElementById('certifications-grid');
    if (!container) return;

    if (!certificates || certificates.length === 0) {
      container.innerHTML = '';
      return;
    }

    container.innerHTML = certificates
      .map(
        (cert) => `
      <article class="cert-card glass-card reveal">
        <div class="cert-thumb-wrap">
          <img
            src="${escapeHtml(cert.previewImage)}"
            alt="${escapeHtml(cert.title)} certificate issued by ${escapeHtml(cert.organization)}"
            class="cert-thumb"
            loading="lazy"
          />
          <span class="cert-format-pill">${cert.fileType === 'pdf' ? 'PDF' : 'JPG'}</span>
        </div>

        <div class="cert-body">
          <div class="cert-card-top">
            <span class="pill-badge">${escapeHtml(cert.badge)}</span>
          </div>
          <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
          <p class="cert-org">${escapeHtml(cert.organization)}</p>
          <p class="cert-date">Completed: <span>${escapeHtml(cert.date)}</span></p>

          <div class="cert-actions">
            <button
              type="button"
              class="btn btn-primary btn-sm"
              data-cert-id="${escapeHtml(cert.id)}"
            >
              <span>View Certificate</span>
            </button>
            <a
              href="${escapeHtml(cert.fileUrl)}"
              download="${escapeHtml(cert.downloadName)}"
              class="btn btn-secondary btn-sm"
            >
              <span>Download Certificate</span>
            </a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function applyCertificateZoom(nextZoom) {
    currentCertZoom = Math.min(2.5, Math.max(0.75, Math.round(nextZoom * 100) / 100));
    const img = document.getElementById('cert-modal-img');
    const readout = document.getElementById('cert-zoom-level');
    const zoomOutBtn = document.getElementById('cert-zoom-out');
    const zoomInBtn = document.getElementById('cert-zoom-in');
    const stage = document.getElementById('cert-viewer-stage');

    if (img) {
      img.style.width = `${Math.round(currentCertZoom * 100)}%`;
      img.classList.toggle('is-zoomed', currentCertZoom > 1);
    }
    if (readout) {
      readout.textContent = `${Math.round(currentCertZoom * 100)}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = currentCertZoom <= 0.75;
    if (zoomInBtn) zoomInBtn.disabled = currentCertZoom >= 2.5;
    if (stage) {
      stage.classList.toggle('is-zoomed', currentCertZoom > 1);
    }
  }

  function openCertificateModal(cert) {
    const modal = document.getElementById('certificate-modal');
    const body = document.getElementById('certificate-modal-body');
    if (!modal || !body || !cert) return;

    currentCertZoom = 1;

    body.innerHTML = `
      <div class="cert-modal-header">
        <div class="cert-modal-meta">
          <span class="pill-badge pill-badge--cyan">${escapeHtml(cert.badge)}</span>
          <span class="tech-tag">${cert.fileType === 'pdf' ? 'PDF Document' : 'Image Certificate'}</span>
        </div>
        <h3 id="cert-modal-title" class="card-heading">${escapeHtml(cert.title)}</h3>
        <p class="cert-modal-sub">
          <strong>${escapeHtml(cert.organization)}</strong> &bull; ${escapeHtml(cert.date)}
        </p>
      </div>

      <div class="cert-viewer-toolbar">
        <div class="cert-zoom-controls" role="group" aria-label="Certificate zoom controls">
          <button type="button" id="cert-zoom-out" class="btn btn-xs btn-outline" aria-label="Zoom out">&minus;</button>
          <span id="cert-zoom-level" class="cert-zoom-readout" aria-live="polite">100%</span>
          <button type="button" id="cert-zoom-in" class="btn btn-xs btn-outline" aria-label="Zoom in">+</button>
          <button type="button" id="cert-zoom-reset" class="btn btn-xs btn-outline">Reset</button>
        </div>

        <div class="cert-modal-downloads">
          ${
            cert.fileType === 'pdf'
              ? `<a
                  href="${escapeHtml(cert.fileUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary btn-sm"
                >Open Original PDF</a>`
              : ''
          }
          <a
            href="${escapeHtml(cert.fileUrl)}"
            download="${escapeHtml(cert.downloadName)}"
            class="btn btn-primary btn-sm"
          >Download Certificate</a>
        </div>
      </div>

      <div id="cert-viewer-stage" class="cert-viewer-stage" tabindex="0" aria-label="Certificate full preview">
        <img
          id="cert-modal-img"
          src="${escapeHtml(cert.previewImage)}"
          alt="${escapeHtml(cert.title)} certificate issued by ${escapeHtml(cert.organization)}"
          class="cert-modal-img"
        />
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    applyCertificateZoom(1);

    document.getElementById('cert-zoom-out')?.addEventListener('click', () => {
      applyCertificateZoom(currentCertZoom - 0.25);
    });
    document.getElementById('cert-zoom-in')?.addEventListener('click', () => {
      applyCertificateZoom(currentCertZoom + 0.25);
    });
    document.getElementById('cert-zoom-reset')?.addEventListener('click', () => {
      applyCertificateZoom(1);
    });
    document.getElementById('cert-modal-img')?.addEventListener('click', () => {
      applyCertificateZoom(currentCertZoom === 1 ? 1.5 : 1);
    });
  }

  return {
    renderTechnicalSkills,
    renderCreativeSkills,
    renderProjects,
    openProjectModal,
    renderCertifications,
    openCertificateModal,
    adjustCertificateZoom: (delta) => applyCertificateZoom(currentCertZoom + delta),
    resetCertificateZoom: () => applyCertificateZoom(1),
  };
})();
