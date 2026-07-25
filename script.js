/* ==========================================================================
   NorthPeak Digital — Script
   Description: Minimal, dependency-free JavaScript for the NorthPeak website.
   Handles: sticky header, mobile nav, scroll reveal, stats counter,
            form validation, smooth scroll, and active nav highlighting.
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */

  /**
   * Shorthand for querySelector.
   * @param {string} selector
   * @param {Element} [context=document]
   * @returns {Element|null}
   */
  function qs(selector, context) {
    return (context || document).querySelector(selector);
  }

  /**
   * Shorthand for querySelectorAll (returns real Array).
   * @param {string} selector
   * @param {Element} [context=document]
   * @returns {Element[]}
   */
  function qsa(selector, context) {
    return Array.from((context || document).querySelectorAll(selector));
  }

  /**
   * Debounce helper — delays fn until after `wait` ms of inactivity.
   * @param {Function} fn
   * @param {number} wait
   * @returns {Function}
   */
  function debounce(fn, wait) {
    var timer;
    return function () {
      var args = arguments;
      var ctx = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(ctx, args);
      }, wait);
    };
  }


  /* ------------------------------------------------------------------------
     STICKY HEADER (shrink on scroll)
     ------------------------------------------------------------------------ */

  var header = qs('#site-header');
  var scrollThreshold = 60;

  function handleHeaderScroll() {
    if (!header) return;
    if (window.scrollY > scrollThreshold) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll(); // run once on load


  /* ------------------------------------------------------------------------
     MOBILE NAVIGATION
     ------------------------------------------------------------------------ */

  var navToggle = qs('#nav-toggle');
  var mobileNav = qs('#mobile-nav');
  var mobileNavLinks = qsa('.nav-link, .btn', mobileNav);
  var body = document.body;

  function openMobileNav() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close navigation menu');
    mobileNav.classList.add('is-open');
    body.classList.add('nav-is-open');

    // Focus first actionable element in mobile nav
    var firstFocusable = qs('.mobile-nav-cta, .nav-link', mobileNav);
    if (firstFocusable) firstFocusable.focus();
  }

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
    mobileNav.classList.remove('is-open');
    body.classList.remove('nav-is-open');
    navToggle.focus();
  }

  function toggleMobileNav() {
    var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    if (isOpen) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileNav);
  }

  // Close on link click
  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileNav);
  });

  // Close on CTA click inside mobile nav
  var mobileCta = qs('.btn', mobileNav);
  if (mobileCta) {
    mobileCta.addEventListener('click', closeMobileNav);
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMobileNav();
    }
  });


  /* ------------------------------------------------------------------------
     SMOOTH SCROLL — anchor links
     ------------------------------------------------------------------------ */

  qsa('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = qs(targetId);
      if (!target) return;

      e.preventDefault();

      var headerHeight = header ? header.offsetHeight : 0;
      var targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Update URL hash without jumping
      if (history.pushState) {
        history.pushState(null, null, targetId);
      }
    });
  });


  /* ------------------------------------------------------------------------
     ACTIVE NAV LINK HIGHLIGHTING (Intersection Observer)
     ------------------------------------------------------------------------ */

  var sections = qsa('section[id]');
  var desktopNavLinks = qsa('.nav-list .nav-link');

  if (sections.length && desktopNavLinks.length) {
    var observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0
    };

    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');

          desktopNavLinks.forEach(function (link) {
            link.classList.remove('is-active');
            if (link.getAttribute('href') === '#' + id) {
              link.classList.add('is-active');
            }
          });
        }
      });
    }, observerOptions);

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }


  /* ------------------------------------------------------------------------
     SCROLL REVEAL (Intersection Observer)
     ------------------------------------------------------------------------ */

  var revealElements = qsa('.reveal');

  if (revealElements.length && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    });

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback: show everything immediately
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }


  /* ------------------------------------------------------------------------
     ANIMATED STAT COUNTERS
     ------------------------------------------------------------------------ */

  var statNumbers = qsa('[data-target]');
  var statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    statNumbers.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 1800; // ms
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var elapsed = timestamp - startTime;
        var progress = Math.min(elapsed / duration, 1);

        // Ease-out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(eased * target);

        el.textContent = current + suffix;

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });
  }

  if (statNumbers.length && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.3
    });

    var statsBar = qs('.stats-bar');
    if (statsBar) {
      statsObserver.observe(statsBar);
    }
  }


  /* ------------------------------------------------------------------------
     CONTACT FORM VALIDATION
     ------------------------------------------------------------------------ */

  var contactForm = qs('#contact-form');
  var formToast = qs('#form-toast');

  /**
   * Validate a single field.
   * @param {HTMLElement} input
   * @returns {boolean}
   */
  function validateField(input) {
    var errorEl = qs('#' + input.id + '-error');
    var isValid = true;

    if (input.hasAttribute('required') && !input.value.trim()) {
      isValid = false;
    }

    if (input.type === 'email' && input.value.trim()) {
      // Basic email pattern check
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(input.value.trim())) {
        isValid = false;
      }
    }

    if (!isValid) {
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      if (errorEl) {
        errorEl.classList.add('is-visible');
        input.setAttribute('aria-describedby', errorEl.id);
      }
    } else {
      input.classList.remove('is-invalid');
      input.removeAttribute('aria-invalid');
      if (errorEl) {
        errorEl.classList.remove('is-visible');
        input.removeAttribute('aria-describedby');
      }
    }

    return isValid;
  }

  if (contactForm) {
    var formInputs = qsa('.form-input, .form-textarea', contactForm);

    // Real-time validation on blur
    formInputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        validateField(this);
      });

      // Clear error on input
      input.addEventListener('input', function () {
        if (this.classList.contains('is-invalid')) {
          validateField(this);
        }
      });
    });

    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var allValid = true;
      formInputs.forEach(function (input) {
        if (!validateField(input)) {
          allValid = false;
        }
      });

      if (!allValid) {
        // Focus the first invalid field
        var firstInvalid = qs('.is-invalid', contactForm);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Simulate submission (no backend)
      var submitBtn = qs('#contact-submit');
      if (submitBtn) {
        submitBtn.textContent = 'Sending…';
        submitBtn.disabled = true;
      }

      setTimeout(function () {
        // Reset form
        contactForm.reset();

        if (submitBtn) {
          submitBtn.textContent = 'Send Message';
          submitBtn.disabled = false;
        }

        // Show toast
        if (formToast) {
          formToast.classList.add('is-visible');

          setTimeout(function () {
            formToast.classList.remove('is-visible');
          }, 4000);
        }
      }, 1200);
    });
  }


  /* ------------------------------------------------------------------------
     COPYRIGHT YEAR
     ------------------------------------------------------------------------ */

  var yearEl = qs('#copyright-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
