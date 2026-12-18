/* ==========================================================================
   Bloomington Clubhouse — shared layout + motion
   Plain JS, no dependencies. Every page includes:
     <script>document.documentElement.classList.add('js')</script>   (in <head>)
     <script src="main.js" defer></script>
   and sets <body data-page="home|how|about|partners|involved|donate">.
   ========================================================================== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const page = document.body.dataset.page || '';

  /* ---------- Icons ---------- */
  const arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12 12 4M5.5 4H12v6.5"/></svg>';
  $$('[data-arrow]').forEach(i => { i.outerHTML = arrow; });

  /* Original brand mark: three figures gathered behind a house, inside a ring. */
  const mark = `
  <svg class="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
    <defs><clipPath id="bc-clip"><circle cx="32" cy="32" r="27.5"/></clipPath></defs>
    <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="2.4"/>
    <g clip-path="url(#bc-clip)">
      <circle cx="18.5" cy="21" r="5" fill="#EB5930"/>
      <path d="M9.5 50V35a9 9 0 0 1 18 0v15z" fill="#EB5930"/>
      <circle cx="45.5" cy="21" r="5" fill="#9CCED6"/>
      <path d="M36.5 50V35a9 9 0 0 1 18 0v15z" fill="#9CCED6"/>
      <circle cx="32" cy="17" r="5.6" fill="#EBC65B"/>
      <path d="M22 50V32.5a10 10 0 0 1 20 0V50z" fill="#EBC65B"/>
      <rect x="0" y="52" width="64" height="12" fill="currentColor"/>
      <path d="M20 62V45l12-9.5L44 45v17z" fill="currentColor" stroke="#610824" stroke-width="2" stroke-linejoin="round"/>
      <g fill="#610824"><rect x="28.6" y="47" width="3" height="3" rx=".4"/><rect x="32.4" y="47" width="3" height="3" rx=".4"/><rect x="28.6" y="50.8" width="3" height="3" rx=".4"/><rect x="32.4" y="50.8" width="3" height="3" rx=".4"/></g>
    </g>
  </svg>`;

  /* ---------- Layout: header + footer ---------- */
  const links = [
    ['home', 'index.html', 'Home'],
    ['programs', 'programs.html', 'Programs'],
    ['membership', 'membership.html', 'Membership'],
    ['about', 'about.html', 'About'],
    ['partners', 'partnerships.html', 'Partnerships'],
    ['involved', 'get-involved.html', 'Get Involved'],
  ];
  const navLinks = links.map(([k, href, label]) =>
    `<a class="nav__link" href="${href}"${k === page ? ' aria-current="page"' : ''}><span><i data-text="${label}">${label}</i></span></a>`
  ).join('');

  const header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML = `
    <div class="build-note"><span aria-hidden="true">🌱</span> Bloomington Clubhouse is planning to launch Summer 2027</div>
    <div class="wrap">
      <a class="brand" href="index.html" aria-label="Bloomington Clubhouse home">
        ${mark}
        <span class="brand__name">Bloomington <em>Clubhouse</em></span>
      </a>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button>
      <nav class="nav" id="site-nav" aria-label="Main">
        ${navLinks}
        <a class="btn btn--flame" href="donate.html"${page === 'donate' ? ' aria-current="page"' : ''}>Donate ${arrow}</a>
      </nav>
    </div>`;
  document.body.prepend(header);

  const skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
  document.body.prepend(skip);

  const footer = document.createElement('footer');
  footer.className = 'site-footer grain';
  footer.innerHTML = `
    <div class="wrap">
      <div class="footer-cta">
        <h2 data-split>Let’s build it<br><span class="accent">together.</span></h2>
        <div class="footer-cta__actions" data-reveal="up-sm">
          <a class="btn btn--gold" href="https://docs.google.com/forms/d/1JA6FBeZWd64TmBNrgH0yNxlemONRXv7J7BD71x9SMbc/viewform" target="_blank" rel="noopener">Join the email list ${arrow}</a>
          <a class="btn btn--ghost" href="get-involved.html?path=startup#connect">Join the startup group ${arrow}</a>
        </div>
      </div>
      <div class="footer-grid">
        <div>
          <a class="brand" href="index.html" aria-label="Bloomington Clubhouse home">${mark}<span class="brand__name">Bloomington <em>Clubhouse</em></span></a>
          <p style="margin-top:20px">When ‘I’ is replaced with ‘We’, illness becomes wellness. A Clubhouse International model community, coming to Bloomington, Indiana.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>${links.map(([, h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}<li><a href="donate.html">Donate</a></li></ul>
        </div>
        <div>
          <h4>Partners</h4>
          <ul>
            <li><a href="partnerships.html#partners">NAMI Greater Bloomington</a></li>
            <li><a href="partnerships.html#partners">Centerstone</a></li>
            <li><a href="partnerships.html#partners">Clubhouse Indiana</a></li>
            <li><a href="https://clubhouse-intl.org/" target="_blank" rel="noopener">Clubhouse International</a></li>
          </ul>
        </div>
        <div>
          <h4>Reach out</h4>
          <ul>
            <li>Matthew Joseph, Founder</li>
            <li><a href="mailto:matthew@bloomingtonclubhouse.org">matthew@bloomingtonclubhouse.org</a></li>
            <li><a href="https://linktr.ee/bloomingtonclubhouse" target="_blank" rel="noopener">linktr.ee/bloomingtonclubhouse</a></li>
            <li><a class="footer-social" href="https://www.linkedin.com/company/144209451/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.6 4.77 6v5.56h-4v-4.93c0-1.18-.02-2.7-1.65-2.7-1.65 0-1.9 1.29-1.9 2.62v5.01h-4z"/></svg>Follow us on LinkedIn</a></li>
            <li>Bloomington, Indiana</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Bloomington Clubhouse. Fiscally sponsored by Clubhouse Indiana.</span>
        <span>Goal launch: summer 2027</span>
      </div>
    </div>`;
  document.body.append(footer);

  /* ---------- Motion policy ----------
     Motion is reserved for moments where it adds meaning:
       • each page's opening (hero headline lines + hero photos, once on load)
       • the stat counters, the cycle diagram, the launch roadmap and the funding split
     Everything else (headings, body copy, cards, photos, forms, footer) is static,
     so reading and navigating the site stays calm. To animate something new, add its
     selector to MOTION_ZONES, or put class="motion-ok" on a section to keep its full
     motion (scroll reveals, scroll-lit text and photo parallax), as on the home page's
     vision section. */
  const MOTION_ZONES = '.hero, .page-hero, [data-roller], .cycle, .roadmap, .splitbar, .motion-ok';
  const inZone = el => el.matches(MOTION_ZONES) || !!el.closest(MOTION_ZONES);
  $$('[data-reveal], [data-split], [data-stagger]').forEach(el => {
    if (inZone(el)) return;
    el.removeAttribute('data-reveal');
    el.removeAttribute('data-split');
    el.removeAttribute('data-stagger');
  });
  // Scroll-linked effects (parallax, scroll-lit text) only run inside .motion-ok sections
  $$('[data-parallax], [data-parallax-x], [data-words]').forEach(el => {
    if (el.closest('.motion-ok')) return;
    el.removeAttribute('data-parallax'); el.removeAttribute('data-parallax-x'); el.removeAttribute('data-words');
  });
  $$('[data-cursor]').forEach(el => el.removeAttribute('data-cursor'));

  /* ---------- Sticky header: solid background once the page scrolls ---------- */
  const setSolid = () => header.classList.toggle('is-solid', scrollY > 12);
  addEventListener('scroll', setSolid, { passive: true });
  setSolid();

  /* ---------- Mobile nav ---------- */
  const toggle = $('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('nav-open')) toggle.click(); });

  /* ---------- Split headlines into masked lines ---------- */
  $$('[data-split]').forEach(el => {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map((p, i) => `<span class="line"><span style="--i:${i}">${p.trim()}</span></span>`).join('');
    el.classList.add('split-lines');
    if (el.dataset.split) el.style.setProperty('--base', el.dataset.split + 's');
  });

  /* ---------- Hand-drawn underline ---------- */
  $$('.scribble').forEach(el => {
    el.insertAdjacentHTML('beforeend',
      '<svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 11C38 4 88 3 136 6s50 5 61 2"/></svg>');
  });

  /* ---------- Stagger groups: children get increasing delays ---------- */
  $$('[data-stagger]').forEach(group => {
    const step = parseFloat(group.dataset.stagger) || 0.1;
    [...group.children].forEach((c, i) => {
      if (!c.hasAttribute('data-reveal')) c.setAttribute('data-reveal', group.dataset.revealType || 'up-sm');
      c.style.setProperty('--d', (i * step).toFixed(2) + 's');
    });
  });

  /* ---------- Statement: split into words that light up with scroll ---------- */
  $$('[data-words]').forEach(el => {
    const walk = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(t => {
            if (!t) return;
            if (/^\s+$/.test(t)) { frag.append(t); return; }
            const s = document.createElement('span');
            s.className = 'w' + (node.classList && node.classList.contains('hl') ? ' hl' : '');
            s.textContent = t; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(el);
  });

  /* ---------- Slot-machine digit rollers ---------- */
  $$('[data-roller]').forEach(el => {
    const text = el.dataset.roller;
    el.setAttribute('aria-label', text);
    el.innerHTML = '';
    const wrap = document.createElement('span');
    wrap.className = 'roller'; wrap.setAttribute('aria-hidden', 'true');
    [...text].forEach((ch, i) => {
      if (/\d/.test(ch)) {
        const col = document.createElement('span');
        col.className = 'roller__col';
        col.innerHTML = Array.from({ length: 20 }, (_, n) => `<span>${n % 10}</span>`).join('');
        col.dataset.target = 10 + +ch;
        col.style.transitionDelay = (i * 0.08) + 's';
        wrap.append(col);
      } else {
        const s = document.createElement('span');
        s.className = 'roller__static'; s.textContent = ch;
        wrap.append(s);
      }
    });
    el.append(wrap);
  });
  const runRoller = el => $$('.roller__col', el).forEach(c => { c.style.transform = `translateY(-${c.dataset.target}em)`; });

  /* ---------- Reveal on scroll ---------- */
  const reveal = el => {
    el.classList.add('is-in');
    if (el.matches('[data-roller]')) runRoller(el);
    if (el.matches('[data-progress]')) el.querySelector('.progress__fill, .meter__fill').style.width = el.dataset.progress + '%';
    $$('.scribble', el).forEach(s => s.classList.add('is-in'));
  };
  const targets = $$('[data-reveal], .split-lines, .scribble, [data-roller], [data-progress], [data-cycle]');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(reveal);
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 });
    // Hero elements play on page load instead (see "Page load" below)
    targets.forEach(el => { if (!el.closest('.hero, .page-hero')) io.observe(el); });
  }

  /* ---------- Accordions ---------- */
  $$('.acc-item').forEach((item, i) => {
    const btn = $('.acc-btn', item);
    const panel = $('.acc-panel', item);
    const id = 'acc-' + Math.random().toString(36).slice(2, 8);
    panel.id = id; btn.setAttribute('aria-controls', id);
    btn.setAttribute('aria-expanded', item.classList.contains('is-open'));
    btn.addEventListener('click', () => {
      const list = item.parentElement;
      const open = !item.classList.contains('is-open');
      if (list.dataset.single !== undefined) $$('.acc-item', list).forEach(o => { o.classList.remove('is-open'); $('.acc-btn', o).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
    });
  });

  /* ---------- Cycle slideshow ----------
     Steps advance on their own every few seconds while the cycle is on screen.
     Tapping a step (or ← →) pauses on that step. The pause lifts once the cycle
     scrolls out of view or the visitor leaves the page, so it's circling again next time. */
  const SLIDE_MS = 4500;
  const autoCycle = (el, select, current, ready = () => true) => {
    let paused = false, visible = false;
    if (reduce) return { pause() {} };
    setInterval(() => {
      if (!paused && visible && ready() && !document.hidden) select(current() + 1);
    }, SLIDE_MS);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => {
        visible = e.isIntersecting;
        if (!visible) paused = false;
      }), { threshold: 0.35 }).observe(el);
    } else visible = true;
    document.addEventListener('visibilitychange', () => { if (document.hidden) paused = false; });
    return { pause() { paused = true; } };
  };

  /* ---------- Shared cycle engine (used by both home-page cycles) ----------
     A dot glides at a steady pace around the ring. Each time it reaches a stage,
     that stage lights up and its slide appears, and the dot keeps going. Clicking a
     stage or an arrow jumps there and parks the dot; circling resumes once the cycle
     scrolls out of view and back, or the visitor leaves the tab and returns. */
  const runCycle = ({ root, tabs, arcs, dot, ready }) => {
    const STEP_MS = SLIDE_MS;
    let dotAngle = null, timer = 0, running = false, paused = false, visible = false;
    const moveDot = (i, ms, ease) => {
      if (!dot) return;
      const target = i * 90;
      if (dotAngle === null) dotAngle = target;
      else {
        let d = ((target - dotAngle) % 360 + 360) % 360;
        if (ease === 'linear') { if (d === 0) d = 360; }
        else if (d > 180) d -= 360;
        dotAngle += d;
      }
      dot.style.transition = `transform ${ms}ms ${ease || 'cubic-bezier(.45, 0, .3, 1)'}, opacity .5s`;
      dot.style.transform = `rotate(${dotAngle}deg)`;
    };
    const current = () => tabs.findIndex(t => t.getAttribute('aria-selected') === 'true');
    const show = i => {
      tabs.forEach((t, j) => {
        const on = j === i;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      arcs.forEach((a, j) => a.classList.toggle('is-active', j === i));
      return tabs[i];
    };
    const canRun = () => !reduce && !paused && visible && !document.hidden && ready();
    const loop = () => {
      if (!canRun()) { running = false; return; }
      running = true;
      const next = (current() + 1) % tabs.length;
      moveDot(next, STEP_MS, 'linear');
      timer = setTimeout(() => { show(next); loop(); }, STEP_MS);
    };
    const kick = () => { if (!running) loop(); };
    const select = i => {
      i = (i + tabs.length) % tabs.length;
      clearTimeout(timer); running = false; paused = true;
      moveDot(i, 600);
      return show(i);
    };
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(es => es.forEach(e => {
        visible = e.isIntersecting;
        if (!visible) paused = false; else kick();
      }), { threshold: 0.15 }).observe(root);
    } else visible = true;
    document.addEventListener('visibilitychange', () => { if (document.hidden) paused = false; else kick(); });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', e => {
        const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); select(i + d).focus(); }
      });
    });
    $$('.vcycle__step', root.closest('section') || root).forEach(b => b.addEventListener('click', () => select(current() + +b.dataset.dir)));
    moveDot(0, 0); show(0);
    return { kick };
  };

  /* ---------- The need: draws in once when scrolled into view ---------- */
  $$('[data-vcycle]').forEach(vc => {
    const ring = $('.vcycle__ring', vc);
    const cyc = runCycle({
      root: vc, tabs: $$('[role="tab"]', vc), arcs: $$('.vcycle__arcs path', vc),
      dot: $('.vcycle__dot', vc), ready: () => ring.classList.contains('is-drawn'),
    });
    const draw = () => {
      ring.classList.add('is-in');
      setTimeout(() => { ring.classList.add('is-drawn'); cyc.kick(); }, reduce ? 0 : 1150);
    };
    if (reduce || !('IntersectionObserver' in window)) draw();
    else {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { draw(); io.disconnect(); } }, { rootMargin: '0px 0px -5% 0px' });
      io.observe(ring);
    }
  });

  /* ---------- Community breaks the cycle: grows with scroll, then circles like the one above ---------- */
  $$('[data-pcycle]').forEach(sec => {
    const ring = $('.pcycle__ring', sec);
    const arcs = $$('.pcycle__arcs path', sec);
    const cyc = runCycle({
      root: ring, tabs: $$('.pcycle__node', sec), arcs,
      dot: $('.pcycle__dot', sec), ready: () => ring.classList.contains('is-full'),
    });

    // p: 0 when the section's top enters the bottom of the screen, 1 once it nears the top
    const apply = p => {
      sec.style.setProperty('--p', p.toFixed(3));
      arcs.forEach((a, i) => { a.style.strokeDashoffset = (1 - Math.min(1, Math.max(0, p * 4 - i * 0.75))).toFixed(3); });
      const full = p > 0.97;
      if (full !== ring.classList.contains('is-full')) {
        ring.classList.toggle('is-full', full);
        if (full) cyc.kick();
      }
    };
    const bridge = $('.pbridge', sec);
    const body = $('.pcycle-body', sec) || sec;
    if (reduce) { sec.style.setProperty('--b', '1'); apply(1); return; }
    const clamp01 = v => Math.min(1, Math.max(0, v));
    // Targets come from the scroll position; the drawn values glide toward them each
    // frame, so wheel/trackpad steps read as one smooth motion instead of jumps.
    const tgt = { b: 0, p: 0 }, cur = { b: 0, p: 0 };
    let raf = 0;
    const measure = () => {
      const vh = innerHeight;
      // --b: the plant bridge (old cycle breaks, seed drops, new cycle sprouts)
      if (bridge) {
        const br = bridge.getBoundingClientRect();
        tgt.b = clamp01((vh * 0.3 - br.top) / Math.max(1, br.height - vh * 0.7));
      }
      // --p: the community cycle grows once its own block scrolls in, after the bridge
      tgt.p = clamp01((vh * 0.95 - body.getBoundingClientRect().top) / (vh * 0.7));
    };
    const draw = () => {
      if (bridge) sec.style.setProperty('--b', cur.b.toFixed(4));
      apply(cur.p);
    };
    const step = () => {
      let moving = false;
      for (const k of ['b', 'p']) {
        const d = tgt[k] - cur[k];
        if (Math.abs(d) < 0.0008) cur[k] = tgt[k]; else { cur[k] += d * 0.1; moving = true; }
      }
      draw();
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const kick = () => { measure(); if (!raf) raf = requestAnimationFrame(step); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    measure(); cur.b = tgt.b; cur.p = tgt.p; draw();
  });

  /* ---------- Scroll-linked effects (only for .motion-ok sections) ---------- */
  const parallax = $$('[data-parallax]');
  const words = $$('[data-words]').map(el => ({ el, ws: $$('.w', el) }));
  if (!reduce && (parallax.length || words.length)) {
    // Each effect eases toward its scroll target every frame (no jumps between wheel steps)
    const px = parallax.map(el => ({ el, cur: null, tgt: 0 }));
    const wd = words.map(w => ({ ...w, cur: null, tgt: 0 }));
    let raf = 0;
    const measure = () => {
      const vh = innerHeight;
      px.forEach(o => {
        const r = o.el.parentElement.getBoundingClientRect();
        o.tgt = ((r.top + r.height / 2 - vh / 2) / vh) * -(parseFloat(o.el.dataset.parallax) || 40);
      });
      wd.forEach(o => {
        // Words light up as the statement scrolls in: starting the moment it enters the
        // screen and finishing once it reaches the upper-middle, with no pinning
        const r = o.el.getBoundingClientRect();
        o.tgt = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (vh * 0.45 + r.height * 0.5)));
      });
    };
    const ease = (o, snap) => {
      if (o.cur === null) { o.cur = o.tgt; return true; }
      const d = o.tgt - o.cur;
      if (Math.abs(d) < snap) { o.cur = o.tgt; return false; }
      o.cur += d * 0.12; return true;
    };
    const step = () => {
      let moving = false;
      px.forEach(o => { if (ease(o, 0.05)) moving = true; o.el.style.transform = `translate3d(0, ${o.cur.toFixed(2)}px, 0)`; });
      wd.forEach(o => {
        if (ease(o, 0.001)) moving = true;
        const lit = Math.round(o.cur * o.ws.length);
        o.ws.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
      });
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const kick = () => { measure(); if (!raf) raf = requestAnimationFrame(step); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    kick();
  } else {
    words.forEach(({ ws }) => ws.forEach(w => w.classList.add('is-lit')));
  }

  /* ---------- Page transitions + page load ----------
     A wine-and-orange curtain covers the page while it loads, then lifts; clicking an
     internal link drops the curtain back down before navigating. The hero entrance
     plays as the curtain lifts. Skipped entirely with prefers-reduced-motion. */
  const curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  curtain.innerHTML = '<div class="curtain__panel"></div><div class="curtain__panel"></div><div class="curtain__word">Bloomington <em>Clubhouse</em></div>';
  document.body.append(curtain);

  const start = () => {
    curtain.classList.add('is-open');
    document.body.classList.add('is-loaded');
    setTimeout(() => {
      $$('.hero [data-reveal], .hero .split-lines, .hero .scribble, .hero [data-roller], .page-hero [data-reveal], .page-hero .split-lines, .page-hero .scribble')
        .forEach(reveal);
    }, reduce ? 0 : 250);
  };
  const ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([ready, new Promise(r => setTimeout(r, 700))]).then(() => setTimeout(start, reduce ? 0 : 120));

  // Coming back with the browser's back/forward buttons: make sure the curtain is up
  addEventListener('pageshow', e => {
    if (e.persisted) { curtain.classList.remove('is-closing', 'is-pre-close'); curtain.classList.add('is-open'); }
  });

  document.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a || reduce || e.defaultPrevented) return;
    const href = a.getAttribute('href') || '';
    if (a.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.hasAttribute('download')) return;
    if (!href || href.startsWith('#') || /^(mailto|tel|https?):/i.test(href) || /\.pdf($|[?#])/i.test(href)) return;
    const url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.hash) return;   // same-page anchor
    e.preventDefault();
    document.body.classList.remove('nav-open');
    curtain.classList.remove('is-open');
    curtain.classList.add('is-pre-close');
    void curtain.offsetWidth;            // commit the "below the screen" start position
    curtain.classList.remove('is-pre-close');
    curtain.classList.add('is-closing');
    setTimeout(() => { location.href = a.href; }, 700);
  });

  /* ---------- "Connect with us" form: adapts to the path someone picks ----------
     Only the questions for the chosen path are shown (and sent). A path can be
     pre-picked with ?path=startup (member, startup, provider, employer, donor,
     board, other) or by a link/button with data-path="…". */
  const setPath = (form, key) => {
    // Match by value instead of building a selector, so an odd ?path= in a link can't break the page
    const r = [...form.querySelectorAll('input[data-path]')].find(i => i.dataset.path === key);
    if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
  };
  $$('form[data-connect]').forEach(form => {
    const end = $('.branch-end', form);
    const update = () => {
      const picked = form.querySelector('input[data-path]:checked');
      const key = picked ? picked.dataset.path : null;
      $$('.branch', form).forEach(b => {
        const on = b.dataset.branch === key;
        b.hidden = !on;
        b.disabled = !on;  // hidden questions are neither required nor submitted
      });
      if (end) { end.hidden = !key; $$('input, textarea, select', end).forEach(i => i.disabled = !key); }
      // Some shared fields become required for certain paths (e.g. Organization for service providers)
      $$('[data-required-for]', form).forEach(i => {
        const req = !!key && i.dataset.requiredFor.split(',').includes(key);
        i.required = req;
        const opt = form.querySelector(`label[for="${i.id}"] .field-opt`);
        if (opt) opt.hidden = req;
      });
      $$('.path-opt', form).forEach(l => l.classList.toggle('is-on', !!l.querySelector('input:checked')));
    };
    form.addEventListener('change', e => { if (e.target.matches('input[data-path]')) update(); });
    form.addEventListener('reset', () => setTimeout(update, 0));
    $$('input[type="range"]', form).forEach(rg => {
      const out = form.querySelector(`output[for="${rg.id}"]`);
      rg.addEventListener('input', () => { if (out) out.textContent = rg.value; });
    });
    const params = new URLSearchParams(location.search);
    const q = params.get('path');
    if (q) setPath(form, q);
    // ?check=<answer> pre-ticks a checkbox in that path (e.g. a sponsorship option)
    params.getAll('check').forEach(v => {
      const box = [...form.querySelectorAll('input[type="checkbox"]')].find(i => i.value === v);
      if (box) box.checked = true;
    });
    update();
  });
  // Buttons like "Get in contact" pre-pick a path on this page's form
  const ptypeMap = { 'A service provider': 'provider', 'A skills provider': 'employer', 'An employer': 'employer' };
  $$('a[data-ptype], a[data-path]').forEach(a => a.addEventListener('click', () => {
    const form = $('form[data-connect]');
    if (form) setPath(form, a.dataset.path || ptypeMap[a.dataset.ptype] || 'other');
  }));

  /* ---------- Get involved: path cards are plain links to each section below ---------- */

  /* ---------- Forms: each submission is emailed to matthew@bloomingtonclubhouse.org
     through FormSubmit (formsubmit.co). The very first submission sends a one-time
     activation email to that address; click the link in it and every form after
     that arrives in the inbox. ---------- */
  const FORM_EMAIL = 'matthew@bloomingtonclubhouse.org';
  // The "Connect" form also saves every submission into the Google Form
  // "Connect with Bloomington Clubhouse" (responses land in its Google Sheet).
  const GFORM = {
    action: 'https://docs.google.com/forms/d/e/1FAIpQLSdswO4z5mSL-rnCeBiE9bRsdG_EF7Z_YaJdSQA9cmHLmWZz_g/formResponse',
    fields: {
      'Name': 447467911, 'email': 719072661, 'Phone': 740940450, 'Organization': 91210533,
      'I’m reaching out because': 1315733569,
      'Who is this for': 678144626, 'Interests': 1555471561, 'Message (membership)': 881357443,
      'Help with': 418531081, 'Anything else to help with': 953489187, 'Can make bi-weekly meeting': 1028805808,
      'Role': 53295637, 'Referring someone': 186382991, 'Message (provider)': 394849273,
      'Partnership interest': 1083968312, 'Message (employer)': 478053457,
      'Giving interest': 1196977876, 'Message (donor)': 1973407468,
      'Board experience': 1897743161, 'Why interested (board)': 760911473,
      'Message (other)': 757821986,
      'Add to newsletter': 990037953, 'How they heard about us': 1010858259
    },
    // Google Form section number for each path (0 = About you, 8 = Wrapping up)
    pages: { member: 1, startup: 2, provider: 3, employer: 4, donor: 5, board: 6, other: 7 }
  };
  const sendToGoogleForm = form => {
    const raw = new FormData(form), body = new URLSearchParams();
    for (const [k, v] of raw.entries()) if (GFORM.fields[k] && v) body.append('entry.' + GFORM.fields[k], v);
    const picked = form.querySelector('input[data-path]:checked');
    body.append('pageHistory', ['0', GFORM.pages[picked && picked.dataset.path] || 7, '8'].join(','));
    return fetch(GFORM.action, { method: 'POST', mode: 'no-cors', body });
  };
  $$('form[data-mail]').forEach(form => {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const btn = $('button[type="submit"]', form);
      const ok = $('.form-success', form);
      let err = $('.form-error', form);
      if (!err) { err = document.createElement('div'); err.className = 'form-error'; err.setAttribute('role', 'alert'); ok.after(err); }
      err.classList.remove('is-shown');
      // Combine checkbox groups into one line each ("Fundraising, Real estate")
      const raw = new FormData(form), fd = new FormData();
      for (const k of new Set(raw.keys())) fd.append(k, raw.getAll(k).join(', '));
      const from = fd.get('email');
      if (from) fd.set('_replyto', from);
      btn.disabled = true;
      try {
        const toSheet = form.matches('[data-connect]') ? sendToGoogleForm(form) : Promise.reject(new Error('n/a'));
        const toEmail = fetch('https://formsubmit.co/ajax/' + FORM_EMAIL, { method: 'POST', headers: { Accept: 'application/json' }, body: fd })
          .then(res => { if (!res.ok) throw new Error('HTTP ' + res.status); });
        const [sheet, email] = await Promise.allSettled([toSheet, toEmail]);
        if (sheet.status !== 'fulfilled' && email.status !== 'fulfilled') throw new Error('not sent');
        form.reset();
        // Swap the whole form for a clear "sent" message, so there's no doubt it went through
        ok.innerHTML = '<span class="form-success__icon" aria-hidden="true">✓</span>'
          + '<h3>Thank you, your message was sent!</h3>'
          + '<p>We got it, and Matthew will be in touch soon. A copy is on its way to our team.</p>'
          + '<button type="button" class="btn btn--ghost form-success__again">Send another response</button>';
        form.classList.add('is-sent');
        ok.classList.add('is-shown'); ok.setAttribute('tabindex', '-1');
        ok.scrollIntoView({ behavior: 'smooth', block: 'center' });
        ok.focus({ preventScroll: true });
        $('.form-success__again', ok).addEventListener('click', () => {
          form.classList.remove('is-sent'); ok.classList.remove('is-shown');
          (form.querySelector('input:not([type=hidden]):not(.hp-field)') || form).focus();
        });
      } catch (_) {
        err.innerHTML = 'Sorry, that didn’t go through. Please email <a href="mailto:' + FORM_EMAIL + '">' + FORM_EMAIL + '</a> instead.';
        err.classList.add('is-shown');
      } finally {
        btn.disabled = false;
      }
    });
  });

  /* ---------- Donation widget ---------- */
  const dw = $('#donate-widget');
  if (dw) {
    // Where the "Continue" button sends people. Replace with the real giving page
    // (Clubhouse Indiana is the fiscal sponsor, so it may be their donation form).
    const GIVING_URL = dw.dataset.givingUrl || 'https://www.zeffy.com/en-US/donation-form/help-build-a-clubhouse-in-bloomington';

    // Qualitative impact lines tied to the presentation's budget priorities.
    const impact = [
      [0,    'Every gift moves Bloomington closer to opening its first Clubhouse.'],
      [50,   'Helps put food on the table for shared, member-cooked lunches: the Food Unit is one of the first parts of the work-ordered day.'],
      [100,  'Helps furnish and equip the space where members will run the front desk, kitchen and clerical units.'],
      [250,  'Helps fund transportation, including the van, so getting there is never the reason someone misses work or community.'],
      [1000, 'Invests in the staff who work side by side with members, the largest part of the three-year budget.'],
    ];
    let freq = 'once', amount = 100;
    const toggleEl = $('.toggle', dw);
    const amountBtns = $$('.amount', dw);
    const custom = $('#custom-amount', dw);
    const impactP = $('.impact-line p', dw);
    const giveBtn = $('#give-btn', dw);

    const fmt = n => '$' + n.toLocaleString('en-US');
    const update = () => {
      const line = impact.filter(([min]) => amount >= min).pop()[1];
      if (impactP.textContent !== line) {
        impactP.classList.add('is-swapping');
        setTimeout(() => { impactP.textContent = line; impactP.classList.remove('is-swapping'); }, 200);
      }
      giveBtn.querySelector('span').textContent = amount > 0 ? `Give ${fmt(amount)}${freq === 'monthly' ? ' monthly' : ''}` : 'Choose an amount';
    };
    $$('button', toggleEl).forEach(b => b.addEventListener('click', () => {
      freq = b.dataset.value; toggleEl.dataset.value = freq;
      $$('button', toggleEl).forEach(x => x.setAttribute('aria-pressed', x === b));
      update();
    }));
    amountBtns.forEach(b => b.addEventListener('click', () => {
      amount = +b.dataset.amount; custom.value = '';
      amountBtns.forEach(x => x.setAttribute('aria-pressed', x === b));
      update();
    }));
    custom.addEventListener('input', () => {
      amount = Math.max(0, Math.round(+custom.value || 0));
      amountBtns.forEach(x => x.setAttribute('aria-pressed', 'false'));
      update();
    });
    // The Give button is a plain link to the Zeffy donation form (opens in a new tab)
    giveBtn.href = GIVING_URL;
    giveBtn.addEventListener('click', e => {
      if (amount <= 0) { e.preventDefault(); custom.focus(); }
    });
    update();
  }

})();
