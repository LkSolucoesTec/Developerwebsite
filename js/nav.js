/* ==========================================================================
   Navigation, Accessible Mobile Drawer, Header Scroll State & Progress Bar
   ========================================================================== */

const MOBILE_BREAKPOINT = 768;
const SCROLL_THRESHOLD = 48;
const HIDE_DELTA = 10;

export function initNav({ onAnchorJump } = {}) {
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerLinks = mobileDrawer ? Array.from(mobileDrawer.querySelectorAll('a[href]')) : [];
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const scrollProgress = document.getElementById('scroll-progress');
  const floatingTopBtn = document.getElementById('floating-top-btn');
  const backToTopBtn = document.getElementById('back-to-top');

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Accessible Mobile Drawer with Focus Trap & Escape Handling
  const getDrawerFocusable = () =>
    mobileDrawer
      ? Array.from(mobileDrawer.querySelectorAll('a[href], button:not([disabled])'))
      : [];

  const setDrawerOpen = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';

    if (open && drawerLinks.length > 0) {
      drawerLinks[0].focus();
    } else if (!open) {
      menuToggle.focus({ preventScroll: true });
    }
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (!mobileDrawer.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        setDrawerOpen(false);
        return;
      }

      if (event.key === 'Tab') {
        const focusable = [menuToggle, ...getDrawerFocusable()];
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener(
      'resize',
      () => {
        if (window.innerWidth > MOBILE_BREAKPOINT && mobileDrawer.classList.contains('is-open')) {
          setDrawerOpen(false);
        }
      },
      { passive: true }
    );
  }

  // 2. Header Scroll State, Progress Bar & Back-to-Top Visibility
  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateScrollUI = () => {
    const currentY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(Math.max(currentY / maxScroll, 0), 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    }

    if (header) {
      header.classList.toggle('is-scrolled', currentY > SCROLL_THRESHOLD);
      const drawerOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');
      if (!drawerOpen && currentY > 280 && Math.abs(currentY - lastScrollY) > HIDE_DELTA) {
        header.classList.toggle('is-header-hidden', currentY > lastScrollY);
      } else if (currentY <= 280) {
        header.classList.remove('is-header-hidden');
      }
    }

    if (floatingTopBtn) {
      floatingTopBtn.classList.toggle('is-visible', currentY > 520);
    }

    lastScrollY = currentY;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );

  updateScrollUI();

  // 3. Smooth Internal Anchor Links + Immediate Reveal Hook
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();

      if (typeof onAnchorJump === 'function') {
        onAnchorJump(targetEl);
      }

      if (targetId === '#top') {
        scrollToTop();
      } else {
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }

      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', targetId);
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToTop();
    });
  }

  // 4. Active Section Tracking in Primary Nav
  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}
