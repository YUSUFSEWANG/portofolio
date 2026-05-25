/* ===================================================
   PORTFOLIO — main.js
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PRELOADER ──────────────────────────────────── */
  const preloader = document.getElementById('preloader');
  const preBar    = document.querySelector('.pre-bar');
  let progress    = 0;

  const tick = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(tick);
      preBar.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 700);
      }, 350);
    }
    preBar.style.width = progress + '%';
  }, 60);


  /* ── CUSTOM CURSOR ──────────────────────────────── */
  const dot  = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  // ring follows with slight lag
  const animRing = () => {
    rx += (mx - rx) * .12;
    ry += (my - ry) * .12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animRing);
  };
  animRing();

  document.querySelectorAll('a, button, .photo-thumb, .g-item, .proj-card, .skill-item').forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
  });


  /* ── NAVBAR SHRINK ON SCROLL ────────────────────── */
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });


  /* ── SCROLL FADE-IN (IntersectionObserver) ──────── */
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('vis');

      // animate skill bars when skills section enters
      if (entry.target.classList.contains('skills-trigger')) {
        document.querySelectorAll('.sk-fill').forEach(bar => {
          bar.style.width = bar.dataset.w + '%';
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fi').forEach(el => io.observe(el));
  const skillsTrigger = document.querySelector('.skills-trigger');
  if (skillsTrigger) io.observe(skillsTrigger);


  /* ── PHOTO SWITCHER (Hero) ──────────────────────── */
  const mainImg = document.getElementById('heroMainImg');
  const thumbs  = document.querySelectorAll('.photo-thumb');

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const src = thumb.querySelector('img').src;

      // fade out → swap → fade in
      mainImg.style.opacity = '0';
      mainImg.style.transition = 'opacity .25s ease';

      setTimeout(() => {
        mainImg.src = src;
        mainImg.style.opacity = '1';
      }, 220);

      thumbs.forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
    });
  });

  // set first thumb active
  if (thumbs.length) thumbs[0].classList.add('active');


  /* ── LIGHTBOX ───────────────────────────────────── */
  const lb      = document.getElementById('lightbox');
  const lbImg   = document.getElementById('lbImg');
  const lbClose = document.querySelector('.lb-close');

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lightbox;
      lbImg.src = src;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLb = () => {
    lb.classList.remove('open');
    document.body.style.overflow = '';
  };

  lbClose && lbClose.addEventListener('click', closeLb);
  lb && lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLb();
  });


  /* ── TYPED TAGLINE ──────────────────────────────── */
  const typeEl = document.getElementById('typed');
  if (typeEl) {
    const phrases = [
      'Web Developer',
      'UI Specialist',
      'React Engineer',
      'Frontend Craftsman',
    ];
    let pi = 0, ci = 0, deleting = false;

    const type = () => {
      const phrase = phrases[pi];
      if (deleting) {
        typeEl.textContent = phrase.substring(0, ci--);
        if (ci < 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(type, 500); return; }
        setTimeout(type, 45);
      } else {
        typeEl.textContent = phrase.substring(0, ci++);
        if (ci > phrase.length) { deleting = true; setTimeout(type, 1800); return; }
        setTimeout(type, 80);
      }
    };
    setTimeout(type, 1200);
  }


  /* ── COUNTER ANIMATION ──────────────────────────── */
  const counters = document.querySelectorAll('[data-count]');
  const cio = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      let cur = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        cur = Math.min(cur + step, target);
        el.textContent = cur + '+';
        if (cur >= target) clearInterval(timer);
      }, 35);
      cio.unobserve(el);
    });
  }, { threshold: .5 });
  counters.forEach(c => cio.observe(c));


  /* ── ACTIVE NAV LINK ON SCROLL ──────────────────── */
  const sections = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const sio = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--text)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sio.observe(s));

});
