/* =========================
   script.js
   Main interactions:
   - mobile nav toggle
   - smooth scrolling with offset
   - reveal on scroll and skill animations
   ========================= */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  const navLinks = document.querySelectorAll('.nav-link');
  const header = document.querySelector('.site-header');

  /* ---------- Mobile nav toggle ---------- */
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true' || false;
    navToggle.setAttribute('aria-expanded', !expanded);
    body.classList.toggle('nav-open');
    navList.classList.toggle('show');
  });

  // Close mobile nav when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').replace('#','');
      scrollToSection(targetId);
      // close mobile nav if open
      if (body.classList.contains('nav-open')) {
        body.classList.remove('nav-open');
        navList.classList.remove('show');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  /* ---------- Smooth scrolling with offset for sticky header ---------- */
  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const headerHeight = header.offsetHeight || 70;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 8;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }

  /* ---------- Reveal on scroll and animate skill progress ---------- */
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.12 };
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');

        // If the element contains progress bars, animate them
        const progressContainers = entry.target.querySelectorAll('.progress');
        progressContainers.forEach(progress => {
          const percent = progress.getAttribute('data-percent') || "0";
          const bar = progress.querySelector('.progress-bar');
          if (bar) {
            // set width after a small delay for better animation chaining
            setTimeout(() => bar.style.width = percent + '%', 80);
          }
        });

        // Also handle directly if the observed target is a progress itself
        if (entry.target.classList.contains('progress')) {
          const percent = entry.target.getAttribute('data-percent') || "0";
          const bar = entry.target.querySelector('.progress-bar');
          if (bar) setTimeout(() => bar.style.width = percent + '%', 80);
        }

        obs.unobserve(entry.target); // animate once
      }
    });
  }, observerOptions);

  // Observe all elements with class 'reveal'
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* Optional: close the mobile menu if user clicks outside */
  document.addEventListener('click', (e) => {
    if (!body.classList.contains('nav-open')) return;
    const target = e.target;
    if (!target.closest('.site-header')) {
      body.classList.remove('nav-open');
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* Enhance keyboard accessibility: close on Escape */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      body.classList.remove('nav-open');
      navList.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});