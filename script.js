/**
 * Al-Masdar Food Company — script.js
 * Vanilla JS: Navbar, Mobile Menu, Scroll Reveal,
 *             Particles, Contact Form, Back-to-Top
 */

'use strict';

/* ─────────────────────────────────────────
   1. NAVBAR — scroll shadow + active state
───────────────────────────────────────── */
const navbar = document.getElementById('navbar');

if (navbar) {
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    // Back-to-top visibility
    const btt = document.getElementById('back-to-top');
    if (btt) btt.classList.toggle('visible', window.scrollY > 400);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // initialise on page load
}

/* ─────────────────────────────────────────
   2. HAMBURGER / MOBILE MENU
───────────────────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on any mobile link click
  mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ─────────────────────────────────────────
   3. SCROLL REVEAL (Intersection Observer)
───────────────────────────────────────── */
const revealElements = document.querySelectorAll('.reveal');

if (revealElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(el => observer.observe(el));
}

/* ─────────────────────────────────────────
   4. HERO PARTICLES (index.html only)
───────────────────────────────────────── */
const particlesWrap = document.getElementById('particles-container');

if (particlesWrap) {
  const COUNT = 18;
  const COLORS = ['#1a56db', '#3b82f6', '#d4a017', '#60a5fa', '#f0c040'];

  for (let i = 0; i < COUNT; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size   = Math.random() * 6 + 3;   // 3–9 px
    const left   = Math.random() * 100;      // 0–100 %
    const delay  = Math.random() * 12;       // 0–12 s
    const dur    = Math.random() * 10 + 10; // 10–20 s
    const color  = COLORS[Math.floor(Math.random() * COLORS.length)];

    Object.assign(p.style, {
      width:           `${size}px`,
      height:          `${size}px`,
      left:            `${left}%`,
      background:      color,
      animationDelay:  `${delay}s`,
      animationDuration:`${dur}s`,
    });

    particlesWrap.appendChild(p);
  }
}

/* ─────────────────────────────────────────
   5. CONTACT FORM VALIDATION
───────────────────────────────────────── */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const nameInput    = document.getElementById('input-name');
  const phoneInput   = document.getElementById('input-phone');
  const messageInput = document.getElementById('input-message');
  const submitBtn    = document.getElementById('submit-btn');
  const successMsg   = document.getElementById('form-success');

  const nameError    = document.getElementById('name-error');
  const phoneError   = document.getElementById('phone-error');
  const messageError = document.getElementById('message-error');

  /** Show / hide error helper */
  function setError(el, msg) {
    if (!el) return;
    el.textContent = msg;
    el.style.display = msg ? 'block' : 'none';
  }

  /** Validate single field */
  function validateField(field) {
    const val = field.value.trim();
    if (field === nameInput) {
      if (!val) { setError(nameError, 'الرجاء إدخال الاسم الكامل.'); return false; }
      if (val.length < 3) { setError(nameError, 'الاسم قصير جداً.'); return false; }
      setError(nameError, ''); return true;
    }
    if (field === phoneInput) {
      const digits = val.replace(/\s/g, '');
      if (!digits) { setError(phoneError, 'الرجاء إدخال رقم الهاتف.'); return false; }
      if (!/^(09\d{8}|\+218\d{9}|00218\d{9})$/.test(digits)) {
        setError(phoneError, 'أدخل رقماً ليبياً صحيحاً (09XXXXXXXX).'); return false;
      }
      setError(phoneError, ''); return true;
    }
    if (field === messageInput) {
      if (!val) { setError(messageError, 'الرجاء كتابة رسالتك.'); return false; }
      if (val.length < 10) { setError(messageError, 'الرسالة قصيرة جداً.'); return false; }
      setError(messageError, ''); return true;
    }
    return true;
  }

  // Live validation
  [nameInput, phoneInput, messageInput].forEach(field => {
    if (!field) return;
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.classList.contains('touched')) validateField(field);
    });
    field.addEventListener('blur', () => field.classList.add('touched'));
  });

  // Submit
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const v1 = validateField(nameInput);
    const v2 = validateField(phoneInput);
    const v3 = validateField(messageInput);

    if (!v1 || !v2 || !v3) return;

    // Simulate send (static site has no backend)
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ جارٍ الإرسال...';

    setTimeout(() => {
      contactForm.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M15.854.146a.5.5 0 0 1 .11.54l-5.819 14.547a.75.75 0 0 1-1.329.124l-3.178-4.995L.643 7.184a.75.75 0 0 1 .124-1.33L15.314.037a.5.5 0 0 1 .54.11ZM6.636 10.07l2.761 4.338L14.13 2.576 6.636 10.07Zm6.787-8.201L1.591 6.602l4.339 2.76 7.494-7.493Z"/>
        </svg>
        إرسال الرسالة`;
      if (successMsg) {
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 6000);
      }
    }, 1200);
  });
}

/* ─────────────────────────────────────────
   6. BACK TO TOP BUTTON
───────────────────────────────────────── */
const bttBtn = document.getElementById('back-to-top');
if (bttBtn) {
  bttBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─────────────────────────────────────────
   7. SMOOTH SCROLL for anchor links
───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ─────────────────────────────────────────
   8. LAZY IMAGE LOADING fallback
     (browsers that don't support native lazy)
───────────────────────────────────────── */
if (!('loading' in HTMLImageElement.prototype)) {
  const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
  const imgObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) img.src = img.dataset.src;
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImgs.forEach(img => imgObserver.observe(img));
}

/* ─────────────────────────────────────────
   9. PRODUCT CARD — keyboard accessibility
───────────────────────────────────────── */
document.querySelectorAll('.product-card').forEach(card => {
  // Allow Enter / Space to follow the inner link
  card.setAttribute('tabindex', '0');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const link = card.querySelector('a');
      if (link) link.click();
    }
  });
});
