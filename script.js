/* ===== CONFIG: edit freely ===== */
const BOOT_STEPS = ['Loading Interface...', 'Scanning Projects...', 'Building Skill Database...', 'Loading User Profile...', 'Preparing Dashboard...'];
const TYPED_WORDS = ['video games', 'websites'];
const LAST_UPDATE = '2026-12-22';   // YYYY-MM-DD, change this every release
const SARI_GALLERY = [
  { src: 'images/projects/sari-sari-store/dashboard.jpg', kicker: 'OVERVIEW', title: 'Dashboard', desc: 'Quick actions, daily sales, profit, utang totals and low-stock alerts in one view.' },
  { src: 'images/projects/sari-sari-store/new-sale.jpg', kicker: 'POINT OF SALE', title: 'New Sale', desc: 'Tap products to build a cart, then pay with cash, utang or kupit. Change and cash pills update as you type.' },
  { src: 'images/projects/sari-sari-store/products.jpg', kicker: 'CATALOG', title: 'Products', desc: 'Search and filter the store catalog, with cost, price and stock at a glance.' },
  { src: 'images/projects/sari-sari-store/inventory.jpg', kicker: 'STOCK CONTROL', title: 'Inventory', desc: 'Record deliveries, correct physical counts and review the stock movement ledger.' },
  { src: 'images/projects/sari-sari-store/reports.jpg', kicker: 'REPORTS', title: 'Reports', desc: 'Sales, profit and top products by date range, kept in a local SQLite database.' }
];
const COFFEE_GALLERY = [
  { src: 'images/projects/coffee-spot/menu.jpg', kicker: 'STOREFRONT', title: 'Menu', desc: 'Customer home page with the Coffee Spot hero, featured picks and a search bar for the full menu.' },
  { src: 'images/projects/coffee-spot/coffee-selection.jpg', kicker: 'CATALOG', title: 'Coffee Selection', desc: 'Menu items grouped by category, with photos, descriptions and size prices.' },
  { src: 'images/projects/coffee-spot/product.jpg', kicker: 'PRODUCT DETAILS', title: 'Cafe Latte', desc: 'Flavor notes, size choices and a quantity stepper before the item goes in the cart.' },
  { src: 'images/projects/coffee-spot/cart.jpg', kicker: 'CART', title: 'Your Cart', desc: 'Items stay in a slide-out cart with their size, quantity and running total.' },
  { src: 'images/projects/coffee-spot/checkout.jpg', kicker: 'CHECKOUT', title: 'Order Setup', desc: 'Choose pick-up or delivery, enter the name for the order and pick a payment method: cash, GCash or Maya.' },
  { src: 'images/projects/coffee-spot/tracking.jpg', kicker: 'ORDER TRACKING', title: 'Order Status', desc: 'Track the last order on this device through Received, Preparing and Ready.' },
  { src: 'images/projects/coffee-spot/admin.jpg', kicker: 'STORE MANAGEMENT', title: 'Admin Overview', desc: 'Daily sales, open orders, best sellers and recent orders for the shop owner.' },
  { src: 'images/projects/coffee-spot/cashier.jpg', kicker: 'STAFF VIEW', title: 'Cashier Queue', desc: 'Staff see new orders, review the items and payment details, then accept the order.' }
];
const GALLERIES = {
  sari: { name: 'Sari-Sari Store', items: SARI_GALLERY },
  coffee: { name: 'Coffee Spot', items: COFFEE_GALLERY }
};
const JOURNEY = [
  { year: '2022', cat: 'MILESTONE',   title: 'First Programming Experience', sub: 'First error', desc: 'I only knew basic HTML, CSS, and basic JavaScript at that time.', tags: ['HTML', 'CSS', 'JAVASCRIPT'], imgs: [] },
  { year: '2023-2024', cat: 'MILESTONE',  title: 'Entering Game Development', sub: 'From test projects to first game', desc: 'I learned the basics of game development, built a bunch of test projects, and then began my first official game.', tags: ['GDSCRIPT', 'GODOT', 'ASEPRITE', 'BLENDER'], imgs: [] },
  { year: '2025', cat: 'MILESTONE',   title: 'Phase 1 of Official Game Development', sub: 'Asset creation and C# integration', desc: 'I began Phase 1 of my official game. This phase is about creating the pixel art assets in Aseprite and integrating C# in Godot. It is still in progress.', tags: ['C#', 'GDSCRIPT', 'GODOT', 'ASEPRITE'], imgs: [] },
  { year: '2026', cat: 'ACADEMICS',   title: 'First Semi-Capstone Project & Functional Personal Web App', sub: 'Coffee Spot and Sari-Sari Store', desc: 'Built my first semi-capstone project, Coffee Spot, an online ordering and store management app for a coffee shop, and Sari-Sari Store, a functional personal POS and utang tracker for our family store. These are my first complete systems with a database, login, and reports.', tags: ['HTML', 'CSS', 'JAVASCRIPT', 'TAILWIND CSS', 'C#', 'ASP.NET CORE', 'EF CORE', 'NODE.JS', 'EXPRESS', 'SQLITE', 'GIT', 'GITHUB'], imgs: [], current: true }
];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const focusOnOpen = (root, el) => {           // wait until the overlay is visible before moving focus
  const go = () => el.focus();
  requestAnimationFrame(go);
  setTimeout(() => { if (!root.contains(document.activeElement)) go(); }, 80);
};
const webpUrl = src => src.replace(/\.jpe?g$/i, '.webp');
const WEBP = (() => { try { return document.createElement('canvas').toDataURL('image/webp').startsWith('data:image/webp'); } catch { return false; } })();

/* ===== BOOT SEQUENCE ===== */
const Boot = {
  run() {
    const boot = $('#boot');
    let seen = false;
    try { seen = sessionStorage.getItem('vela-boot-seen') === '1'; } catch { /* storage blocked */ }
    if (seen) {                                               // repeat visit in this tab: skip the intro
      boot.classList.add('is-done');
      boot.style.display = 'none';
      document.body.classList.remove('is-loading');
      document.body.classList.add('ready');
      Reveal.init();
      return;
    }
    const log = $('#bootStatus'), fill = $('#bootFill'), txt = $('#bootText'), pct = $('#bootPct');
    const total = REDUCED ? 250 : 1100, start = performance.now();
    let shown = 0;
    const tick = now => {
      const p = Math.max(0, Math.min((now - start) / total, 1)), eased = 1 - Math.pow(1 - p, 2);
      const n = Math.max(0, Math.min(100, Math.round(eased * 100))), blocks = Math.max(0, Math.min(10, Math.round(n / 10)));
      fill.style.width = n + '%'; pct.textContent = n + '%';
      txt.textContent = '[' + '\u2588'.repeat(blocks) + '\u2591'.repeat(10 - blocks) + ']';
      const want = Math.floor(p * BOOT_STEPS.length * 1.0001);
      while (shown < Math.min(want + 1, BOOT_STEPS.length) && p > shown / BOOT_STEPS.length - .01) {
        log.textContent = BOOT_STEPS[shown++].replace('...','');
      }
      p < 1 ? requestAnimationFrame(tick) : this.finish();
    };
    requestAnimationFrame(tick);
  },
  finish() {
    $('#bootDone').classList.add('show');
    setTimeout(() => {
      $('#boot').classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('ready');
      try { sessionStorage.setItem('vela-boot-seen', '1'); } catch { /* storage blocked */ }
      Reveal.init();
    }, REDUCED ? 100 : 450);
  }
};

/* ===== SCROLL REVEAL ===== */
const Reveal = {
  init() {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in'); io.unobserve(e.target);
    }), { threshold: .15 });
    $$('.reveal').forEach(el => io.observe(el));
  }
};

/* ===== ACTIVITY: stop background work when the tab is hidden or the pointer is idle ===== */
const Activity = {
  hidden: document.hidden, idle: false, auto: true, timer: 0, resume: new Set(),
  get stopped() { return this.hidden || this.idle; },
  init() {
    try { this.auto = localStorage.getItem('vela-idle-pause') !== '0'; } catch { /* storage blocked */ }
    const wake = () => this.wake();
    ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(t => addEventListener(t, wake, { passive: true }));
    document.addEventListener('visibilitychange', () => {
      this.hidden = document.hidden;
      if (this.hidden) { clearTimeout(this.timer); document.body.classList.add('is-paused'); }
      else this.wake();
    });
    if (this.hidden) document.body.classList.add('is-paused');   // opened in a background tab
    this.wake();
    const btn = $('#fxToggle');
    if (btn) {
      const sync = () => {
        btn.classList.toggle('is-off', !this.auto);
        btn.setAttribute('aria-pressed', String(this.auto));
        btn.setAttribute('aria-label', this.auto ? 'Pause effects when idle: on' : 'Pause effects when idle: off');
        btn.title = this.auto ? 'Pause effects when idle: on' : 'Pause effects when idle: off';
        btn.dataset.tag = this.auto ? 'PAUSE: ON' : 'PAUSE: OFF';
        const txt = btn.querySelector('.fx-text b');
        if (txt) txt.textContent = this.auto ? 'ON' : 'OFF';
      };
      btn.addEventListener('click', () => { this.setAuto(!this.auto); sync(); });
      sync();
    }
  },
  wake() {
    if (this.hidden) return;
    const was = this.idle || document.body.classList.contains('is-paused');
    document.body.classList.remove('is-paused');
    this.idle = false;
    clearTimeout(this.timer);
    if (this.auto) this.timer = setTimeout(() => { this.idle = true; document.body.classList.add('is-paused'); }, 2500);
    if (was) this.resume.forEach(f => f());
  },
  setAuto(on) {
    this.auto = on;
    try { localStorage.setItem('vela-idle-pause', on ? '1' : '0'); } catch { /* storage blocked */ }
    this.wake();
  },
  onResume(fn) { this.resume.add(fn); }
};

/* ===== SCANNER: grain / grid / glass, driven by CSS vars ===== */
const Scanner = {
  x: innerWidth / 2, y: innerHeight / 2, cards: [], rects: null,
  init() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;   // mobile: no scanner, grain only
    this.cards = $$('.glass');
    const grain = $('.fx-grain--scan'), grid = $('.fx-grid--scan'), aura = $('.fx-aura');
    const SR = 105, SG = 125, SA = 260;                     // half-sizes, must match the CSS widths (210 / 250 / 520px)
    let tx = this.x, ty = this.y, last = 0, raf = 0;
    const place = () => {
      grain.style.transform = `translate3d(${this.x - SR}px,${this.y - SR}px,0)`;
      grid.style.transform = `translate3d(${this.x - SG}px,${this.y - SG}px,0)`;
      grid.style.backgroundPosition = `${SG - this.x}px ${SG - this.y}px`;
      aura.style.transform = `translate3d(${this.x - SA}px,${this.y - SA}px,0)`;
    };
    place();                                                // starts centred, like before
    const gap = () => Math.abs(tx - this.x) + Math.abs(ty - this.y);
    const loop = now => {
      raf = 0;
      if (Activity.stopped) return;                         // parks while hidden or idle
      const dt = Math.min(now - last, 50); last = now;
      const k = 1 - Math.exp(-dt / 150);
      const ox = this.x, oy = this.y;
      this.x += (tx - this.x) * k; this.y += (ty - this.y) * k;
      if (Math.abs(this.x - ox) + Math.abs(this.y - oy) > .02) { place(); this.glass(); }
      if (gap() > .05) raf = requestAnimationFrame(loop);   // settled: stop until the pointer moves
    };
    const start = () => {
      if (raf || Activity.stopped) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; start(); }, { passive: true });
    Activity.onResume(() => { if (gap() > .05) start(); });
    const dirty = () => { this.rects = null; };
    addEventListener('scroll', dirty, { passive: true }); addEventListener('resize', dirty);
  },
  glass() {
    if (!this.rects) this.rects = this.cards.map(c => c.getBoundingClientRect());
    this.cards.forEach((c, i) => {
      const r = this.rects[i];
      if (r.bottom < 0 || r.top > innerHeight) return;
      const dx = Math.max(r.left - this.x, 0, this.x - r.right), dy = Math.max(r.top - this.y, 0, this.y - r.bottom);
      const prox = Math.max(0, 1 - Math.hypot(dx, dy) / 170);
      c.classList.toggle('near', prox > 0);
      if (prox > 0) { c.style.setProperty('--cx', this.x - r.left + 'px'); c.style.setProperty('--cy', this.y - r.top + 'px'); c.style.setProperty('--prox', prox.toFixed(2)); }
    });
  }
};

/* ===== CURSOR: fast dot + lagging reticle ===== */
const Cursor = {
  init() {
    if (!matchMedia('(pointer:fine)').matches) return;
    const ret = $('.reticle'), dot = $('.signal'), tag = $('.reticle-tag');
    let tx = -100, ty = -100, rx = tx, ry = ty, dx = tx, dy = ty, last = 0, raf = 0;
    const gap = () => Math.abs(tx - dx) + Math.abs(ty - dy) + Math.abs(tx - rx) + Math.abs(ty - ry);
    const loop = now => {
      raf = 0;
      if (Activity.stopped) return;                         // parks while hidden or idle
      const dt = Math.min(now - last, 50); last = now;        // frame-rate independent easing
      const kDot = 1 - Math.exp(-dt / 90);                    // signal dot: still the fastest layer, but softer
      const kRet = 1 - Math.exp(-dt / 280);                   // reticle: slower, smoother (raise 180 for more lag)
      dx += (tx - dx) * kDot; dy += (ty - dy) * kDot;
      rx += (tx - rx) * kRet; ry += (ty - ry) * kRet;
      dot.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      ret.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (gap() > .1) raf = requestAnimationFrame(loop);    // settled: stop until the pointer moves
    };
    const start = () => {
      if (raf || Activity.stopped) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY; document.body.classList.add('cursor-on'); start();
    }, { passive: true });
    document.addEventListener('pointerleave', () => document.body.classList.remove('cursor-on'));
    Activity.onResume(() => { if (gap() > .1) start(); });
    // interaction states
    const setState = t => {
      const btn = t.closest('a,button,.btn'), card = t.closest('.glass'), t8 = t.closest('[data-tag]');
      ret.classList.toggle('is-btn', !!btn);
      ret.classList.toggle('is-card', !!card && !btn);
      ret.classList.toggle('is-tag', !!t8);
      if (t8) tag.textContent = t8.dataset.tag;
    };
    document.addEventListener('pointerover', e => setState(e.target));
  }
};

/* ===== PARTICLES ===== */
const Particles = {
  init() {
    const cv = $('#particles'), ctx = cv.getContext('2d');
    let w, h, ps = [], raf = 0;
    const size = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = cv.width = innerWidth * d; h = cv.height = innerHeight * d; this.d = d;
      ps = Array.from({ length: innerWidth < 700 ? 28 : 55 }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: (Math.random() * 1.3 + .3) * d,
        vy: -(Math.random() * .25 + .05) * d, vx: (Math.random() - .5) * .1 * d, a: Math.random() * .5 + .1,
        red: Math.random() < .05
      }));
    };
    size(); addEventListener('resize', size);
    const draw = () => {
      raf = 0;
      if (Activity.stopped) return;                         // parks while hidden or idle
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        ctx.fillStyle = p.red ? `rgba(255,59,78,${p.a})` : `rgba(160,205,255,${p.a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!REDUCED) raf = requestAnimationFrame(draw);
    };
    const start = () => {
      if (REDUCED || raf || Activity.stopped) return;
      raf = requestAnimationFrame(draw);
    };
    draw();                                                 // first frame draws at once
    Activity.onResume(start);
  }
};

/* ===== SYSTEM DETAILS ===== */
const System = {
  init() {
    // last update: your release date, not the visitor's
    const [y, m, d] = LAST_UPDATE.split('-').map(Number);
    $('#lastUpdate').textContent = new Date(y, m - 1, d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
    // live clock, fixed to Philippine time
    const clock = $('#clock');
    if (!clock) return;
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => { clock.textContent = fmt.format(new Date()) + ' PHT'; };
    tick(); setInterval(tick, 1000);
  }
};

   /* ===== HERO TYPING LINE ===== */
const Typer = {
  init() {
    const el = $('#typed');
      if (!el) return;
      if (REDUCED) { el.textContent = TYPED_WORDS[0]; return; }
      let w = 0, i = 0, deleting = false;
      const step = () => {
        const word = TYPED_WORDS[w];
        i += deleting ? -1 : 1;
        el.textContent = word.slice(0, i);
        let wait = deleting ? 45 : 95;
        if (!deleting && i === word.length) { deleting = true; wait = 1500; }
        else if (deleting && i === 0) { deleting = false; w = (w + 1) % TYPED_WORDS.length; wait = 400; }
        setTimeout(step, wait);
      };
    const begin = () => document.body.classList.contains('ready') ? setTimeout(step, 1200) : setTimeout(begin, 100);
begin();
  }
};

/* ===== JOURNEY LOG ===== */
const Timeline = {
  init() {
    const list = $('#journeyList'), chips = $('#chips');
    const cats = ['ALL', ...new Set(JOURNEY.map(e => e.cat))];
    chips.innerHTML = cats.map((c, i) => `<button class="chip${i ? '' : ' on'}" data-f="${c}" data-tag="OPEN">${c}</button>`).join('');
    list.innerHTML = JOURNEY.map((e, i) => `
      <li class="log reveal${e.current ? ' current' : ''}" data-cat="${e.cat}">
        <span class="node"></span>
        <div class="log-year"><b>${e.year}</b><span class="pill${e.current ? ' pill-sq' : ''}">${e.current ? 'CURRENT' : e.cat}</span><span class="label">LOG ${String(i + 1).padStart(3, '0')}</span></div>
        <article class="glass card log-card" data-tag="ANALYZE">
          <h3>${e.title}<small>${e.sub}</small></h3>
          <p>${e.desc}</p>
          <div class="tags">${e.tags.map(t => `<span class="pill">${t}</span>`).join('')}</div>
          ${e.imgs.length ? `<div class="shots">${e.imgs.map((s, n) => `<figure class="shot" data-tag="ACCESS">${s ? `<picture><source type="image/webp" srcset="${webpUrl(s)}"><img src="${s}" alt="${e.title} image ${n + 1}" loading="lazy" decoding="async"></picture>` : `<span>[IMAGE_${n + 1}]</span>`}</figure>`).join('')}</div>` : ''}
        </article>
      </li>`).join('');
    // filter: unmatched entries blur out, matched stay in focus
    chips.addEventListener('click', ev => {
      const b = ev.target.closest('.chip'); if (!b) return;
      $$('.chip', chips).forEach(c => c.classList.toggle('on', c === b));
      $$('.log', list).forEach(l => l.classList.toggle('dim', b.dataset.f !== 'ALL' && l.dataset.cat !== b.dataset.f));
    });
    // spine fills like a scanner travelling down the page
    const fill = () => {
      const r = list.getBoundingClientRect();
      list.style.setProperty('--fill', Math.max(0, Math.min(r.height, innerHeight * .55 - r.top)) + 'px');
    };
    let q = false;
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { fill(); q = false; }); } }, { passive: true });
    fill();
  }
};

/* ===== MOBILE MENU ===== */
const Menu = {
  init() {
    const btn = $('#menuBtn'), panel = $('#menuPanel');
    if (!btn || !panel) return;
    const set = open => {
      panel.classList.toggle('open', open);
      document.body.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', open);
      panel.setAttribute('aria-hidden', !open);
      if (open) $('#menuClose').focus();
    };
    btn.addEventListener('click', () => set(true));
    $('#menuClose').addEventListener('click', () => set(false));
    panel.addEventListener('click', e => { if (e.target === panel || e.target.closest('a')) set(false); });   // tapping a link or the dim area closes it
    addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width:901px)').addEventListener('change', e => { if (e.matches) set(false); });   // widening the window closes it
  }
};

/* ===== COPY BUTTONS FOR CONTACT CHANNELS ===== */
const Copy = {
  init() {
    $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'COPIED'; }
      catch { b.textContent = 'FAILED'; }
      b.classList.add('done');
      setTimeout(() => { b.textContent = 'COPY'; b.classList.remove('done'); }, 1600);
    }));
  }
};

/* ===== PROJECT GALLERY ===== */
const Gallery = {
  i: 0, lastFocus: null, name: '', items: [],
  init() {
    const modal = $('#gallery'); if (!modal) return;
    this.modal = modal; this.img = $('#galleryImg'); this.source = $('#gallerySource'); this.thumbs = $('#galleryThumbs');
    this.thumbs.addEventListener('click', e => {
      const b = e.target.closest('.gallery-thumb'); if (b) this.show(Number(b.dataset.n));
    });
    $$('[data-gallery]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); this.open(a.dataset.gallery); }));
    $('#galleryClose').addEventListener('click', () => this.close());
    $('#galleryPrev').addEventListener('click', () => this.show(this.i - 1));
    $('#galleryNext').addEventListener('click', () => this.show(this.i + 1));
    modal.addEventListener('click', e => { if (e.target === modal) this.close(); });
    addEventListener('keydown', e => {
      if (!modal.classList.contains('open') || Zoom.open) return;
      if (e.key === 'Escape') this.close();
      else if (e.key === 'ArrowLeft') this.show(this.i - 1);
      else if (e.key === 'ArrowRight') this.show(this.i + 1);
    });
  },
  open(key) {
    const gal = GALLERIES[key] || GALLERIES.sari;
    this.name = gal.name; this.items = gal.items;
    this.thumbs.innerHTML = this.items.map((g, n) =>
      `<button class="gallery-thumb" data-n="${n}" aria-label="Show ${g.title} screenshot" data-tag="OPEN"><picture><source type="image/webp" srcset="${webpUrl(g.src)}"><img src="${g.src}" alt="" loading="lazy" decoding="async"></picture></button>`).join('');
    this.modal.setAttribute('aria-label', this.name + ' screenshots');
    this.lastFocus = document.activeElement;
    this.show(0);
    this.modal.classList.add('open');
    this.modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('gallery-open');
    focusOnOpen(this.modal, $('#galleryClose'));
  },
  close() {
    this.modal.classList.remove('open');
    this.modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('gallery-open');
    if (this.lastFocus) this.lastFocus.focus();
  },
  show(n) {
    const len = this.items.length; if (!len) return;
    this.i = (n + len) % len;
    const g = this.items[this.i];
    if (this.source) this.source.srcset = webpUrl(g.src);
    this.img.src = g.src; this.img.alt = `${this.name} ${g.title} screenshot`;
    $('#galleryKicker').textContent = g.kicker;
    $('#galleryTitle').textContent = g.title;
    $('#galleryDesc').textContent = g.desc;
    $('#galleryCount').textContent = String(this.i + 1).padStart(2, '0') + ' / ' + String(len).padStart(2, '0');
    $$('.gallery-thumb', this.thumbs).forEach((t, i) => t.classList.toggle('on', i === this.i));
  }
};

/* ===== SCREENSHOT ZOOM ===== */
const Zoom = {
  open: false, s: 1, fit: 1, max: 2, tx: 0, ty: 0, iw: 1262, ih: 800, sw: 0, sh: 0,
  pointers: new Map(), drag: null, pinch: null, lastTap: 0, moved: false,
  init() {
    const ov = $('#zoom'); if (!ov) return;
    this.ov = ov; this.stage = $('#zoomStage'); this.img = $('#zoomImg');
    const frame = $('#galleryFrame'); if (!frame) return;
    this.frame = frame;
    frame.addEventListener('click', () => { if (Gallery.items.length) this.show(); });
    frame.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (Gallery.items.length) this.show(); }
    });
    $('#zoomClose').addEventListener('click', () => this.close());
    $('#zoomIn').addEventListener('click', () => this.zoomAt(0, 0, 1.4));
    $('#zoomOut').addEventListener('click', () => this.zoomAt(0, 0, 1 / 1.4));
    $('#zoomFit').addEventListener('click', () => this.reset());
    this.stage.addEventListener('wheel', e => {
      if (!this.open) return;
      e.preventDefault();
      const r = this.stage.getBoundingClientRect();
      this.zoomAt(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2, e.deltaY < 0 ? 1.16 : 1 / 1.16);
    }, { passive: false });
    this.stage.addEventListener('pointerdown', e => this.down(e));
    this.stage.addEventListener('pointermove', e => this.move(e));
    this.stage.addEventListener('pointerup', e => this.up(e));
    this.stage.addEventListener('pointercancel', e => this.up(e));
    ov.addEventListener('click', e => { if (e.target === ov) this.close(); });
    addEventListener('keydown', e => {
      if (!this.open) return;
      if (e.key === 'Escape') { e.preventDefault(); this.close(); }
    });
    addEventListener('resize', () => { if (this.open) this.layout(); });
  },
  show() {
    const g = Gallery.items[Gallery.i]; if (!g) return;
    this.lastFocus = document.activeElement === document.body ? this.frame : document.activeElement;
    const title = `${Gallery.name} — ${g.title}`;
    this.img.alt = `${title} screenshot, full screen`;
    $('#zoomTitle').textContent = title;
    this.img.onload = () => { if (this.open) this.layout(); };
    this.img.src = WEBP ? webpUrl(g.src) : g.src;
    this.ov.classList.add('open');
    this.ov.setAttribute('aria-hidden', 'false');
    this.open = true;
    this.layout();
    focusOnOpen(this.ov, $('#zoomClose'));
  },
  layout() {
    const r = this.stage.getBoundingClientRect();
    if (!r.width || !r.height) return;
    this.sw = r.width; this.sh = r.height;
    this.iw = this.img.naturalWidth || 1262;
    this.ih = this.img.naturalHeight || 800;
    const pad = 12;
    this.fit = Math.min((this.sw - pad * 2) / this.iw, (this.sh - pad * 2) / this.ih);
    this.max = Math.max(1.6, this.fit * 6);
    const readable = (this.sw * 2.8) / this.iw;
    this.s = this.sw <= 700 ? Math.min(this.max, Math.max(this.fit, readable)) : this.fit;
    this.tx = 0; this.ty = 0;
    this.clamp(); this.apply();
  },
  clamp() {
    this.s = Math.min(this.max, Math.max(this.fit, this.s));
    const mx = Math.max(0, (this.iw * this.s - this.sw) / 2);
    const my = Math.max(0, (this.ih * this.s - this.sh) / 2);
    this.tx = Math.min(mx, Math.max(-mx, this.tx));
    this.ty = Math.min(my, Math.max(-my, this.ty));
  },
  apply() {
    this.img.style.transform = `translate(-50%,-50%) translate(${this.tx}px,${this.ty}px) scale(${this.s})`;
  },
  reset() { this.s = this.fit; this.tx = 0; this.ty = 0; this.apply(); },
  zoomAt(cx, cy, factor) {
    const next = Math.min(this.max, Math.max(this.fit, this.s * factor));
    if (next === this.s) return;
    const k = next / this.s;
    this.tx = cx - (cx - this.tx) * k;
    this.ty = cy - (cy - this.ty) * k;
    this.s = next;
    this.clamp(); this.apply();
  },
  down(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try { this.stage.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.moved = false;
    if (this.pointers.size === 1) {
      this.drag = { x: e.clientX, y: e.clientY, tx: this.tx, ty: this.ty };
      this.pinch = null;
      this.stage.classList.add('dragging');
    } else if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      this.drag = null;
      this.moved = true;
    }
  },
  move(e) {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const pts = [...this.pointers.values()];
    if (pts.length === 1 && this.drag) {
      const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
      if (!this.moved && Math.abs(dx) + Math.abs(dy) < 7) return;
      this.moved = true;
      this.tx = this.drag.tx + dx; this.ty = this.drag.ty + dy;
      this.clamp(); this.apply();
    } else if (pts.length === 2 && this.pinch) {
      const [a, b] = pts;
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
      const factor = d / this.pinch.d;
      this.tx += mx - this.pinch.mx;
      this.ty += my - this.pinch.my;
      this.pinch = { d, mx, my };
      const r = this.stage.getBoundingClientRect();
      this.zoomAt(mx - r.left - r.width / 2, my - r.top - r.height / 2, factor);
    }
  },
  up(e) {
    if (!this.pointers.has(e.pointerId)) return;
    this.pointers.delete(e.pointerId);
    if (this.pointers.size === 1) {
      const p = [...this.pointers.values()][0];
      this.drag = { x: p.x, y: p.y, tx: this.tx, ty: this.ty };
      this.pinch = null;
      return;
    }
    if (this.pointers.size) return;
    this.stage.classList.remove('dragging');
    const wasTap = !this.moved;
    this.drag = null; this.pinch = null;
    if (!wasTap) return;
    const now = Date.now();
    if (now - this.lastTap > 340) { this.lastTap = now; return; }
    this.lastTap = 0;
    const r = this.stage.getBoundingClientRect();
    const cx = e.clientX - r.left - r.width / 2, cy = e.clientY - r.top - r.height / 2;
    const big = Math.min(this.max, Math.max(this.fit * 1.8, (this.sw * 2.8) / this.iw));
    if (this.s < big * 0.85) this.zoomAt(cx, cy, big / this.s);
    else this.reset();
  },
  close() {
    if (!this.open) return;
    this.open = false;
    this.ov.classList.remove('open');
    this.ov.setAttribute('aria-hidden', 'true');
    this.pointers.clear(); this.drag = null; this.pinch = null;
    this.stage.classList.remove('dragging');
    (this.lastFocus || this.frame).focus();
  }
};

/* ===== GITHUB CONTRIBUTIONS ===== */
const Contrib = {
  init() {
    const grid = $('#contribGrid'), months = $('#contribMonths'), totalEl = $('#contribTotal'), statsEl = $('#contribStats');
    if (!grid) return;
    const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    const fail = () => {
      totalEl.innerHTML = '<b>&mdash;</b><span>contributions in the last year</span>';
      statsEl.textContent = 'Contribution data is not available right now.';
      grid.innerHTML = ''; months.innerHTML = '';
    };
    const render = data => {
      const days = ((data && data.days) || []).slice().sort((a, b) => a.d.localeCompare(b.d));
      if (!days.length) return fail();
      const total = data.total != null ? data.total : days.reduce((s, x) => s + x.c, 0);
      const active = data.activeDays != null ? data.activeDays : days.filter(x => x.c > 0).length;
      let best = 0, run = 0, prev = null;
      for (const x of days) {
        const t = Date.parse(x.d + 'T00:00:00Z');
        if (x.c > 0) { run = (prev !== null && t - prev === 86400000) ? run + 1 : 1; if (run > best) best = run; }
        else run = 0;
        prev = t;
      }
      const weeks = Math.max(data.weeks || 0, ...days.map(x => x.w + 1));
      grid.innerHTML = days.map(x => {
        const label = new Date(x.d + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
        return `<i data-l="${x.l}" style="grid-row:${x.r + 1};grid-column:${x.w + 1}" title="${x.c} contribution${x.c === 1 ? '' : 's'} on ${label}"></i>`;
      }).join('');
      const firstOfMonth = new Map();
      for (const x of days) { const m = x.d.slice(0, 7); if (!firstOfMonth.has(m)) firstOfMonth.set(m, x); }
      const labels = [...firstOfMonth.values()].map(x => ({ w: x.w, name: MONTHS[Number(x.d.slice(5, 7)) - 1] }));
      const kept = labels.filter((l, i) => i === labels.length - 1 || labels[i + 1].w - l.w >= 3);
      months.style.width = (weeks * 14 - 3) + 'px';
      months.innerHTML = kept.map(l => `<span style="left:${l.w * 14}px">${l.name}</span>`).join('');
      totalEl.innerHTML = `<b>${total}</b><span>contribution${total === 1 ? '' : 's'} in the last year</span>`;
      statsEl.textContent = `${active} active day${active === 1 ? '' : 's'} \u00b7 longest streak ${best} day${best === 1 ? '' : 's'}`;
      grid.setAttribute('aria-label', `GitHub contributions for the last year: ${total} contributions, ${active} active days, longest streak ${best} days.`);
      const sc = grid.closest('.contrib-scroll');
      if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = sc.scrollWidth;   // phones: start at the latest weeks
    };
    const get = url => fetch(url, { headers: { accept: 'application/json' } }).then(r => { if (!r.ok) throw new Error(url); return r.json(); });
    get('/api/contributions').catch(() => get('/data/contributions.json')).then(render).catch(fail);
  }
};

/* ===== START ===== */
Activity.init(); Timeline.init(); System.init(); Scanner.init(); Cursor.init(); Particles.init(); Typer.init(); Menu.init(); Copy.init(); Gallery.init(); Zoom.init(); Contrib.init(); Boot.run();