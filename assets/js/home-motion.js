/* AllTools homepage — cinematic motion (GSAP ScrollTrigger + Lenis + living canvas) */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- living background */
  const canvas = document.getElementById('living-bg');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.width = Math.floor(window.innerWidth * dpr);
      h = canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const isDark = () => (document.documentElement.dataset.theme || 'dark') !== 'light';
    const blobs = [
      { x: 0.18, y: 0.22, r: 0.52, c: [99, 102, 241], sx: 0.00015, sy: 0.00012, ph: 0.0 },
      { x: 0.82, y: 0.30, r: 0.46, c: [45, 212, 191], sx: 0.00013, sy: 0.00017, ph: 1.7 },
      { x: 0.55, y: 0.86, r: 0.50, c: [168, 85, 247], sx: 0.00011, sy: 0.00014, ph: 3.2 }
    ];
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const dark = isDark();
      for (const b of blobs) {
        const cx = (b.x + Math.sin(t * b.sx + b.ph) * 0.13) * w;
        const cy = (b.y + Math.cos(t * b.sy + b.ph) * 0.11) * h;
        const rad = b.r * Math.max(w, h) * (0.72 + Math.sin(t * b.sx * 1.4 + b.ph) * 0.08);
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        const [r, gg, bl] = b.c;
        g.addColorStop(0, `rgba(${r},${gg},${bl},${dark ? 0.30 : 0.17})`);
        g.addColorStop(1, `rgba(${r},${gg},${bl},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    };
    draw();
    if (!reduce) {
      let last = 0;
      const frame = (ts) => {
        if (ts - last > 33) { t += 16; last = ts; draw(); }
        requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }
  }

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  const { gsap } = window;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---------------------------------------------------------------- Lenis smooth scroll */
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 0.95, anchors: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const q = (sel) => document.querySelector(sel);
  const qa = (sel) => Array.from(document.querySelectorAll(sel));

  /* ---------------------------------------------------------------- scene 1 · hero zoom */
  const hero = q('.cine-hero');
  if (hero) {
    gsap.set('.cine-zoom-ring', { xPercent: -50, yPercent: -50 });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero, start: 'top top', end: '+=150%',
        scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true
      }
    });
    tl.to('.cine-hero-copy', { y: -100, scale: 0.92, opacity: 0, filter: 'blur(8px)', ease: 'power1.in' }, 0)
      .to('.cine-scrollhint', { opacity: 0, y: 14, ease: 'none' }, 0)
      .to('.cine-stack', { scale: 1.12, ease: 'none' }, 0)
      .to('.cine-core', { scale: 6.5, ease: 'power2.in' }, 0.05)
      .to('.cine-core', { opacity: 0, ease: 'power1.in' }, 0.82)
      .to('.cine-card', {
        x: (i) => (i - 1.5) * 190,
        y: (i) => (i % 2 ? -170 : 180),
        rotation: (i) => (i - 1.5) * 22,
        scale: 0.85, opacity: 0, ease: 'power1.in'
      }, 0.05);
  }

  /* ---------------------------------------------------------------- scene 2 · zoom portal */
  const zoom = q('.cine-zoom');
  if (zoom) {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: zoom, start: 'top top', end: '+=140%',
        scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true
      }
    });
    tl.fromTo('.cine-zoom-ring.r1', { scale: 0.35, opacity: 0.18 }, { scale: 2.2, opacity: 0.9, ease: 'none' }, 0)
      .fromTo('.cine-zoom-ring.r2', { scale: 0.25, opacity: 0.14 }, { scale: 1.7, opacity: 0.55, ease: 'none' }, 0.1)
      .fromTo('.cine-zoom-ring.r3', { scale: 0.2, opacity: 0.1 }, { scale: 1.25, opacity: 0.35, ease: 'none' }, 0.2)
      .fromTo('.cine-zoom-center', { scale: 0.84, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0)
      .fromTo('.cine-orbs i', { y: 80, opacity: 0, scale: 0.4 }, { y: (i) => -140 - i * 46, opacity: 1, scale: 1, stagger: 0.05, ease: 'none' }, 0)
      .to('.cine-zoom-center', { scale: 1.14, opacity: 0, filter: 'blur(6px)', duration: 0.25, ease: 'power1.in' }, 0.8);
  }

  /* ---------------------------------------------------------------- scene 3 · horizontal story */
  const story = q('.cine-story');
  if (story) {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const track = story.querySelector('.cine-story-track');
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 90);
      if (!distance()) return;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: story, start: 'top top',
          end: () => '+=' + (distance() + 260),
          scrub: 1, pin: true, anticipatePin: 1, invalidateOnRefresh: true
        }
      });
      tl.to(track, { x: () => -distance(), ease: 'none' }, 0)
        .to('.cine-progress-fill', { scaleX: 1, ease: 'none' }, 0)
        .fromTo('.cine-step', { y: 40, opacity: 0.55 }, { y: 0, opacity: 1, stagger: 0.08, ease: 'power2.out' }, 0);
    });
    mm.add('(max-width: 899px)', () => {
      qa('.cine-step').forEach((step) => {
        gsap.from(step, { y: 40, opacity: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: step, start: 'top 86%' } });
      });
    });
  }

  /* ---------------------------------------------------------------- scene 4 · category rows */
  qa('.cine-cat').forEach((row, i) => {
    gsap.matchMedia().add('(min-width: 960px)', () => {
      gsap.from(row, {
        x: i % 2 ? -90 : 90, opacity: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: row, start: 'top 88%' }
      });
    });
    gsap.matchMedia().add('(max-width: 959px)', () => {
      gsap.from(row, {
        y: 26, opacity: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: row, start: 'top 90%' }
      });
    });
  });

  /* ---------------------------------------------------------------- catalog reveals */
  const revealTargets = qa('.cine-cats-head, .tn-section-head, .tn-cat');
  revealTargets.forEach((el) => {
    gsap.from(el, { y: 34, opacity: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  /* ---------------------------------------------------------------- scene 6 · final reveal */
  const closing = q('.cine-final');
  if (closing) {
    gsap.from(closing.querySelectorAll('.tn-pill, h2, p, .tn-btn'), {
      y: 44, opacity: 0, scale: 0.94, duration: 0.9, stagger: 0.09, ease: 'power3.out',
      scrollTrigger: { trigger: closing, start: 'top 78%' }
    });
  }

  /* ---------------------------------------------------------------- mouse-reactive 3D stack */
  const stack = q('.cine-stack');
  if (stack && window.matchMedia('(pointer: fine)').matches) {
    gsap.set(stack, { transformPerspective: 1000 });
    const rotX = gsap.quickTo(stack, 'rotationX', { duration: 0.6, ease: 'power2.out' });
    const rotY = gsap.quickTo(stack, 'rotationY', { duration: 0.6, ease: 'power2.out' });
    window.addEventListener('mousemove', (event) => {
      const px = event.clientX / window.innerWidth - 0.5;
      const py = event.clientY / window.innerHeight - 0.5;
      rotY(px * 18);
      rotX(py * -14);
    }, { passive: true });

    qa('.cine-card').forEach((card, i) => {
      const depth = 10 + i * 5;
      const moveX = gsap.quickTo(card, 'xPercent', { duration: 0.9, ease: 'power2.out' });
      const moveY = gsap.quickTo(card, 'yPercent', { duration: 0.9, ease: 'power2.out' });
      window.addEventListener('mousemove', (event) => {
        const px = event.clientX / window.innerWidth - 0.5;
        const py = event.clientY / window.innerHeight - 0.5;
        moveX(-px * depth);
        moveY(-py * depth);
      }, { passive: true });
    });
  }

  window.addEventListener('load', () => window.ScrollTrigger.refresh());
})();
