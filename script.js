// ==========================================================================
// Mobile nav toggle
// ==========================================================================
const header = document.querySelector('.site-header');
const navToggle = document.getElementById('nav-toggle');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('nav-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close the menu after tapping a nav link (mobile)
  document.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// Quote form — demo submit handler
// Replace this with a real endpoint (Formspree, your own API, etc.)
// See README.md for instructions.
// ==========================================================================
const quoteForm = document.getElementById('quote-form');
const formStatus = document.getElementById('form-status');

if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const details = document.getElementById('details').value.trim();

    if (!name || !phone || !details) {
      formStatus.textContent = 'Please fill in every field before sending.';
      return;
    }

    // ---- DEMO BEHAVIOR ----
    // This just shows a confirmation message. Hook this up to a real
    // form service or backend before going live — see README.md.
    formStatus.textContent = `Thanks, ${name}. We'll call ${phone} within two business days.`;
    quoteForm.reset();
  });
}

// ==========================================================================
// Footer year
// ==========================================================================
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ==========================================================================
// Subtle scroll-reveal for section headers and cards
// ==========================================================================
const revealTargets = document.querySelectorAll(
  '.spec-row, .process-list li, .work-card, .trust-item'
);

if ('IntersectionObserver' in window && revealTargets.length) {
  revealTargets.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}
