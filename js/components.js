/**
 * Component Renderers: Technical Skills, Creative Skills, Projects, and Modals.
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
          <span class="skill-cat-count">${cat.items.length} Core</span>
        </div>
        <div class="skill-items-list">
          ${cat.items
            .map(
              (item) => `
            <div class="skill-item-tile">
              <div class="skill-icon-box" aria-hidden="true">${escapeHtml(item.code)}</div>
              <div>
                <span class="skill-item-name">${escapeHtml(item.name)}</span>
                <span class="skill-item-note">${escapeHtml(item.note)}</span>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </article>
    `
      )
      .join('');
  }

  function getCreativePreviewMarkup(type) {
    switch (type) {
      case 'timeline':
        return `
          <div class="preview-timeline-tracks" aria-hidden="true">
            <div class="track-bar"></div>
            <div class="track-bar track-bar--cyan"></div>
            <div class="track-bar" style="width:82%"></div>
          </div>`;
      case 'youtube':
        return `
          <div class="preview-aspect-16x9" aria-hidden="true">
            <span class="preview-play-triangle"></span>
          </div>`;
      case 'reels':
        return `
          <div class="preview-aspect-9x16" aria-hidden="true">
            <span class="preview-reel-dot"></span>
          </div>`;
      case 'thumbnail':
        return `
          <div class="preview-thirds-grid" aria-hidden="true">FOCUS</div>`;
      case 'poster':
        return `
          <div class="preview-poster-layout" aria-hidden="true">
            <span class="poster-block-lg"></span>
            <span class="poster-line"></span>
            <span class="poster-line" style="width:70%"></span>
          </div>`;
      case 'aivideo':
      default:
        return `
          <div class="preview-ai-wave" aria-hidden="true">
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
            <span class="wave-bar"></span>
          </div>`;
    }
  }

  function renderCreativeSkills(skills) {
    const container = document.getElementById('creative-skills-grid');
    if (!container) return;

    container.innerHTML = skills
      .map(
        (skill) => `
      <article class="creative-card glass-card reveal">
        <div class="creative-preview">
          <span class="creative-preview-label">${escapeHtml(skill.previewLabel)}</span>
          ${getCreativePreviewMarkup(skill.previewType)}
        </div>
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
          <span class="project-status-badge">${escapeHtml(project.number)} // ${escapeHtml(project.status)}</span>
        </div>

        <div class="project-body">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-desc">${escapeHtml(project.description)}</p>

          <div class="project-tags">
            ${project.categories
              .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
              .join('')}
          </div>

          <div class="project-modules">
            <span class="project-modules-label">${escapeHtml(project.modulesLabel)}</span>
            <ul class="project-modules-list">
              ${project.modules.map((mod) => `<li>${escapeHtml(mod)}</li>`).join('')}
            </ul>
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
              <span>Concept Details</span>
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
          Visit GitHub Profile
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

  return {
    renderTechnicalSkills,
    renderCreativeSkills,
    renderProjects,
    openProjectModal,
  };
})();
