/**
 * Fast Animations: Scroll Reveal Observer, Active Nav Highlighter, and Role Rotator.
 * Engineered for zero-lag responsiveness.
 */

window.PortfolioAnimations = (function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;

  function observeReveals() {
    const elements = document.querySelectorAll('.reveal:not(.is-visible)');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '120px 0px 80px 0px' }
      );
    }

    elements.forEach((el) => revealObserver.observe(el));
  }

  function revealSectionImmediately(sectionId) {
    const sec = document.getElementById(sectionId);
    if (!sec) return;
    sec.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      el.classList.add('is-visible');
    });
  }

  function initActiveNavTracking() {
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    if (!sections.length) return;

    function updateActiveSection() {
      const scrollPos = (window.scrollY || window.pageYOffset) + 140;
      const atBottom =
        window.innerHeight + (window.scrollY || window.pageYOffset) >=
        document.documentElement.scrollHeight - 24;

      let activeId = sections[0].id;
      if (atBottom) {
        activeId = sections[sections.length - 1].id;
      } else {
        for (const sec of sections) {
          if (sec.offsetTop <= scrollPos) {
            activeId = sec.id;
          }
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('data-section') === activeId);
      });
    }

    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            updateActiveSection();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );

    updateActiveSection();
  }

  function initRoleRotator(roles) {
    const roleEl = document.getElementById('role-text');
    if (!roleEl || !Array.isArray(roles) || roles.length === 0) return;
    if (prefersReducedMotion) {
      roleEl.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!isDeleting) {
        charIndex += 1;
        roleEl.textContent = current.slice(0, charIndex);
        if (charIndex >= current.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 55);
      } else {
        charIndex -= 1;
        roleEl.textContent = current.slice(0, charIndex);
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 280);
          return;
        }
        window.setTimeout(tick, 32);
      }
    }

    window.setTimeout(() => {
      isDeleting = true;
      tick();
    }, 2000);
  }

  return {
    observeReveals,
    revealSectionImmediately,
    initActiveNavTracking,
    initRoleRotator,
  };
})();
