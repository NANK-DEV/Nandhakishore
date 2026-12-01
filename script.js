/* ==========================================================================
   PORTFOLIO SCRIPT — NANDHA KISHORE A
   Theme: Spotify Green (#1ED760 / #1DB954) + White (#FFFFFF) on Spotify Black (#191414)
   Features:
   1. Dominant Neon Green Expanding Circle Mask Preloader
   2. Advanced Scramble Typography Reveal with Inverted Flash & Neon Highlights
   3. Navigation Smooth Reveal
   4. Full-Screen Natural Portrait Presentation & Parallax
   5. Real Project Images & Interactive Top-Right Neon Action Buttons
   6. Preserved 5-Card GSAP ScrollTrigger Sticky Stacking Animation
   7. Lenis Smooth Scrolling & Lightbox Modal Preview
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Register GSAP plugins & stabilize iOS Safari address bar resize behavior
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
  }

  // --------------------------------------------------------------------------
  // 1. NEON GREEN CIRCLE MASK PRELOADER & REVEAL SEQUENCE
  // --------------------------------------------------------------------------
  const preloader = document.getElementById('circle-preloader');
  const maskHole = document.getElementById('mask-hole');
  const preloaderNeonCore = document.getElementById('preloader-neon-core');
  const preloaderNeonRim = document.getElementById('preloader-neon-rim');

  function finishPreloader() {
    if (preloader) {
      preloader.style.display = 'none';
    }
    document.body.classList.remove('is-loading');

    if (typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.refresh();
    }

    // Trigger Scramble Typography and Navigation Reveal
    startHeroScrambleSequence();
  }

  if (!prefersReducedMotion && preloader && maskHole && preloaderNeonCore && typeof gsap !== 'undefined') {
    const preloaderTl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: finishPreloader,
    });

    // 1. Initial neon-green center circle pulse & glow
    preloaderTl.fromTo(
      preloaderNeonCore,
      { scale: 0.6, opacity: 0 },
      { scale: 1.4, opacity: 1, duration: 0.55, ease: 'back.out(2)' }
    );

    preloaderTl.to(preloaderNeonCore, {
      scale: 1,
      duration: 0.35,
    });

    // 2. Expand neon-rim around the circle
    preloaderTl.to(
      preloaderNeonRim,
      {
        width: '60px',
        height: '60px',
        opacity: 1,
        duration: 0.4,
      },
      '+=0.1'
    );

    // 3. Fluid expanding circular reveal with dominant neon green perimeter
    preloaderTl.to(
      maskHole,
      {
        attr: { r: 125 },
        duration: 1.4,
        ease: 'expo.inOut',
      },
      'circleReveal'
    );

    preloaderTl.to(
      preloaderNeonRim,
      {
        width: '260vmax',
        height: '260vmax',
        borderWidth: '8px',
        opacity: 0,
        duration: 1.4,
        ease: 'expo.inOut',
      },
      'circleReveal'
    );

    preloaderTl.to(
      preloaderNeonCore,
      {
        scale: 0,
        opacity: 0,
        duration: 0.4,
      },
      'circleReveal'
    );
  } else {
    finishPreloader();
  }

  // Safety fallback if loading stalls
  setTimeout(() => {
    if (document.body.classList.contains('is-loading')) {
      finishPreloader();
    }
  }, 2600);

  // --------------------------------------------------------------------------
  // 2. HERO SECTION: ADVANCED SCRAMBLE-TEXT TYPOGRAPHY ANIMATION
  // --------------------------------------------------------------------------
  let hasScrambled = false;

  function startHeroScrambleSequence() {
    if (hasScrambled) return;
    hasScrambled = true;

    const words = [
      { element: document.getElementById('hero-word-1'), text: 'NANDHA', highlightIndex: 0 },
      { element: document.getElementById('hero-word-2'), text: 'KISHORE', highlightIndex: 0 },
    ];

    if (!words[0].element || !words[1].element) return;

    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*<>[]{}—=+/_';
    const allLetterSpans = [];

    // Construct individual character spans
    words.forEach((wordObj) => {
      wordObj.element.innerHTML = '';
      wordObj.spans = [];

      for (let i = 0; i < wordObj.text.length; i++) {
        const span = document.createElement('span');
        span.className = 'scramble-char char-scrambling char-white';
        span.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        wordObj.element.appendChild(span);
        wordObj.spans.push(span);

        allLetterSpans.push({
          span: span,
          targetChar: wordObj.text[i],
          isHighlight: i === wordObj.highlightIndex, // Neon-green accent on selected initials
          resolved: false,
        });
      }
    });

    if (prefersReducedMotion) {
      allLetterSpans.forEach((item) => {
        item.span.textContent = item.targetChar;
        item.span.className = `scramble-char char-resolved ${item.isHighlight ? 'char-highlight' : ''}`;
      });
      revealNavigationBar();
      return;
    }

    const startTime = performance.now();
    const scrambleDuration = 1800; // Resolution timeframe
    const resolveInterval = scrambleDuration / allLetterSpans.length;

    function updateScramble(currentTime) {
      const elapsed = currentTime - startTime;
      let allDone = true;

      allLetterSpans.forEach((item, index) => {
        if (item.resolved) return;

        const targetResolveTime = 350 + index * resolveInterval;

        if (elapsed >= targetResolveTime) {
          // Resolve character and trigger negative/inverted flash
          item.resolved = true;
          item.span.textContent = item.targetChar;
          item.span.className = 'scramble-char char-resolved-flash';

          // Settle into final crisp white with selected neon-green highlights
          setTimeout(() => {
            item.span.className = `scramble-char char-resolved ${item.isHighlight ? 'char-highlight' : ''}`;
          }, 130);
        } else {
          allDone = false;
          // Rapidly cycle random glyph in neon-green or white
          item.span.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
          const isNeon = Math.random() > 0.45;
          item.span.className = `scramble-char char-scrambling ${isNeon ? 'char-neon' : 'char-white'}`;
        }
      });

      if (!allDone) {
        requestAnimationFrame(updateScramble);
      } else {
        // Navigation bar reveals ONLY after hero text scramble completes
        setTimeout(() => {
          revealNavigationBar();
        }, 220);
      }
    }

    requestAnimationFrame(updateScramble);
  }

  // --------------------------------------------------------------------------
  // 3. NAVIGATION SMOOTH ENTRANCE REVEAL (POST-HERO RESOLUTION ONLY)
  // --------------------------------------------------------------------------
  function revealNavigationBar() {
    const floatingHeader = document.getElementById('floating-header');
    if (!floatingHeader) return;

    floatingHeader.style.visibility = 'visible';
    gsap.to(floatingHeader, {
      opacity: 1,
      y: 0,
      duration: 0.95,
      ease: 'power3.out',
      onComplete: () => {
        floatingHeader.style.pointerEvents = 'auto';
      },
    });
  }

  // --------------------------------------------------------------------------
  // 4. MAGNETIC BUTTON MICRO-INTERACTIONS (WITHOUT MOUSE FOLLOWER)
  // --------------------------------------------------------------------------
  if (!isTouchDevice && supportsHover) {
    const magneticTargets = document.querySelectorAll('.magnetic-target');
    magneticTargets.forEach((target) => {
      target.addEventListener('mousemove', (e) => {
        const rect = target.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - centerX) * 0.28;
        const deltaY = (e.clientY - centerY) * 0.28;

        gsap.to(target, {
          x: deltaX,
          y: deltaY,
          duration: 0.35,
          ease: 'power2.out',
        });
      });

      target.addEventListener('mouseleave', () => {
        gsap.to(target, {
          x: 0,
          y: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.4)',
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. LENIS SMOOTH SCROLLING & TOP PROGRESS LINE
  // --------------------------------------------------------------------------
  let lenis = null;
  const progressBar = document.getElementById('scroll-progress');

  function updateScrollProgress() {
    if (!progressBar) return;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight <= 0) return;
    const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
    progressBar.style.width = `${progress}%`;
  }

  if (!prefersReducedMotion && typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
    });

    lenis.on('scroll', () => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.update();
      }
      updateScrollProgress();
    });

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
  }

  // Smooth Anchor Navigation
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (!targetElement) return;

      e.preventDefault();
      closeMobileMenu();

      if (lenis) {
        lenis.scrollTo(targetElement, { offset: -30 });
      } else {
        targetElement.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  });

  // --------------------------------------------------------------------------
  // 6. NAVIGATION PILL & MOBILE DRAWER
  // --------------------------------------------------------------------------
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const navIndicator = document.getElementById('nav-indicator');

  function updateNavIndicator(activeLink) {
    if (!navIndicator || !activeLink || window.innerWidth <= 1024) return;
    const linkRect = activeLink.getBoundingClientRect();
    const parentRect = activeLink.parentElement.parentElement.getBoundingClientRect();

    navIndicator.style.opacity = '1';
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.left = `${linkRect.left - parentRect.left}px`;
  }

  const initialActive = document.querySelector('.nav-link.active');
  if (initialActive) {
    setTimeout(() => updateNavIndicator(initialActive), 400);
  }

  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('open');
    mobileMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  // Auto-close mobile drawer on desktop resize & refresh layout only on width/orientation change
  // (Prevents iOS Safari bottom URL bar collapse/expand from triggering ScrollTrigger resize jitter)
  let lastWindowWidth = window.innerWidth;
  window.addEventListener(
    'resize',
    () => {
      const currentWidth = window.innerWidth;
      if (currentWidth > 1024) {
        closeMobileMenu();
      }
      if (currentWidth !== lastWindowWidth) {
        lastWindowWidth = currentWidth;
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }
      }
    },
    { passive: true }
  );

  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }
    }, 250);
  });

  // Section Observer for Active Navigation
  const observedSections = document.querySelectorAll('section[id]');
  if ('IntersectionObserver' in window && observedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const isActive = link.dataset.section === sectionId;
              link.classList.toggle('active', isActive);
              if (isActive) {
                updateNavIndicator(link);
              }
            });
            document.querySelectorAll('.mobile-nav-link').forEach((mlink) => {
              mlink.classList.toggle('active', mlink.dataset.section === sectionId);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    );

    observedSections.forEach((s) => observer.observe(s));
  }

  // --------------------------------------------------------------------------
  // 7. PROFILE IMAGE: FULL-SCREEN NATURAL PORTRAIT REVEAL (NO CARDS/BOXES)
  // --------------------------------------------------------------------------
  const portraitFullImage = document.getElementById('portrait-full-image');
  const portraitSection = document.getElementById('portrait');

  if (!prefersReducedMotion && portraitFullImage && portraitSection && typeof gsap !== 'undefined') {
    gsap.fromTo(
      portraitFullImage,
      {
        opacity: 0,
        scale: 0.94,
        y: 40,
        filter: 'contrast(125%) brightness(40%) blur(8px)',
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        filter: 'contrast(106%) brightness(98%) blur(0px)',
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: portraitSection,
          start: 'top 75%',
          once: true,
        },
      }
    );

    // Subtle natural tilt parallax on mouse movement
    if (!isTouchDevice && supportsHover) {
      portraitSection.addEventListener('mousemove', (e) => {
        const xOffset = (e.clientX / window.innerWidth - 0.5) * 18;
        const yOffset = (e.clientY / window.innerHeight - 0.5) * 14;

        gsap.to(portraitFullImage, {
          x: xOffset,
          y: yOffset,
          duration: 0.8,
          ease: 'power2.out',
        });
      });

      portraitSection.addEventListener('mouseleave', () => {
        gsap.to(portraitFullImage, {
          x: 0,
          y: 0,
          duration: 1,
          ease: 'power2.out',
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. PRESERVED 5-CARD STICKY STACKING ANIMATION (GSAP SCROLLTRIGGER)
  // --------------------------------------------------------------------------
  const stackingSection = document.querySelector('.stacking-section');
  const stackCards = gsap.utils ? gsap.utils.toArray('.stack-card') : [];
  const counterNumEl = document.getElementById('stack-counter-num');
  const progressBarEl = document.getElementById('stack-progress-bar');

  if (!prefersReducedMotion && stackingSection && stackCards.length === 5 && typeof gsap !== 'undefined') {
    // Initial card setup: Card 1 centered; cards 2-5 enter from alternating sides
    stackCards.forEach((card, i) => {
      if (i === 0) {
        gsap.set(card, { xPercent: 0, y: 0, rotation: 0, scale: 1, opacity: 1 });
      } else {
        const fromRight = i % 2 === 1; // Card 2: Right, Card 3: Left, Card 4: Right, Card 5: Left
        gsap.set(card, {
          xPercent: fromRight ? 130 : -130,
          y: 50,
          rotation: fromRight ? 7 : -7,
          scale: 0.9,
          opacity: 0,
        });
      }
    });

    const stackTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: stackingSection,
        start: 'top top',
        end: () => `+=${window.innerHeight * 3.8}`,
        pin: '.stacking-pin-wrapper',
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const progress = self.progress;
          const activeIndex = Math.min(5, Math.max(1, Math.floor(progress * 4.99) + 1));
          if (counterNumEl) {
            counterNumEl.textContent = String(activeIndex).padStart(2, '0');
          }
          if (progressBarEl) {
            progressBarEl.style.width = `${20 + progress * 80}%`;
          }
        },
      },
    });

    // Stacking choreography
    stackCards.forEach((card, index) => {
      if (index === 0) return;
      const label = `step-${index}`;
      stackTimeline.addLabel(label);

      // Scale down previous cards into the stack
      for (let prev = 0; prev < index; prev++) {
        const depth = index - prev;
        stackTimeline.to(
          stackCards[prev],
          {
            scale: 1 - depth * 0.045,
            y: () => (window.innerWidth <= 768 ? -depth * 8 : -depth * 16),
            opacity: Math.max(0.35, 1 - depth * 0.18),
            duration: 1,
            ease: 'power2.out',
          },
          label
        );
      }

      // Fly-in active card
      stackTimeline.to(
        card,
        {
          xPercent: 0,
          y: 0,
          rotation: index % 2 === 1 ? -0.5 : 0.5,
          scale: 1,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
        },
        label
      );
    });
  }

  // --------------------------------------------------------------------------
  // 9. SCROLL REVEALS FOR EDITORIAL CONTENT
  // --------------------------------------------------------------------------
  if (!prefersReducedMotion && typeof gsap !== 'undefined') {
    gsap.utils.toArray('.reveal-item').forEach((item) => {
      gsap.from(item, {
        y: 40,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: item,
          start: 'top 88%',
          once: true,
        },
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. INFINITE PROJECT CAROUSEL CONTROLLER & LIGHTBOX INTERACTION
  // --------------------------------------------------------------------------
  const carouselTrack = document.getElementById('infinite-carousel-track');
  const carouselPrev = document.getElementById('carousel-prev');
  const carouselNext = document.getElementById('carousel-next');

  if (carouselTrack && typeof gsap !== 'undefined') {
    // 3 identical sets of 4 cards -> exactly 100/3 % shift per seamless cycle
    const loopDistancePercent = 100 / 3;

    const carouselTween = gsap.to(carouselTrack, {
      xPercent: -loopDistancePercent,
      duration: 32,
      ease: 'none',
      repeat: -1,
    });

    // Start with a large base cycle time so rewinding backwards immediately works smoothly
    carouselTween.totalTime(32 * 100);

    // Pause on hover only on fine-pointer devices (prevents sticky hover pause on iOS touch)
    if (supportsHover) {
      carouselTrack.addEventListener('mouseenter', () => carouselTween.pause());
      carouselTrack.addEventListener('mouseleave', () => carouselTween.play());
    }

    // Interactive Prev / Next controls
    if (carouselNext) {
      carouselNext.addEventListener('click', () => {
        carouselTween.pause();
        gsap.to(carouselTween, {
          totalTime: carouselTween.totalTime() + 2.2,
          duration: 0.55,
          ease: 'power2.out',
          onComplete: () => {
            if (!supportsHover || !carouselTrack.matches(':hover')) {
              carouselTween.play();
            }
          },
        });
      });
    }

    if (carouselPrev) {
      carouselPrev.addEventListener('click', () => {
        carouselTween.pause();
        gsap.to(carouselTween, {
          totalTime: carouselTween.totalTime() - 2.2,
          duration: 0.55,
          ease: 'power2.out',
          onComplete: () => {
            if (!supportsHover || !carouselTrack.matches(':hover')) {
              carouselTween.play();
            }
          },
        });
      });
    }

    // Touch swipe gesture navigation for mobile & tablet screens
    let touchStartX = 0;
    let touchDeltaX = 0;
    let isTouchSwiping = false;

    carouselTrack.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.touches[0].clientX;
        touchDeltaX = 0;
        isTouchSwiping = true;
        carouselTween.pause();
      },
      { passive: true }
    );

    carouselTrack.addEventListener(
      'touchmove',
      (e) => {
        if (!isTouchSwiping) return;
        touchDeltaX = e.touches[0].clientX - touchStartX;
      },
      { passive: true }
    );

    carouselTrack.addEventListener(
      'touchend',
      () => {
        if (!isTouchSwiping) return;
        isTouchSwiping = false;

        // 35px threshold for deliberate swipe
        if (Math.abs(touchDeltaX) > 35) {
          if (touchDeltaX < 0) {
            // Swiped left -> advance forward
            gsap.to(carouselTween, {
              totalTime: carouselTween.totalTime() + 2.2,
              duration: 0.55,
              ease: 'power2.out',
              onComplete: () => carouselTween.play(),
            });
          } else {
            // Swiped right -> go backward
            gsap.to(carouselTween, {
              totalTime: carouselTween.totalTime() - 2.2,
              duration: 0.55,
              ease: 'power2.out',
              onComplete: () => carouselTween.play(),
            });
          }
        } else {
          carouselTween.play();
        }
      },
      { passive: true }
    );
  }

  // Card click & Action Button click -> Open Fullscreen Lightbox Preview
  const carouselCards = document.querySelectorAll('.carousel-project-card');
  carouselCards.forEach((card) => {
    const handleOpen = () => {
      const src = card.dataset.preview;
      const title = card.dataset.title || 'PROJECT';
      const subtitle = card.dataset.subtitle || '';
      if (src) {
        openLightboxDirect(src, title, subtitle, 'image');
      }
    };

    card.addEventListener('click', handleOpen);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleOpen();
      }
    });
  });

  const projectActionBtns = document.querySelectorAll('.project-action-btn');
  projectActionBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const previewSrc = btn.dataset.preview;
      const title = btn.dataset.title;
      const subtitle = btn.dataset.subtitle;

      if (previewSrc) {
        openLightboxDirect(previewSrc, title, subtitle, 'image');
      }
    });
  });

  const lightbox = document.getElementById('lightbox');
  const lbContent = document.getElementById('lightbox-content');
  const lbSub = document.getElementById('lightbox-subtitle');
  const lbTitle = document.getElementById('lightbox-title');
  const lbClose = document.getElementById('lightbox-close');

  function openLightboxDirect(src, title, subtitle, type) {
    if (!lightbox || !lbContent) return;

    lbContent.innerHTML = '';
    if (lbSub) lbSub.textContent = subtitle;
    if (lbTitle) lbTitle.textContent = title;

    const placeholderHtml = `
      <div style="background:#191414; border:1px solid #1ED760; box-shadow:none; padding:3rem 2rem; border-radius:8px; text-align:center; max-width:540px;">
        <span style="font-family:'JetBrains Mono',monospace; font-size:0.75rem; letter-spacing:0.18em; text-transform:uppercase; color:#1ED760;">PROJECT PREVIEW</span>
        <h4 style="font-family:'Bricolage Grotesque', sans-serif; font-size:1.4rem; margin:0.6rem 0; color:#ffffff;">${title}</h4>
        <p style="font-size:0.9rem; color:#b3b3b3;">Asset: <code>${src}</code></p>
      </div>
    `;

    if (type === 'video') {
      const video = document.createElement('video');
      video.src = src;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      video.onerror = () => {
        lbContent.innerHTML = placeholderHtml;
      };
      lbContent.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = title;
      img.onerror = () => {
        lbContent.innerHTML = placeholderHtml;
      };
      lbContent.appendChild(img);
    }

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenis) lenis.stop();
  }

  function closeLightbox() {
    if (!lightbox || !lbContent) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lbContent.innerHTML = '';
    document.body.style.overflow = '';
    if (lenis) lenis.start();
  }

  if (lbClose) {
    lbClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // --------------------------------------------------------------------------
  // 12. CONTACT FORM: WHATSAPP API INTEGRATION (MESSAGES & MEDIA)
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const subject = contactForm.subject.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = 'Please fill out all fields before proceeding.';
        formStatus.style.color = '#1DB954';
        return;
      }

      // Format WhatsApp message with structured markdown bolding
      const whatsappText =
        `*New Portfolio Inquiry for Nandha Kishore*\n\n` +
        `*Name:* ${name}\n` +
        `*Email:* ${email}\n` +
        `*Topic/Inquiry:* ${subject}\n\n` +
        `*Message / Project Details:*\n${message}\n\n` +
        `_(Sent via Nandha Kishore Portfolio - WhatsApp API)_`;

      // Official WhatsApp API link
      const whatsappUrl = `https://wa.me/919342719644?text=${encodeURIComponent(whatsappText)}`;

      formStatus.textContent = 'Connecting to WhatsApp API with your message...';
      formStatus.style.color = '#1ED760';

      setTimeout(() => {
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      }, 350);
    });
  }

  // --------------------------------------------------------------------------
  // 13. BACK TO TOP BUTTON
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.4 });
      } else {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  }
});
