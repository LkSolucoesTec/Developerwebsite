/* ==========================================================================
   Full-Site GSAP Animation Engine (greensock/gsap-skills)
   - Choreographed Hero timeline + continuous stack wave & scrub parallax
   - ScrollTrigger.batch() staggered entrances on every section
   - Scroll-linked image parallax inside Selected Work & About portrait
   - Core Stack chips wave stagger + Service icon pop + Contact sheet choreography
   - Magnetic CTA buttons via gsap.quickTo() + Water ripple + 3D card tilt
   - Dynamic #work hover backdrop shift (purple / red / green)
   - Respects prefers-reduced-motion & guarantees zero stuck opacity: 0
   ========================================================================== */

export function revealElementSubtree(root = document) {
  const scope = root || document;
  scope.querySelectorAll('[data-reveal]').forEach((el) => {
    el.classList.add('is-revealed');
  });
}

function wireWorkThemeHover() {
  const workSection = document.getElementById('work');
  if (!workSection) return;

  const cards = workSection.querySelectorAll('[data-work-theme]');
  const setTheme = (theme) => {
    if (theme) workSection.dataset.activeTheme = theme;
    else delete workSection.dataset.activeTheme;
  };

  cards.forEach((card) => {
    const theme = card.dataset.workTheme;
    card.addEventListener('pointerenter', () => setTheme(theme));
    card.addEventListener('focusin', () => setTheme(theme));
    card.addEventListener('pointerleave', () => setTheme(null));
    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget)) setTheme(null);
    });
  });

  workSection.addEventListener('pointerleave', () => setTheme(null));
}

function wireCopyEmail() {
  const copyBtn = document.getElementById('copy-email-btn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.copyEmail || 'lkssoltech@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('is-copied');
      window.setTimeout(() => {
        copyBtn.textContent = 'Copy email';
        copyBtn.classList.remove('is-copied');
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function wireLiquidInteractions(reduced, finePointer) {
  if (reduced) return;

  // Water ripple drop on every CTA click / tap
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('pointerdown', (event) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 0.75;
      const ripple = document.createElement('span');
      ripple.className = 'water-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 700);
    });
  });

  // Caustic sheen + subtle 3D perspective tilt on cards
  if (finePointer) {
    document.querySelectorAll('.work-card, .service-card').forEach((card) => {
      card.addEventListener(
        'pointermove',
        (event) => {
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / Math.max(rect.width, 1);
          const py = (event.clientY - rect.top) / Math.max(rect.height, 1);
          card.style.setProperty('--cx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--cy', `${(py * 100).toFixed(1)}%`);
          const rx = (0.5 - py) * 3.5;
          const ry = (px - 0.5) * 4;
          card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        },
        { passive: true }
      );
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }
}

export async function initMotion() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  wireWorkThemeHover();
  wireCopyEmail();
  wireLiquidInteractions(reduced, finePointer);

  if (reduced) {
    revealElementSubtree(document);
    return;
  }

  // Always run IntersectionObserver baseline so nothing ever gets stuck invisible
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.04 }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
  } else {
    revealElementSubtree(document);
  }

  window.addEventListener('hashchange', () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (target) revealElementSubtree(target);
  });

  window.setTimeout(() => revealElementSubtree(document), 1800);

  // Import GSAP + ScrollTrigger via import map
  let gsap;
  let ScrollTrigger;
  try {
    const gsapMod = await import('gsap');
    const stMod = await import('gsap/ScrollTrigger');
    gsap = gsapMod.gsap || gsapMod.default;
    ScrollTrigger = stMod.ScrollTrigger || stMod.default;
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
  } catch {
    return;
  }

  // 1. Navbar subtle entrance
  const headerInner = document.querySelector('.header-inner');
  if (headerInner) {
    gsap.fromTo(
      headerInner,
      { y: -18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
    );
  }

  // 2. Choreographed Hero Frame-to-Frame Timeline
  const hero = document.getElementById('hero');
  const fluid = document.getElementById('hero-fluid');
  const subject = document.getElementById('hero-subject');
  const watermark = document.getElementById('hero-watermark');
  const heroCopyItems = document.querySelectorAll('[data-hero-stagger]');
  const stackIcons = document.querySelectorAll('.hero-stack-marks svg');
  const heroBottom = document.querySelector('.hero-bottom');

  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  if (fluid) {
    heroTl.fromTo(
      fluid,
      { scale: 1.09, opacity: 0.5 },
      { scale: 1, opacity: 1, duration: 0.75, clearProps: 'transform' },
      0
    );
  }
  if (watermark) {
    heroTl.fromTo(
      watermark,
      { opacity: 0, xPercent: 8, scale: 0.96 },
      { opacity: 1, xPercent: 0, scale: 1, duration: 0.85, clearProps: 'transform' },
      0.1
    );
  }
  if (subject) {
    heroTl.fromTo(
      subject,
      { opacity: 0, yPercent: 6, scale: 1.05 },
      { opacity: 1, yPercent: 0, scale: 1, duration: 0.95, ease: 'power2.out', clearProps: 'transform' },
      0.28
    );
  }
  if (heroCopyItems.length > 0) {
    heroTl.fromTo(
      heroCopyItems,
      { opacity: 0, y: 26 },
      { opacity: 1, y: 0, duration: 0.72, stagger: 0.09, clearProps: 'transform,opacity' },
      0.22
    );
  }
  if (stackIcons.length > 0) {
    heroTl.fromTo(
      stackIcons,
      { opacity: 0, scale: 0.65, y: 8 },
      { opacity: 0.82, scale: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'back.out(1.8)', clearProps: 'transform' },
      0.62
    );
    // Gentle continuous wave breathing on hero stack icons
    gsap.to(stackIcons, {
      y: -4,
      duration: 1.6,
      ease: 'sine.inOut',
      stagger: { each: 0.18, repeat: -1, yoyo: true },
      delay: 1.3,
    });
  }
  if (heroBottom) {
    heroTl.fromTo(
      heroBottom,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' },
      0.72
    );
  }

  // 3. Multi-Depth ScrollTrigger Scrub Parallax on Hero
  if (hero) {
    const scrubCfg = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 };
    if (fluid) gsap.to(fluid, { yPercent: 14, scale: 1.05, ease: 'none', scrollTrigger: scrubCfg });
    if (subject) gsap.to(subject, { yPercent: 22, ease: 'none', scrollTrigger: scrubCfg });
    if (watermark) gsap.to(watermark, { yPercent: -14, xPercent: -3, ease: 'none', scrollTrigger: scrubCfg });
    const copyWrap = document.getElementById('hero-copy');
    if (copyWrap) gsap.to(copyWrap, { yPercent: -8, opacity: 0.55, ease: 'none', scrollTrigger: scrubCfg });
  }

  // 4. gsap.quickTo() Pointer Parallax on Hero
  if (hero && finePointer) {
    const fluidX = fluid ? gsap.quickTo(fluid, 'x', { duration: 0.85, ease: 'power3.out' }) : null;
    const fluidY = fluid ? gsap.quickTo(fluid, 'y', { duration: 0.85, ease: 'power3.out' }) : null;
    const subjectX = subject ? gsap.quickTo(subject, 'x', { duration: 0.65, ease: 'power3.out' }) : null;
    const markX = watermark ? gsap.quickTo(watermark, 'x', { duration: 1.1, ease: 'power3.out' }) : null;

    hero.addEventListener(
      'pointermove',
      (event) => {
        const rx = event.clientX / Math.max(window.innerWidth, 1) - 0.5;
        const ry = event.clientY / Math.max(window.innerHeight, 1) - 0.5;
        if (fluidX) fluidX(rx * -22);
        if (fluidY) fluidY(ry * -14);
        if (subjectX) subjectX(rx * 16);
        if (markX) markX(rx * -12);
      },
      { passive: true }
    );
  }

  // 5. Magnetic Buttons (desktop fine pointer only)
  if (finePointer) {
    document.querySelectorAll('.btn--dark, .btn--light').forEach((btn) => {
      const xTo = gsap.quickTo(btn, 'x', { duration: 0.3, ease: 'power3.out' });
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.3, ease: 'power3.out' });
      btn.addEventListener('pointermove', (event) => {
        const rect = btn.getBoundingClientRect();
        xTo((event.clientX - (rect.left + rect.width / 2)) * 0.16);
        yTo((event.clientY - (rect.top + rect.height / 2)) * 0.2);
      });
      btn.addEventListener('pointerleave', () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  // 6. Trust Strip Wave Entrance
  ScrollTrigger.batch('.trust-item', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.09, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
      );
    },
  });

  // 7. Section Header Reveals + Hairline Rule Draw
  document.querySelectorAll('.section-header').forEach((header) => {
    gsap.fromTo(
      header.children,
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: header, start: 'top 88%', once: true },
        onComplete: () => header.classList.add('is-revealed'),
      }
    );
  });

  document.querySelectorAll('[data-rule-draw]').forEach((rule) => {
    gsap.fromTo(
      rule,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: rule, start: 'top 90%', once: true },
      }
    );
  });

  // 8. Selected Work Cards Batch + Image Parallax Inside Cards
  ScrollTrigger.batch('.work-card', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 34, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.78,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => batch.forEach((el) => el.classList.add('is-revealed')),
        }
      );
    },
  });

  document.querySelectorAll('.work-card__media img').forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.09, yPercent: -3 },
      {
        scale: 1.02,
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: img.closest('.work-card'),
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.8,
        },
      }
    );
  });

  // 9. Services Cards & Icon Pop Choreography
  ScrollTrigger.batch('.service-card, .process-card, .faq-item', {
    start: 'top 90%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => batch.forEach((el) => el.classList.add('is-revealed')),
        }
      );
      batch.forEach((card, i) => {
        const icon = card.querySelector('.service-icon-box');
        if (icon) {
          gsap.fromTo(
            icon,
            { scale: 0.6, rotate: -10 },
            { scale: 1, rotate: 0, duration: 0.55, delay: 0.1 + i * 0.08, ease: 'back.out(1.9)', clearProps: 'transform' }
          );
        }
      });
    },
  });

  // 10. About Portrait Parallax & Core Stack Chips Wave
  const portraitFrame = document.querySelector('.portrait-frame');
  const portraitImg = document.querySelector('.portrait-frame img');
  if (portraitFrame && portraitImg) {
    gsap.fromTo(
      portraitFrame,
      { opacity: 0, y: 30, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.82,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: portraitFrame, start: 'top 88%', once: true },
        onComplete: () => portraitFrame.classList.add('is-revealed'),
      }
    );
    gsap.to(portraitImg, {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: { trigger: portraitFrame, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
    });
  }

  const stackChips = document.querySelectorAll('#about .pill');
  if (stackChips.length > 0) {
    gsap.fromTo(
      stackChips,
      { opacity: 0, y: 16, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.055,
        ease: 'back.out(1.5)',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '#about .pill-list', start: 'top 90%', once: true },
      }
    );
  }

  // 11. Contact Sheet & Footer Choreography
  const contactSheet = document.querySelector('.contact-sheet');
  if (contactSheet) {
    gsap.fromTo(
      contactSheet,
      { opacity: 0, y: 36, scale: 0.96 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: contactSheet, start: 'top 88%', once: true },
        onComplete: () => contactSheet.classList.add('is-revealed'),
      }
    );

    const contactBtns = contactSheet.querySelectorAll('.contact-actions .btn');
    if (contactBtns.length > 0) {
      gsap.fromTo(
        contactBtns,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          delay: 0.18,
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: contactSheet, start: 'top 86%', once: true },
        }
      );
    }
  }

  const footerInner = document.querySelector('.footer-inner');
  if (footerInner) {
    gsap.fromTo(
      footerInner,
      { opacity: 0, y: 14 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: footerInner, start: 'top 96%', once: true },
      }
    );
  }
}
