/* ================================================================
   ANTI-GRAVITY PORTFOLIO — script.js
   Author  : Karthik M K
   Purpose : Interactive features — navbar scroll, mobile menu,
             lightbox, scroll-reveal animations
================================================================ */

/* ── DOM References ───────────────────────────────────────────── */
const navbar       = document.getElementById('navbar');
const hamburger    = document.getElementById('hamburger');
const navLinks     = document.getElementById('nav-links');
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightbox-img');
const lightboxClose= document.getElementById('lightbox-close');

/* ── 1. NAVBAR — Scroll glass effect ──────────────────────────── */
function handleNavScroll() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });

/* ── 2. MOBILE MENU — Hamburger toggle ───────────────────────── */
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen.toString());
  // Prevent body scroll when menu is open
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

/* ── 3. LIGHTBOX — Certificate fullscreen viewer ─────────────── */

/**
 * Open lightbox with a given image src and alt text
 * @param {string} src  - Image URL
 * @param {string} alt  - Alt text for accessibility
 */
function openLightbox(src, alt) {
  lightboxImg.src   = src;
  lightboxImg.alt   = alt;
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/**
 * Close the lightbox
 */
function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  // Clear src after transition to avoid flash
  setTimeout(() => { lightboxImg.src = ''; }, 300);
}

// Attach click events to each certificate card
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => {
    const img = card.querySelector('.cert-img');
    if (img) {
      openLightbox(img.src, img.alt);
    }
  });
  // Keyboard accessibility — activate on Enter/Space
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const img = card.querySelector('.cert-img');
      if (img) openLightbox(img.src, img.alt);
    }
  });
});

// Close lightbox on button click
lightboxClose.addEventListener('click', closeLightbox);

// Close lightbox on backdrop click (not on image itself)
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    closeLightbox();
  }
});

/* ── 4. SCROLL REVEAL — Intersection Observer ────────────────── */

// Add .reveal class to all section children we want to animate
const revealTargets = document.querySelectorAll(
  '.skill-card, .tool-card, .cert-card, .section-header, .hero-text, .hero-visual'
);

revealTargets.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Unobserve after reveal to improve performance
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealTargets.forEach(el => revealObserver.observe(el));

/* ── 5. SMOOTH ACTIVE NAV LINK HIGHLIGHT ─────────────────────── */
const sections  = document.querySelectorAll('section[id]');
const navItems  = document.querySelectorAll('.nav-link[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navItems.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

/* ── 6. SKILL BAR ANIMATION — trigger on scroll ──────────────── */
const skillBars = document.querySelectorAll('.skill-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // The CSS animation handles the fill; re-trigger by toggling class
      entry.target.style.animationPlayState = 'running';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

skillBars.forEach(bar => {
  bar.style.animationPlayState = 'paused';
  barObserver.observe(bar);
});

/* ── 7. MOUSE PARALLAX — subtle astronaut follow ─────────────── */
const astronautWrapper = document.getElementById('astronaut-wrapper');

if (astronautWrapper) {
  document.addEventListener('mousemove', (e) => {
    // Only apply on desktop
    if (window.innerWidth < 900) return;

    const x = (e.clientX / window.innerWidth  - 0.5) * 14;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;

    // Combine parallax offset with the floating animation
    astronautWrapper.style.transform = `translate(${x}px, ${y}px)`;
  });

  // Reset on mouse leave
  document.addEventListener('mouseleave', () => {
    astronautWrapper.style.transform = '';
  });
}

/* ── 8. ACTIVE NAV LINK STYLE ────────────────────────────────── */
// Add CSS for active nav link dynamically (keeps CSS file clean)
const styleTag = document.createElement('style');
styleTag.textContent = `
  .nav-link.active {
    color: var(--clr-accent) !important;
    background: rgba(139, 92, 246, 0.1);
  }
`;
document.head.appendChild(styleTag);

/* ── 9. PAGE LOAD — Initial visibility ───────────────────────── */
// Immediately reveal hero elements since they're above the fold
document.querySelectorAll('.hero-text, .hero-visual').forEach(el => {
  setTimeout(() => el.classList.add('visible'), 100);
});

console.log('%c⚡ Anti-Gravity Portfolio Loaded — Karthik M K', 
  'color: #8b5cf6; font-weight: bold; font-size: 14px;');
