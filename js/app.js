/* ============================================
   CirFarm — Main Application JavaScript
   Scroll Animations, Navigation, Counters
   ============================================ */

(function () {
  'use strict';

  // ── DOM Ready ──
  document.addEventListener('DOMContentLoaded', init);

  function init() {
    initNavbar();
    initMobileMenu();
    initScrollReveal();
    initProductSlideIn();
    initCounters();
    initHeroParticles();
    initStatBars();
    initCurrentYear();
  }

  // ── 1. Navbar Scroll Effect ──
  function initNavbar() {
    var navbar = document.getElementById('navbar');
    if (!navbar) return;

    var bars = navbar.querySelectorAll('#hamburger span');

    function onScroll() {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
        bars.forEach(function (bar) {
          bar.classList.remove('bg-white');
          bar.classList.add('bg-gray-800');
        });
      } else {
        navbar.classList.remove('scrolled');
        bars.forEach(function (bar) {
          bar.classList.remove('bg-gray-800');
          bar.classList.add('bg-white');
        });
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Run on load
  }

  // ── 2. Mobile Menu ──
  function initMobileMenu() {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var overlay = document.getElementById('mobile-overlay');
    var bar1 = document.getElementById('bar1');
    var bar2 = document.getElementById('bar2');
    var bar3 = document.getElementById('bar3');
    var isOpen = false;

    if (!btn || !menu || !overlay) return;

    function toggleMenu() {
      isOpen = !isOpen;

      if (isOpen) {
        menu.classList.add('open');
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Animate hamburger to X
        bar1.style.transform = 'rotate(45deg) translate(4px, 4px)';
        bar2.style.opacity = '0';
        bar3.style.transform = 'rotate(-45deg) translate(4px, -4px)';
        bar3.style.width = '1.5rem';
      } else {
        menu.classList.remove('open');
        overlay.classList.remove('open');
        document.body.style.overflow = '';

        // Reset hamburger
        bar1.style.transform = '';
        bar2.style.opacity = '1';
        bar3.style.transform = '';
        bar3.style.width = '1rem';
      }
    }

    btn.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);

    // Close menu on nav link click
    var links = menu.querySelectorAll('.mobile-nav-link');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        if (isOpen) toggleMenu();
      });
    });
  }

  // ── 3. Scroll Reveal (Intersection Observer) ──
  function initScrollReveal() {
    var elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

    if (!elements.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  // ── 4. Product Cards Slide-In ──
  function initProductSlideIn() {
    var cards = document.querySelectorAll('.product-card');

    if (!cards.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            // Add stagger delay based on index
            var index = Array.from(cards).indexOf(entry.target);
            var delay = index * 100;

            setTimeout(function () {
              entry.target.classList.add('slide-in');
            }, delay);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    cards.forEach(function (card) {
      observer.observe(card);
    });
  }

  // ── 5. Counter Animation ──
  function initCounters() {
    var counters = document.querySelectorAll('.counter');

    if (!counters.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-target'), 10);
    var duration = 2000;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic
      var easedProgress = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(easedProgress * target);

      el.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(step);
  }

  // ── 6. Stat Bars Animation ──
  function initStatBars() {
    var bars = document.querySelectorAll('.stat-bar');

    if (!bars.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    bars.forEach(function (bar) {
      observer.observe(bar);
    });
  }

  // ── 7. Hero Particles ──
  function initHeroParticles() {
    var container = document.getElementById('particles');
    if (!container) return;

    var colors = [
      'rgba(74, 124, 35, 0.3)',
      'rgba(232, 123, 53, 0.3)',
      'rgba(244, 162, 97, 0.2)',
      'rgba(107, 155, 55, 0.25)',
    ];

    for (var i = 0; i < 15; i++) {
      createParticle(container, colors);
    }
  }

  function createParticle(container, colors) {
    var particle = document.createElement('div');
    particle.classList.add('particle');

    var size = Math.random() * 6 + 2;
    var left = Math.random() * 100;
    var animDuration = Math.random() * 15 + 10;
    var delay = Math.random() * 10;
    var color = colors[Math.floor(Math.random() * colors.length)];

    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = left + '%';
    particle.style.bottom = '-10px';
    particle.style.backgroundColor = color;
    particle.style.animationDuration = animDuration + 's';
    particle.style.animationDelay = delay + 's';

    container.appendChild(particle);
  }

  // ── 8. Current Year ──
  function initCurrentYear() {
    var el = document.getElementById('current-year');
    if (el) {
      el.textContent = new Date().getFullYear();
    }
  }
})();
