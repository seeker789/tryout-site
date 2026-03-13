// ========================================
// Anime.js Animations - Suleyman Can Yilmaz Portfolio
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Helper: stagger helper ----
  function staggerChildren(selector, parent) {
    return parent ? parent.querySelectorAll(selector) : document.querySelectorAll(selector);
  }

  // ==========================================
  // 1. NAV ENTRANCE
  // ==========================================
  if (!prefersReducedMotion) {
    anime({
      targets: 'nav',
      translateY: [-40, 0],
      opacity: [0, 1],
      duration: 700,
      easing: 'easeOutCubic',
      delay: 200,
    });

    anime({
      targets: 'nav .font-heading, nav a:not([href="#contact"])',
      translateY: [-10, 0],
      opacity: [0, 1],
      duration: 500,
      easing: 'easeOutCubic',
      delay: anime.stagger(80, { start: 400 }),
    });
  }

  // ==========================================
  // 2. HERO SECTION
  // ==========================================
  function animateHero() {
    if (prefersReducedMotion) return;

    const hero = document.getElementById('hero');
    if (!hero) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Avatar bounce in
    tl.add({
      targets: hero.querySelector('.w-20.h-20'),
      scale: [0, 1],
      opacity: [0, 1],
      rotate: [-15, 0],
      duration: 800,
    }, 100);

    // Title stagger
    tl.add({
      targets: hero.querySelectorAll('h1'),
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 700,
    }, 300);

    // Subtitle
    tl.add({
      targets: hero.querySelector('.text-violet-600.font-semibold'),
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 600,
    }, 450);

    // Description
    tl.add({
      targets: hero.querySelector('.text-violet-800\\/80'),
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 600,
    }, 550);

    // Buttons
    tl.add({
      targets: hero.querySelectorAll('.flex.items-center.justify-center a'),
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 500,
      delay: anime.stagger(100),
    }, 650);

    // Floating blob pulse
    anime({
      targets: hero.querySelector('.hero-blob'),
      scale: [0.9, 1.05, 0.9],
      opacity: [0.5, 1, 0.5],
      duration: 4000,
      easing: 'easeInOutSine',
      loop: true,
    });
  }

  // ==========================================
  // 3. SERVICES SECTION
  // ==========================================
  function animateServices() {
    if (prefersReducedMotion) return;

    const section = document.getElementById('services');
    if (!section) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Section header
    tl.add({
      targets: section.querySelector('.flex.items-center.gap-3'),
      translateX: [-30, 0],
      opacity: [0, 1],
      duration: 600,
    });

    // Service cards stagger bounce
    tl.add({
      targets: section.querySelectorAll('.service-card'),
      translateY: [60, 0],
      opacity: [0, 1],
      scale: [0.92, 1],
      duration: 700,
      delay: anime.stagger(150),
      easing: 'easeOutBack',
    }, 200);

    // Icons pop in inside cards
    anime({
      targets: section.querySelectorAll('.service-card .w-12.h-12'),
      scale: [0, 1],
      rotate: [-20, 0],
      duration: 600,
      delay: anime.stagger(150, { start: 500 }),
      easing: 'easeOutBack',
    });
  }

  // ==========================================
  // 4. SKILLS SECTION
  // ==========================================
  function animateSkills() {
    if (prefersReducedMotion) return;

    const section = document.getElementById('skills');
    if (!section) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Header
    tl.add({
      targets: section.querySelector('.flex.items-center.gap-3'),
      translateX: [-30, 0],
      opacity: [0, 1],
      duration: 600,
    });

    // Category labels slide in
    tl.add({
      targets: section.querySelectorAll('h3.text-sm'),
      translateX: [-20, 0],
      opacity: [0, 1],
      duration: 500,
      delay: anime.stagger(100),
    }, 150);

    // Skill badges slide in from left with stagger
    tl.add({
      targets: section.querySelectorAll('.skill-badge'),
      translateX: [-40, 0],
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 500,
      delay: anime.stagger(60),
      easing: 'easeOutBack',
    }, 300);
  }

  // ==========================================
  // 5. EXPERIENCE / TIMELINE SECTION
  // ==========================================
  function animateExperience() {
    if (prefersReducedMotion) return;

    const section = document.getElementById('experience');
    if (!section) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Header
    tl.add({
      targets: section.querySelector('.flex.items-center.gap-3'),
      translateX: [-30, 0],
      opacity: [0, 1],
      duration: 600,
    });

    // Timeline line draw
    tl.add({
      targets: section.querySelector('.absolute.left-\\[18px\\]'),
      scaleY: [0, 1],
      transformOrigin: ['top center', 'top center'],
      duration: 800,
      easing: 'easeInOutCubic',
    }, 200);

    // Timeline dots scale bounce
    tl.add({
      targets: section.querySelectorAll('.timeline-dot'),
      scale: [0, 1],
      duration: 500,
      delay: anime.stagger(250),
      easing: 'easeOutBack',
    }, 500);

    // Timeline content fade up
    tl.add({
      targets: section.querySelectorAll('.ml-8'),
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 600,
      delay: anime.stagger(200),
    }, 700);
  }

  // ==========================================
  // 6. PERSONAL SECTION
  // ==========================================
  function animatePersonal() {
    if (prefersReducedMotion) return;

    const section = document.getElementById('personal');
    if (!section) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Header
    tl.add({
      targets: section.querySelector('.flex.items-center.gap-3'),
      translateX: [-30, 0],
      opacity: [0, 1],
      duration: 600,
    });

    // Description text
    tl.add({
      targets: section.querySelector('.text-violet-800\\/80'),
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 600,
    }, 200);

    // Hobby badges pop in with stagger
    tl.add({
      targets: section.querySelectorAll('.hobby-badge'),
      scale: [0, 1],
      opacity: [0, 1],
      rotate: [10, 0],
      duration: 500,
      delay: anime.stagger(100),
      easing: 'easeOutBack',
    }, 400);
  }

  // ==========================================
  // 7. CTA / CONTACT SECTION
  // ==========================================
  function animateCTA() {
    if (prefersReducedMotion) return;

    const section = document.getElementById('contact');
    if (!section) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });

    // Icon bounce
    tl.add({
      targets: section.querySelector('.w-14.h-14'),
      scale: [0, 1],
      rotate: [-180, 0],
      duration: 800,
      easing: 'easeOutBack',
    });

    // Heading
    tl.add({
      targets: section.querySelector('h2'),
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 600,
    }, 200);

    // Description
    tl.add({
      targets: section.querySelector('.text-violet-800\\/70'),
      translateY: [20, 0],
      opacity: [0, 1],
      duration: 500,
    }, 350);

    // CTA button slide up + bounce
    tl.add({
      targets: section.querySelector('a.bg-blue-600'),
      translateY: [30, 0],
      opacity: [0, 1],
      scale: [0.8, 1],
      duration: 600,
      easing: 'easeOutBack',
    }, 500);

    // Button subtle pulse loop
    anime({
      targets: section.querySelector('a.bg-blue-600'),
      boxShadow: [
        '0 10px 15px -3px rgba(37, 99, 235, 0.2)',
        '0 10px 25px -3px rgba(37, 99, 235, 0.4)',
        '0 10px 15px -3px rgba(37, 99, 235, 0.2)',
      ],
      duration: 2500,
      easing: 'easeInOutSine',
      loop: true,
      delay: 1200,
    });
  }

  // ==========================================
  // 8. FOOTER
  // ==========================================
  function animateFooter() {
    if (prefersReducedMotion) return;

    anime({
      targets: 'footer p',
      translateY: [15, 0],
      opacity: [0, 1],
      duration: 600,
      easing: 'easeOutCubic',
    });
  }

  // ==========================================
  // INTERSECTION OBSERVER FOR SCROLL TRIGGERS
  // ==========================================
  const animationMap = {
    hero: animateHero,
    services: animateServices,
    skills: animateSkills,
    experience: animateExperience,
    personal: animatePersonal,
    contact: animateCTA,
  };

  const animated = new Set();

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated.has(entry.target.id)) {
          animated.add(entry.target.id);
          const animateFn = animationMap[entry.target.id];
          if (animateFn) animateFn();
          scrollObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: '0px 0px -60px 0px',
    }
  );

  // Observe all sections
  Object.keys(animationMap).forEach((id) => {
    const el = document.getElementById(id);
    if (el) scrollObserver.observe(el);
  });

  // Footer observer
  const footerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateFooter();
          footerObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  const footer = document.querySelector('footer');
  if (footer) footerObserver.observe(footer);

  // ==========================================
  // HOVER MICRO-ANIMATIONS
  // ==========================================
  if (!prefersReducedMotion) {
    // Service cards hover
    document.querySelectorAll('.service-card').forEach((card) => {
      card.addEventListener('mouseenter', () => {
        anime({
          targets: card.querySelector('.w-12.h-12'),
          scale: [1, 1.15],
          rotate: [0, 5],
          duration: 300,
          easing: 'easeOutBack',
        });
      });
      card.addEventListener('mouseleave', () => {
        anime({
          targets: card.querySelector('.w-12.h-12'),
          scale: 1,
          rotate: 0,
          duration: 250,
          easing: 'easeOutCubic',
        });
      });
    });

    // Skill badges hover
    document.querySelectorAll('.skill-badge').forEach((badge) => {
      badge.addEventListener('mouseenter', () => {
        anime({
          targets: badge.querySelector('svg'),
          scale: [1, 1.25],
          rotate: [0, -10, 10, 0],
          duration: 400,
          easing: 'easeOutBack',
        });
      });
      badge.addEventListener('mouseleave', () => {
        anime({
          targets: badge.querySelector('svg'),
          scale: 1,
          rotate: 0,
          duration: 200,
          easing: 'easeOutCubic',
        });
      });
    });

    // Hobby badges hover
    document.querySelectorAll('.hobby-badge').forEach((badge) => {
      badge.addEventListener('mouseenter', () => {
        anime({
          targets: badge,
          scale: [1, 1.08],
          duration: 250,
          easing: 'easeOutBack',
        });
      });
      badge.addEventListener('mouseleave', () => {
        anime({
          targets: badge,
          scale: 1,
          duration: 200,
          easing: 'easeOutCubic',
        });
      });
    });

    // CTA button hover
    const ctaBtn = document.querySelector('#contact a.bg-blue-600');
    if (ctaBtn) {
      ctaBtn.addEventListener('mouseenter', () => {
        anime({
          targets: ctaBtn,
          scale: [1, 1.05],
          duration: 200,
          easing: 'easeOutBack',
        });
      });
      ctaBtn.addEventListener('mouseleave', () => {
        anime({
          targets: ctaBtn,
          scale: 1,
          duration: 200,
          easing: 'easeOutCubic',
        });
      });
    }
  }

  // ==========================================
  // EXISTING UTILITIES
  // ==========================================

  // Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      mobileMenu.classList.toggle('hidden');

      if (isHidden && !prefersReducedMotion) {
        anime({
          targets: mobileMenu.querySelectorAll('a'),
          translateX: [-20, 0],
          opacity: [0, 1],
          duration: 300,
          delay: anime.stagger(60),
          easing: 'easeOutCubic',
        });
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = 80;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        if (!prefersReducedMotion) {
          anime({
            targets: document.scrollingElement || document.documentElement,
            scrollTop: targetPosition,
            duration: 800,
            easing: 'easeInOutCubic',
          });
        } else {
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }
    });
  });

  // Navbar shadow on scroll
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.classList.add('shadow-md');
      } else {
        nav.classList.remove('shadow-md');
      }
    }, { passive: true });
  }
});
