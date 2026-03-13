/* ============================================================
   MedCare Clinic – script.js
   Scroll animations | Counters | Navbar | Form validation
   ============================================================ */

/* ---- DOM ready ---- */
document.addEventListener('DOMContentLoaded', () => {

  /* ===========================================================
     1. NAVBAR – sticky shadow + active link + hamburger
  =========================================================== */
  const navbar      = document.getElementById('navbar');
  const hamburger   = document.getElementById('hamburger');
  const mobileMenu  = document.getElementById('mobile-menu');
  const navLinks    = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  /* Shadow on scroll */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveLink();
    toggleScrollTopBtn();
    revealOnScroll();
    runCountersIfVisible();
  });

  /* Hamburger toggle */
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  /* Close mobile menu when a link is clicked */
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* Active nav link based on scroll position */
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });

    navLinks.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${current}`
      );
    });
  }

  /* Smooth scroll for ALL anchor links */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = navbar.offsetHeight + 12;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ===========================================================
     2. SCROLL-TO-TOP BUTTON
  =========================================================== */
  const scrollTopBtn = document.getElementById('scroll-top');

  function toggleScrollTopBtn() {
    scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
  }

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===========================================================
     3. SCROLL REVEAL ANIMATION
  =========================================================== */
  const revealEls = document.querySelectorAll('.reveal');

  function revealOnScroll() {
    const trigger = window.innerHeight * 0.88;

    revealEls.forEach(el => {
      const top = el.getBoundingClientRect().top;
      if (top < trigger) {
        el.classList.add('visible');
      }
    });
  }

  /* Run once on load */
  revealOnScroll();

  /* ===========================================================
     4. ANIMATED COUNTERS
  =========================================================== */
  const counters      = document.querySelectorAll('.counter');
  let countersStarted = false;

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 2200; // ms
    const step     = target / (duration / 16); // ~60fps
    let current    = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  }

  function runCountersIfVisible() {
    if (countersStarted) return;

    const statsBar = document.querySelector('.stats-bar');
    if (!statsBar) return;

    const top = statsBar.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.95) {
      countersStarted = true;
      counters.forEach(animateCounter);
    }
  }

  /* Run once on load in case stats bar is already visible */
  runCountersIfVisible();

  /* ===========================================================
     5. APPOINTMENT FORM VALIDATION
  =========================================================== */
  const form = document.getElementById('appointment-form');

  if (form) {
    /* Helpers */
    function showError(inputId, errId, message) {
      const input = document.getElementById(inputId);
      const err   = document.getElementById(errId);
      if (input) input.classList.add('invalid');
      if (err)   err.textContent = message;
      return false;
    }

    function clearError(inputId, errId) {
      const input = document.getElementById(inputId);
      const err   = document.getElementById(errId);
      if (input) input.classList.remove('invalid');
      if (err)   err.textContent = '';
    }

    /* Live validation – clear errors as user types / changes */
    ['appt-name', 'appt-phone', 'appt-email', 'appt-service', 'appt-date'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input',  () => clearError(id, `err-${id.replace('appt-', '')}`));
        el.addEventListener('change', () => clearError(id, `err-${id.replace('appt-', '')}`));
      }
    });

    form.addEventListener('submit', e => {
      e.preventDefault();

      let valid = true;

      /* --- Name --- */
      const name = document.getElementById('appt-name').value.trim();
      if (!name) {
        valid = showError('appt-name', 'err-name', 'Please enter your full name.');
      } else if (name.length < 2) {
        valid = showError('appt-name', 'err-name', 'Name must be at least 2 characters.');
      } else {
        clearError('appt-name', 'err-name');
      }

      /* --- Phone --- */
      const phone = document.getElementById('appt-phone').value.trim();
      const phoneRegex = /^[+]?[\d\s\-().]{7,20}$/;
      if (!phone) {
        valid = showError('appt-phone', 'err-phone', 'Please enter your phone number.') && valid;
      } else if (!phoneRegex.test(phone)) {
        valid = showError('appt-phone', 'err-phone', 'Enter a valid phone number.') && valid;
      } else {
        clearError('appt-phone', 'err-phone');
      }

      /* --- Email --- */
      const email = document.getElementById('appt-email').value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email) {
        valid = showError('appt-email', 'err-email', 'Please enter your email address.') && valid;
      } else if (!emailRegex.test(email)) {
        valid = showError('appt-email', 'err-email', 'Enter a valid email address.') && valid;
      } else {
        clearError('appt-email', 'err-email');
      }

      /* --- Service --- */
      const service = document.getElementById('appt-service').value;
      if (!service) {
        valid = showError('appt-service', 'err-service', 'Please select a service.') && valid;
      } else {
        clearError('appt-service', 'err-service');
      }

      /* --- Date --- */
      const date = document.getElementById('appt-date').value;
      if (!date) {
        valid = showError('appt-date', 'err-date', 'Please choose a preferred date.') && valid;
      } else {
        const chosen = new Date(date);
        const today  = new Date();
        today.setHours(0, 0, 0, 0);
        if (chosen < today) {
          valid = showError('appt-date', 'err-date', 'Date cannot be in the past.') && valid;
        } else {
          clearError('appt-date', 'err-date');
        }
      }

      if (valid) {
        /* Show success message */
        const successMsg = document.getElementById('form-success');
        successMsg.classList.add('show');
        form.reset();

        /* Scroll success message into view */
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        /* Hide after 6 seconds */
        setTimeout(() => successMsg.classList.remove('show'), 6000);
      }
    });
  }

  /* ===========================================================
     6. FOOTER YEAR
  =========================================================== */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ===========================================================
     7. SET MIN DATE on appointment date input (today)
  =========================================================== */
  const dateInput = document.getElementById('appt-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

});
