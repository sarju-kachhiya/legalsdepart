/* ============================================================
   Legal's Depart — Unified JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  // ── Dynamic Footer Year ──
  const yearSpans = document.querySelectorAll('.footer-year');
  yearSpans.forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // ── Scroll Fade-Up Animations ──
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length > 0) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    fadeEls.forEach(function (el) { observer.observe(el); });
  }

  // ── Navbar active link highlight ──
  let currentPage = window.location.pathname.split('/').pop() || './';
  if (currentPage === 'index.html' || currentPage === 'index') {
    currentPage = './';
  }
  document.querySelectorAll('.ld-navbar .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === './' && href === './')) {
      link.classList.add('active');
    }
  });

  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
