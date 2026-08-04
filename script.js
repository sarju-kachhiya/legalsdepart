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
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.ld-navbar .nav-link').forEach(function (link) {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Country Codes Data ──
  const countryCodes = [
    { code: '+1', country: 'US', flag: '🇺🇸' },
    { code: '+1', country: 'CA', flag: '🇨🇦' },
    { code: '+44', country: 'GB', flag: '🇬🇧' },
    { code: '+91', country: 'IN', flag: '🇮🇳' },
    { code: '+61', country: 'AU', flag: '🇦🇺' },
    { code: '+49', country: 'DE', flag: '🇩🇪' },
    { code: '+33', country: 'FR', flag: '🇫🇷' },
    { code: '+81', country: 'JP', flag: '🇯🇵' },
    { code: '+86', country: 'CN', flag: '🇨🇳' },
    { code: '+55', country: 'BR', flag: '🇧🇷' },
    { code: '+27', country: 'ZA', flag: '🇿🇦' },
    { code: '+971', country: 'AE', flag: '🇦🇪' },
    { code: '+65', country: 'SG', flag: '🇸🇬' },
    { code: '+64', country: 'NZ', flag: '🇳🇿' },
    { code: '+39', country: 'IT', flag: '🇮🇹' },
    { code: '+34', country: 'ES', flag: '🇪🇸' },
    { code: '+52', country: 'MX', flag: '🇲🇽' },
    { code: '+82', country: 'KR', flag: '🇰🇷' },
    { code: '+31', country: 'NL', flag: '🇳🇱' },
    { code: '+46', country: 'SE', flag: '🇸🇪' },
    { code: '+47', country: 'NO', flag: '🇳🇴' },
    { code: '+41', country: 'CH', flag: '🇨🇭' },
    { code: '+48', country: 'PL', flag: '🇵🇱' },
    { code: '+7', country: 'RU', flag: '🇷🇺' },
    { code: '+90', country: 'TR', flag: '🇹🇷' },
    { code: '+966', country: 'SA', flag: '🇸🇦' },
    { code: '+234', country: 'NG', flag: '🇳🇬' },
    { code: '+254', country: 'KE', flag: '🇰🇪' },
    { code: '+63', country: 'PH', flag: '🇵🇭' },
    { code: '+60', country: 'MY', flag: '🇲🇾' },
    { code: '+66', country: 'TH', flag: '🇹🇭' },
    { code: '+62', country: 'ID', flag: '🇮🇩' },
    { code: '+92', country: 'PK', flag: '🇵🇰' },
    { code: '+880', country: 'BD', flag: '🇧🇩' },
    { code: '+94', country: 'LK', flag: '🇱🇰' },
    { code: '+353', country: 'IE', flag: '🇮🇪' },
    { code: '+43', country: 'AT', flag: '🇦🇹' },
    { code: '+32', country: 'BE', flag: '🇧🇪' },
    { code: '+351', country: 'PT', flag: '🇵🇹' },
    { code: '+45', country: 'DK', flag: '🇩🇰' }
  ];

  // Populate country selectors
  document.querySelectorAll('.country-select').forEach(function (select) {
    countryCodes.forEach(function (c) {
      const opt = document.createElement('option');
      opt.value = c.code;
      opt.textContent = c.flag + ' ' + c.country + ' (' + c.code + ')';
      select.appendChild(opt);
    });
  });

  // ── Validation Helpers ──
  function isValidName(val) {
    return /^[A-Za-z\s]{2,50}$/.test(val.trim());
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  }

  function isValidPhone(val) {
    var digits = val.replace(/\s/g, '');
    return /^\d{6,15}$/.test(digits);
  }

  // Restrict name fields to letters and spaces only (live)
  document.querySelectorAll('.name-input').forEach(function (input) {
    input.addEventListener('input', function () {
      this.value = this.value.replace(/[^A-Za-z\s]/g, '');
    });
  });

  // Restrict phone fields to digits only (live)
  document.querySelectorAll('.phone-number').forEach(function (input) {
    input.addEventListener('input', function () {
      this.value = this.value.replace(/[^\d]/g, '');
    });
  });

  // ── Field Validation Display ──
  function setValid(el) {
    el.classList.remove('is-invalid');
    el.classList.add('is-valid');
  }

  function setInvalid(el, msg) {
    el.classList.remove('is-valid');
    el.classList.add('is-invalid');
    var fb = el.parentElement.querySelector('.invalid-feedback');
    if (fb) fb.textContent = msg;
  }

  function clearValidation(el) {
    el.classList.remove('is-valid', 'is-invalid');
  }

  // ── Hero Form (index.html) ──
  var heroForm = document.getElementById('heroForm');
  if (heroForm) {
    heroForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var firstName = document.getElementById('heroFirstName');
      var lastName = document.getElementById('heroLastName');
      var email = document.getElementById('heroEmail');
      var phone = document.getElementById('heroPhone');
      var category = document.getElementById('heroCategory');

      // First Name
      if (!isValidName(firstName.value)) {
        setInvalid(firstName, 'Please enter a valid first name (letters only).');
        valid = false;
      } else {
        setValid(firstName);
      }

      // Last Name
      if (!isValidName(lastName.value)) {
        setInvalid(lastName, 'Please enter a valid last name (letters only).');
        valid = false;
      } else {
        setValid(lastName);
      }

      // Email
      if (!isValidEmail(email.value)) {
        setInvalid(email, 'Please enter a valid email address.');
        valid = false;
      } else {
        setValid(email);
      }

      // Phone
      if (!isValidPhone(phone.value)) {
        setInvalid(phone, 'Please enter a valid phone number (digits only, 6 to 15 digits).');
        valid = false;
      } else {
        setValid(phone);
      }

      // Category
      if (!category.value) {
        setInvalid(category, 'Please select a consultation category.');
        valid = false;
      } else {
        setValid(category);
      }

      if (valid) {
        window.location.href = 'offers.html';
      }
    });

    // Live validation on blur
    ['heroFirstName', 'heroLastName'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('blur', function () {
          if (this.value.trim() === '') { clearValidation(this); return; }
          isValidName(this.value) ? setValid(this) : setInvalid(this, 'Letters and spaces only.');
        });
      }
    });

    var heroEmail = document.getElementById('heroEmail');
    if (heroEmail) {
      heroEmail.addEventListener('blur', function () {
        if (this.value.trim() === '') { clearValidation(this); return; }
        isValidEmail(this.value) ? setValid(this) : setInvalid(this, 'Enter a valid email address.');
      });
    }

    var heroPhone = document.getElementById('heroPhone');
    if (heroPhone) {
      heroPhone.addEventListener('blur', function () {
        if (this.value.trim() === '') { clearValidation(this); return; }
        isValidPhone(this.value) ? setValid(this) : setInvalid(this, 'Enter a valid phone number.');
      });
    }
  }

  // ── Contact Form (contact.html) ──
  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var valid = true;

      var cName = document.getElementById('contactName');
      var cEmail = document.getElementById('contactEmail');
      var cType = document.getElementById('contactType');
      var cMsg = document.getElementById('contactMessage');

      if (!isValidName(cName.value)) {
        setInvalid(cName, 'Please enter a valid name (letters only).');
        valid = false;
      } else {
        setValid(cName);
      }

      if (!isValidEmail(cEmail.value)) {
        setInvalid(cEmail, 'Please enter a valid email address.');
        valid = false;
      } else {
        setValid(cEmail);
      }

      if (!cType.value) {
        setInvalid(cType, 'Please select a query type.');
        valid = false;
      } else {
        setValid(cType);
      }

      if (cMsg.value.trim().length < 10) {
        setInvalid(cMsg, 'Please enter at least 10 characters.');
        valid = false;
      } else {
        setValid(cMsg);
      }

      if (valid) {
        contactForm.reset();
        [cName, cEmail, cType, cMsg].forEach(clearValidation);
        var successDiv = document.getElementById('contactSuccess');
        if (successDiv) {
          successDiv.classList.remove('d-none');
          setTimeout(function () { successDiv.classList.add('d-none'); }, 5000);
        }
      }
    });

    // Live validation on blur
    var contactName = document.getElementById('contactName');
    if (contactName) {
      contactName.addEventListener('blur', function () {
        if (this.value.trim() === '') { clearValidation(this); return; }
        isValidName(this.value) ? setValid(this) : setInvalid(this, 'Letters and spaces only.');
      });
    }

    var contactEmail = document.getElementById('contactEmail');
    if (contactEmail) {
      contactEmail.addEventListener('blur', function () {
        if (this.value.trim() === '') { clearValidation(this); return; }
        isValidEmail(this.value) ? setValid(this) : setInvalid(this, 'Enter a valid email address.');
      });
    }
  }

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
