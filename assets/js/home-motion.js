/* ToolkitGenie — home motion: GSAP + ScrollTrigger + Lenis (Workbench edition) */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const q = (s) => document.querySelector(s);
  const qa = (s) => Array.from(document.querySelectorAll(s));

  /* ---------------------------------------------------------------- marquee content */
  const track = q('#wb-marquee');
  if (track) {
    const names = [
      'Merge PDF', 'Compress Image', 'Word Counter', 'JSON Formatter', 'QR Code', 'Password Generator',
      'Resize Image', 'Unit Converter', 'Loan EMI', 'Base64', 'JWT Decoder', 'UUID', 'Case Converter',
      'Image to PDF', 'Color Picker', 'Regex Tester', 'GPA Calculator', 'Pomodoro'
    ];
    const build = () => names.map((n) => `<span>${n}</span>`).join('');
    track.innerHTML = build() + build();
  }

  /* ---------------------------------------------------------------- year */
  const year = q('#year');
  if (year) year.textContent = new Date().getFullYear();

  if (reduce || !window.gsap || !window.ScrollTrigger) return;
  const { gsap } = window;
  gsap.registerPlugin(window.ScrollTrigger);

  /* ---------------------------------------------------------------- Lenis smooth scroll */
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* ---------------------------------------------------------------- hero intro */
  const heroLines = qa('.wb-title .ln > span');
  if (heroLines.length) {
    gsap.set(heroLines, { yPercent: 118 });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.1 });
    tl.to(heroLines, { yPercent: 0, duration: 1.25, stagger: 0.09 })
      .from('.wb-kicker', { y: 16, opacity: 0, duration: 0.7 }, 0.05)
      .from('.wb-sub', { y: 22, opacity: 0, duration: 0.8 }, 0.35)
      .from('.tn-searchbar', { y: 26, opacity: 0, duration: 0.8 }, 0.42)
      .from('.tn-chip-row .tn-chip', { y: 14, opacity: 0, duration: 0.5, stagger: 0.04 }, 0.55)
      .from('.wb-stat', { y: 16, opacity: 0, duration: 0.6, stagger: 0.06 }, 0.62)
      .from('.wb-disc', { scale: 0.6, opacity: 0, duration: 1.1 }, 0.15)
      .from('.wb-ring', { scale: 0.7, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.15)
      .from('.wb-tag', { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.55);
  }

  /* ---------------------------------------------------------------- marquee: scroll-reactive drift */
  if (track) {
    let x = 0;
    let dir = 1;
    const loop = () => {
      const width = track.scrollWidth / 2;
      x += 0.55 * dir;
      if (x > width) x -= width;
      if (x < 0) x += width;
      track.style.transform = `translate3d(${-x}px,0,0)`;
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.ScrollTrigger.create({
      trigger: '.wb-marquee', start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => { dir = 1; }
    });
    gsap.to({}, {
      scrollTrigger: { trigger: '.wb-marquee', start: 'top bottom', end: 'bottom top', onUpdate: (self) => { dir = self.direction; } }
    });
  }

  /* ---------------------------------------------------------------- disc: pointer parallax + idle float */
  const art = q('.wb-art');
  if (art) {
    const disc = q('.wb-disc');
    const rings = qa('.wb-ring');
    const tags = qa('.wb-tag');
    art.addEventListener('pointermove', (e) => {
      const r = art.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(disc, { x: px * 26, y: py * 22, rotate: px * 8, duration: 0.55, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(rings, { x: px * 16, y: py * 14, duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(tags, { x: (i) => -px * (14 + i * 6), y: (i) => -py * (12 + i * 4), duration: 0.7, ease: 'power2.out', overwrite: 'auto' });
    });
    art.addEventListener('pointerleave', () => {
      gsap.to([disc, ...rings], { x: 0, y: 0, rotate: 0, duration: 0.9, ease: 'power2.out' });
      gsap.to(tags, { x: 0, y: 0, duration: 0.9, ease: 'power2.out' });
    });
    gsap.to(disc, { y: -10, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to(tags, { y: -6, duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.35 });
  }

  /* ---------------------------------------------------------------- category rows reveal */
  const rows = qa('.wb-cat');
  if (rows.length) {
    gsap.set(rows, { y: 26, opacity: 0 });
    window.ScrollTrigger.batch(rows, {
      start: 'top 90%',
      onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.75, stagger: 0.06, ease: 'power3.out', overwrite: true }),
      once: true
    });
  }

  /* ---------------------------------------------------------------- section heads + panels reveal */
  qa('.wb-sec-head, .wb-privacy, .tn-section-head').forEach((el) => {
    gsap.from(el, {
      y: 28, opacity: 0, duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* ---------------------------------------------------------------- privacy art parallax */
  const artImg = q('.wb-privacy-art img');
  if (artImg) {
    gsap.to(artImg, {
      y: -46, ease: 'none',
      scrollTrigger: { trigger: '.wb-privacy', start: 'top bottom', end: 'bottom top', scrub: 0.6 }
    });
  }

  /* ---------------------------------------------------------------- grid subtle drift */
  const grid = q('.wb-grid');
  if (grid) {
    window.ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: (self) => { grid.style.backgroundPosition = `0px ${Math.round(self.scroll() * 0.12)}px`; }
    });
  }
})();
