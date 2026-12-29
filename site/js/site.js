/* ==========================================================================
   Greencastle Life — core: scroll, motion system, navigation, global UI
   GSAP + ScrollTrigger + Lenis. One shared easing curve throughout:
   cubic-bezier(0.22, 1, 0.36, 1)  (CSS: var(--ease) · GSAP: 'expo.out')
   ========================================================================== */
(function () {
  'use strict';
  var G = window.GCL, CONFIG = G.CONFIG, COPY = G.COPY;
  var doc = document, html = doc.documentElement;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var mm = function (q) { return window.matchMedia(q).matches; };

  var RM = mm('(prefers-reduced-motion: reduce)');
  var FINE = mm('(hover: hover) and (pointer: fine)');
  var EASE = 'expo.out';
  var env = G.env = { RM: RM, FINE: FINE, phone: function () { return mm('(max-width: 900px) and (orientation: portrait)'); } };
  if (RM) html.classList.add('rm');

  var clamp = function (v, a, b) { return Math.min(b === undefined ? 1 : b, Math.max(a === undefined ? 0 : a, v)); };
  var smooth = function (t) { t = clamp(t); return t * t * (3 - 2 * t); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var tpl = function (id) { var t = doc.getElementById(id); return t ? t.innerHTML : ''; };
  var ARR = tpl('svg-arr');

  /* ---------------------------------------------------------- analytics */
  /* One helper for every analytics event. Connect a provider here. */
  function track(name, props) {
    var ev = Object.assign({ event: name, ts: new Date().toISOString() }, props || {});
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(ev);
    if (CONFIG.DEV_MODE && window.console) console.debug('[Greencastle] track', name, props || {});
  }

  /* ------------------------------------------------- outbound functions */
  /**
   * submitIntake(payload)
   * The single place the Begin intake is delivered. Connect CONFIG.INTAKE_ENDPOINT
   * to email delivery and a database. Resolves { ok: true } on success, rejects on failure.
   */
  window.submitIntake = function submitIntake(payload) {
    if (CONFIG.INTAKE_ENDPOINT) {
      return fetch(CONFIG.INTAKE_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { if (!r.ok) throw new Error('Intake failed with status ' + r.status); return { ok: true }; });
    }
    /* DEVELOPMENT ONLY. Nothing is sent. The payload is logged and the confirmation is shown,
       labelled as a preview, so the flow can be reviewed before the endpoint exists.
       With CONFIG.DEV_MODE false this branch is skipped and the visitor sees a real failure. */
    if (CONFIG.DEV_MODE) {
      console.info('[Greencastle] submitIntake is not connected. Payload (not sent):', payload);
      return new Promise(function (res) { setTimeout(function () { res({ ok: true, dev: true }); }, 1100); });
    }
    return Promise.reject(new Error('submitIntake is not connected'));
  };
  /** subscribeNewsletter(email) — same contract as submitIntake. */
  window.subscribeNewsletter = function subscribeNewsletter(email) {
    if (CONFIG.NEWSLETTER_ENDPOINT) {
      return fetch(CONFIG.NEWSLETTER_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify({ email: email }) })
        .then(function (r) { if (!r.ok) throw new Error('Subscribe failed with status ' + r.status); return { ok: true }; });
    }
    if (CONFIG.DEV_MODE) { /* DEVELOPMENT ONLY: logged, not sent. */
      console.info('[Greencastle] subscribeNewsletter is not connected. Email (not sent):', email);
      return new Promise(function (res) { setTimeout(function () { res({ ok: true, dev: true }); }, 600); });
    }
    return Promise.reject(new Error('subscribeNewsletter is not connected'));
  };

  /* ------------------------------------------------------ html helpers */
  /* Headline: array of lines; *word* marks the one italic accent word. */
  function hl(lines, tag, cls, attrs) {
    var n = lines.length;
    var inner = lines.map(function (l, i) {
      var t = esc(l).replace(/\*([^*]+)\*/, '<em style="--n:' + n + '">$1</em>');
      return '<span class="ln"><span class="ln-i" style="--i:' + i + '">' + t + '</span></span>';
    }).join('');
    var manual = attrs && attrs.indexOf('data-nr') > -1; /* data-nr: revealed by its parent, not by the observer */
    return '<' + tag + ' class="hl ' + (cls || 'h-sec') + '"' + (manual ? '' : ' data-r="lines"') + ' ' + (attrs || '') + '>' + inner + '</' + tag + '>';
  }
  function inlineEm(s) { return esc(s).replace(/\*([^*]+)\*/, '<em>$1</em>'); }
  function label(pair, attrs) { return '<p class="label" data-r ' + (attrs || '') + '><span>' + esc(pair[0]) + '</span> — ' + esc(pair[1]) + '</p>'; }
  function btn(text, href, cls, attrs) { return '<a class="btn ' + (cls || '') + '" href="' + href + '" data-mag ' + (attrs || '') + '><span>' + esc(text) + '</span>' + ARR + '</a>'; }
  function tlink(text, href, attrs) { return '<a class="tlink" href="' + href + '" ' + (attrs || '') + '><span>' + esc(text) + '</span>' + ARR + '</a>'; }
  function video(src, cls, attrs) {
    if (!src || RM) return '';
    return '<video class="' + (cls || '') + '" muted loop playsinline preload="none" data-src="' + src + '" aria-hidden="true" tabindex="-1" disablepictureinpicture ' + (attrs || '') + '></video>';
  }
  /* Section shell. Sections are transparent: the page color lives on <body>
     (see initBlend), and data-tone only tells a section which text colors to use. */
  function sec(o, inner) {
    return '<section class="sec ' + (o.cls || '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + ' data-tone="' + (o.tone || 'light') + '"' + (o.surface ? ' data-surface="' + o.surface + '"' : '') + (o.attrs ? ' ' + o.attrs : '') +
      (o.label ? ' aria-label="' + esc(o.label) + '"' : '') + '><div class="sec-in">' + inner + '</div></section>';
  }
  G.h = { hl: hl, label: label, btn: btn, tlink: tlink, video: video, sec: sec, esc: esc, inlineEm: inlineEm, ARR: ARR, tpl: tpl };
  G.u = { $: $, $$: $$, clamp: clamp, smooth: smooth, track: track };

  /* ------------------------------------------------------------ scroll */
  var lenis = null, glide = null;
  function initScroll() {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.defaults({ ease: EASE, duration: 1 });
    /* The page scrolls natively. The browser moves the page on its own thread at the display's full rate,
       so scrolling stays fluid even while a section is animating; scroll-linked motion is eased in the ticker instead. */
    gsap.ticker.lagSmoothing(0);
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (ev) { window.addEventListener(ev, function () { if (glide) { glide.kill(); glide = null; } }, { passive: true }); });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', debounce(function () { onScroll(); }, 150));
  }
  function scrollY() { return window.pageYOffset || html.scrollTop || 0; }
  function scrollToY(y, o) {
    o = o || {};
    if (typeof y !== 'number') y = topOf(y);
    y = Math.max(0, Math.min(y, Math.max(0, html.scrollHeight - window.innerHeight)));
    if (glide) { glide.kill(); glide = null; }
    if (o.immediate || RM) { window.scrollTo(0, y); ScrollTrigger.update(); onScroll(); return; }
    var from = { y: scrollY() };
    glide = gsap.to(from, { y: y, duration: o.duration || 1, ease: 'power3.inOut', overwrite: true, onUpdate: function () { window.scrollTo(0, from.y); }, onComplete: function () { glide = null; } });
  }
  function topOf(el) { return el.getBoundingClientRect().top + scrollY(); }
  var locks = 0;
  function lock(on) {
    locks = Math.max(0, locks + (on ? 1 : -1));
    if (lenis) { if (locks) lenis.stop(); else lenis.start(); }
    html.style.overflow = locks ? 'hidden' : '';
  }
  function debounce(fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; }
  G.scroll = { to: scrollToY, y: scrollY, topOf: topOf, lock: lock, lenis: function () { return lenis; } };

  /* --------------------------------------------- reveals and lazy media */
  var ready = false, queued = [];
  var revealIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      revealIO.unobserve(e.target);
      var list = e.target._rv ? e.target._rv.splice(0) : [];
      if (e.target.hasAttribute('data-r') || !list.length) list.push(e.target);
      list.forEach(function (el) { if (ready) el.classList.add('in'); else queued.push(el); });
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  /* anything in a page's opening screen reveals as soon as it is on screen at all */
  var heroIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (!e.isIntersecting) return; heroIO.unobserve(e.target); if (ready) e.target.classList.add('in'); else queued.push(e.target); });
  }, { threshold: 0 });
  function setReady() { ready = true; queued.splice(0).forEach(function (el) { el.classList.add('in'); }); }

  var videoIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var v = e.target; v._vis = e.isIntersecting;
      if (e.isIntersecting) { if (!v.hasAttribute('data-manual')) playVideo(v); }
      else v.pause();
    });
  }, { rootMargin: '160px 0px' });
  function playVideo(v) {
    if (RM) return;
    if (!v.getAttribute('src') && v.dataset.src) {
      v.src = v.dataset.src;
      v.addEventListener('playing', function () { v.classList.add('is-playing'); }, { once: true });
    }
    var p = v.play(); if (p && p.catch) p.catch(function () {});
  }
  G.media = { play: playVideo };

  function observeReveal(el) {
    /* elements revealed by their own clip-path are watched through their parent,
       because a fully clipped element reports no intersection */
    if (el.matches('.arch, .band, .wide-media')) { var p = el.parentNode; (p._rv = p._rv || []).push(el); revealIO.observe(p); }
    else if (el.closest('.walk-hero, .phero, .lhero, .nf')) heroIO.observe(el);
    else revealIO.observe(el);
  }
  function initCommon(root) {
    $$('[data-r]', root).forEach(observeReveal);
    $$('video[data-src]', root).forEach(function (v) { videoIO.observe(v); });
    $$('.mark-draw[data-r]', root).forEach(function (el) { revealIO.observe(el); });
    if (RM) return;
    /* gentle parallax on large imagery only: media moves about 12% slower than content */
    $$('.par', root).forEach(function (el) {
      gsap.fromTo(el, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    /* gold hairlines that draw with scroll */
    $$('[data-draw]', root).forEach(function (el) {
      gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: el.parentNode, start: 'top 72%', end: 'bottom 62%', scrub: 0.8 } });
    });
  }

  /* -------------------------------------------- seamless section blending
     There are no section edges. One fixed backdrop carries the page color, interpolated from
     scroll position between neighbouring sections, so cream to forest reads as light changing.
     A section built on a full-bleed picture (data-media) does not change the page color at all:
     the page takes the color of the next plain section and the picture's edges dissolve into it.
     Only where plain sections flip between light and dark does content cross-fade. */
  var RGB = { 'light': [245, 243, 235], 'light:stone': [232, 228, 216], 'dark': [15, 59, 46], 'dark:deep': [10, 42, 33], 'dark:zeal': [14, 14, 15], 'dark:zeal-flat': [20, 20, 21], 'dark:zeal-char': [30, 31, 33], 'dark:zeal-bronze': [36, 30, 22], 'dark:zeal-green': [17, 27, 23] };
  function toneKey(s) { return s.dataset.tone + (s.dataset.surface ? ':' + s.dataset.surface : ''); }
  function initBlend(root) {
    var foot = $('#foot'), bd = $('#backdrop'), body = doc.body, i;
    var secs = $$(':scope > .sec', root).concat([foot]);
    var ins = secs.map(function (s) { return $(':scope > .sec-in', s); });
    var media = secs.map(function (s) { return s.hasAttribute('data-media'); });
    var cols = secs.map(function (s) { return RGB[toneKey(s)] || RGB.light; });
    for (i = secs.length - 2; i >= 0; i--) if (media[i]) cols[i] = cols[i + 1];
    var dark = cols.map(function (c) { return c[0] < 128; });
    var flips = secs.map(function (s, k) { return k > 0 && dark[k] !== dark[k - 1]; });
    var edges = $$('.edge', root);
    var ps = secs.map(function () { return 0; }), last = '', lastBody = '';
    var css = function (c) { return 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'; };
    ins.forEach(function (el) { if (el) { el.style.opacity = ''; el.style.willChange = ''; el._o = 1; } });
    function paint() {
      var k = 0, n;
      for (n = 1; n < secs.length; n++) if (ps[n] > 0) k = n;
      var c = cols[k], t = k ? ps[k] : 1, f = k ? cols[k - 1] : c;
      var e = t * t * (3 - 2 * t);
      var col = css([Math.round(f[0] + (c[0] - f[0]) * e), Math.round(f[1] + (c[1] - f[1]) * e), Math.round(f[2] + (c[2] - f[2]) * e)]);
      if (col !== last) {
        last = col; bd.style.backgroundColor = col;
        /* the melt at the top and bottom of a picture is painted in the page colour itself, written out in full
           (not inherited through currentColor, which some browsers do not repaint on an already-drawn layer) */
        var rgb = col.slice(4, -1), g0 = 'rgba(' + rgb + ',0)', g1 = 'rgba(' + rgb + ',0.5)';
        for (n = 0; n < edges.length; n++) edges[n].style.backgroundImage = 'linear-gradient(' + (edges[n].classList.contains('edge-t') ? '0deg' : '180deg') + ',' + g0 + ' 0%,' + g1 + ' 52%,' + col + ' 96%)';
      }
      /* the document's own background only changes once per transition (cheap, and it is what assistive tools read) */
      var settled = css(t < 0.5 ? f : c);
      if (settled !== lastBody) { lastBody = settled; body.style.backgroundColor = settled; }
      for (n = 0; n < secs.length; n++) {
        if (!ins[n] || media[n]) continue;
        var o = 1;
        if (flips[n]) o = Math.min(o, clamp((ps[n] - 0.5) / 0.5));
        if (flips[n + 1]) o = Math.min(o, 1 - clamp(ps[n + 1] / 0.5));
        o = Math.round(o * 1000) / 1000;
        if (ins[n]._o !== o) { ins[n]._o = o; ins[n].style.opacity = o === 1 ? '' : o; ins[n].style.willChange = o === 1 ? '' : 'opacity'; }
      }
    }
    secs.forEach(function (s, i) {
      if (!i) return;
      /* the fade into this section waits until the one above has had the screen to itself, however short it is */
      var startPct = function () { var ph = secs[i - 1].offsetHeight / window.innerHeight * 100; return Math.min(s === foot ? 58 : 72, Math.max(22, ph - 2)); };
      ScrollTrigger.create({ trigger: s, start: function () { return 'top ' + startPct() + '%'; },
        end: function () {
          /* the blend must always be able to finish: if the page ends before this section can travel far enough up the screen, finish at the very bottom instead */
          var pct = Math.max(4, Math.min(30, startPct() - 22)), need = topOf(s) - window.innerHeight * pct / 100;
          var max = Math.max(0, doc.documentElement.scrollHeight - window.innerHeight);
          return (s.offsetHeight < window.innerHeight * 0.55 || need > max - 4) ? 'bottom bottom' : 'top ' + pct + '%';
        },
        onUpdate: function (self) { ps[i] = self.progress; paint(); }, onRefresh: function (self) { ps[i] = self.progress; paint(); } });
    });
    paint();
  }

  /* -------------------------------------------------- header, progress */
  var hdr, prog, progFill, pill, zealPage = false, lastY = 0, solidAt = 0, heroLight = false, pillBlock = 0, overlayOpen = false;
  function setHeaderForPage(root) {
    var first = $(':scope > .sec', root);
    heroLight = !first || first.dataset.tone === 'light';
    hdr.classList.toggle('is-light', heroLight);
    zealPage = !!first && (first.dataset.surface || '').indexOf('zeal') === 0;
    hdr.classList.toggle('is-zeal', zealPage);
    hdr.classList.remove('is-hidden', 'is-solid');
    measureHeader(root);
  }
  function measureHeader(root) {
    root = root || $('#app');
    if (heroLight) { solidAt = 24; return; }
    if (zealPage) { solidAt = window.innerHeight * 0.5; return; }
    var firstLight = $(':scope > .sec[data-tone="light"]', root) || $('#foot');
    solidAt = Math.max(0, topOf(firstLight) - 90);
  }
  function onScroll() {
    if (!hdr) return;
    var y = scrollY(), max = Math.max(1, html.scrollHeight - window.innerHeight), dy = y - lastY;
    hdr.classList.toggle('is-solid', y > solidAt);
    if (Math.abs(dy) > 4) { hdr.classList.toggle('is-hidden', dy > 0 && y > 140); lastY = y; }
    var tools = $('.tools'); if (tools) tools.classList.toggle('is-down', !hdr.classList.contains('is-hidden') && y > 140);
    progFill.style.transform = 'scaleY(' + clamp(y / max).toFixed(4) + ')';
    prog.classList.toggle('is-on', y > window.innerHeight * 0.6);
    updatePill();
  }
  function updatePill() {
    pill.classList.toggle('is-on', scrollY() > window.innerHeight * 0.9 && !pillBlock && !overlayOpen);
  }
  var pillIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target._in = e.isIntersecting; });
    pillBlock = $$('[data-nopill], #foot').filter(function (el) { return el._in; }).length;
    updatePill();
  }, { threshold: 0.12 });

  /* ---------------------------------------------------- custom cursor */
  function initCursor() {
    if (!FINE || RM) return;
    var c = $('#cursor'), lab = $('.cursor-label', c), x = -100, y = -100, cx = x, cy = y, mags = [];
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      x = e.clientX; y = e.clientY; c.classList.add('is-on');
    }, { passive: true });
    doc.addEventListener('mouseleave', function () { c.classList.remove('is-on'); });
    doc.addEventListener('mousedown', function () { c.classList.add('is-down'); });
    doc.addEventListener('mouseup', function () { c.classList.remove('is-down'); });
    doc.addEventListener('mouseover', function (e) {
      var t = e.target, m = t.closest && t.closest('[data-cursor]');
      var l = t.closest && t.closest('a, button, [role="button"], input, textarea, label, summary');
      c.classList.toggle('is-media', !!m);
      c.classList.toggle('is-link', !m && !!l);
      if (m) lab.textContent = m.getAttribute('data-cursor');
    });
    gsap.ticker.add(function () {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      c.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    });
    /* buttons and arrows are gently magnetic within about 40px */
    function magnet(px, py) {
      mags = $$('[data-mag]');
      for (var i = 0; i < mags.length; i++) {
        var el = mags[i], r = el.getBoundingClientRect();
        if (!r.width || r.bottom < -60 || r.top > window.innerHeight + 60) continue;
        var mx = r.left + r.width / 2, my = r.top + r.height / 2;
        var dx = px - mx, dy = py - my;
        var inside = Math.abs(dx) < r.width / 2 + 40 && Math.abs(dy) < r.height / 2 + 40;
        if (!el._q) el._q = { x: gsap.quickTo(el, 'x', { duration: 0.5, ease: EASE }), y: gsap.quickTo(el, 'y', { duration: 0.5, ease: EASE }) };
        if (inside) { el._q.x(dx * 0.18); el._q.y(dy * 0.28); el._m = true; }
        else if (el._m) { el._q.x(0); el._q.y(0); el._m = false; }
      }
    }
  }

  /* ---------------------------------------------------------------- menu */
  var menu, menuBtn, lastFocus = null;
  function openMenu() {
    if (menu.classList.contains('is-open')) return;
    lastFocus = doc.activeElement;
    menu.classList.add('is-open'); menuBtn.setAttribute('aria-expanded', 'true');
    overlayOpen = true; updatePill(); lock(true);
    setTimeout(function () { $('#menuClose').focus(); }, 60);
  }
  function closeMenu(restore) {
    if (!menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false');
    overlayOpen = false; updatePill(); lock(false);
    if (restore && lastFocus) lastFocus.focus();
  }
  function trapFocus(container, e) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input:not([disabled]), textarea, [tabindex]:not([tabindex="-1"])', container).filter(function (el) { return el.offsetParent !== null || el === doc.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!container.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
  }
  G.trapFocus = trapFocus;
  function initMenu() {
    menu = $('#menu'); menuBtn = $('#menuBtn');
    menuBtn.addEventListener('click', openMenu);
    $('#menuClose').addEventListener('click', function () { closeMenu(true); });
    menu.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(true); trapFocus(menu, e); });
    var media = $('.menu-media', menu), cache = {};
    $$('[data-preview]', menu).forEach(function (a) {
      var show = function () {
        var name = a.dataset.preview, img = cache[name];
        if (!img) { img = cache[name] = new Image(); img.alt = ''; img.decoding = 'async'; img.src = 'assets/img/' + name + '.webp'; media.appendChild(img); }
        requestAnimationFrame(function () { $$('img', media).forEach(function (i) { i.classList.toggle('on', i === img); }); });
      };
      a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
    });
    $('.menu-list', menu).addEventListener('mouseleave', function () { $$('img', media).forEach(function (i) { i.classList.toggle('on', i.hasAttribute('data-default')); }); });
  }

  /* -------------------------------------------------- page transitions */
  var veil;
  function veilCover(x, y) {
    return new Promise(function (res) {
      var W = window.innerWidth, H = window.innerHeight, o = { t: 0 };
      veil.style.opacity = ''; veil.classList.add('is-on');
      if (RM) { gsap.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'none', onComplete: res }); return; }
      gsap.to(o, { t: 1, duration: 0.5, ease: 'power3.inOut', onComplete: res, onUpdate: function () {
        var k = 1 - o.t, rad = 60 * (1 - Math.pow(o.t, 4));
        veil.style.clipPath = 'inset(' + (y * k).toFixed(1) + 'px ' + ((W - x) * k).toFixed(1) + 'px ' + ((H - y) * k).toFixed(1) + 'px ' + (x * k).toFixed(1) + 'px round ' + rad.toFixed(2) + 'vmax ' + rad.toFixed(2) + 'vmax 0 0)';
      } });
    });
  }
  function veilOpen() {
    return new Promise(function (res) {
      var done = function () { veil.classList.remove('is-on'); veil.style.clipPath = ''; veil.style.opacity = ''; res(); };
      if (RM) { gsap.to(veil, { opacity: 0, duration: 0.3, ease: 'none', onComplete: done }); return; }
      var W = window.innerWidth, H = window.innerHeight, cx = W / 2, o = { t: 0 };
      gsap.to(o, { t: 1, duration: 0.75, ease: 'power3.inOut', onComplete: done, onUpdate: function () {
        /* an arch-shaped doorway opens in the forest veil, onto the new page */
        var r = o.t * W * 0.64, s = o.t * H * 1.14, top = H - s, pts = [], n = 22, i, a;
        pts.push((cx - r).toFixed(1) + 'px ' + H + 'px', (cx - r).toFixed(1) + 'px ' + top.toFixed(1) + 'px');
        for (i = 1; i < n; i++) { a = Math.PI - (Math.PI * i) / n; pts.push((cx + Math.cos(a) * r).toFixed(1) + 'px ' + (top - Math.sin(a) * r).toFixed(1) + 'px'); }
        pts.push((cx + r).toFixed(1) + 'px ' + top.toFixed(1) + 'px', (cx + r).toFixed(1) + 'px ' + H + 'px', (cx - r).toFixed(1) + 'px ' + H + 'px');
        veil.style.clipPath = 'polygon(evenodd, 0px 0px, ' + W + 'px 0px, ' + W + 'px ' + H + 'px, 0px ' + H + 'px, 0px 0px, ' + pts.join(', ') + ', 0px 0px)';
      } });
    });
  }

  /* ------------------------------------------------------------- router */
  var app, current = null, busy = false, pending = null, scrollMem = {}, disposers = [];
  /* the intake has two addresses: #begin (a lifestyle inquiry) and #zeal-invitation (the ZEAL membership request) */
  function isIntake(r) { return r === 'begin' || r === 'zeal-invitation'; }
  function routeFromHash() { var h = (location.hash || '').replace(/^#\/?/, ''); return h || 'home'; }
  function setMeta(p) {
    doc.title = p.title;
    var url = CONFIG.SITE_URL + (p.path || '/');
    var set = function (sel, attr, v) { var el = $(sel); if (el) el.setAttribute(attr, v); };
    set('meta[name="description"]', 'content', p.desc);
    set('link[rel="canonical"]', 'href', url);
    set('meta[property="og:title"]', 'content', p.title); set('meta[property="og:description"]', 'content', p.desc); set('meta[property="og:url"]', 'content', url);
    set('meta[name="twitter:title"]', 'content', p.title); set('meta[name="twitter:description"]', 'content', p.desc);
    set('meta[name="robots"]', 'content', p.noindex ? 'noindex' : 'index,follow');
  }
  function cleanup() {
    disposers.splice(0).forEach(function (fn) { try { fn(); } catch (e) {} });
    ScrollTrigger.getAll().forEach(function (t) { t.kill(); });
    $$('[data-nopill]').forEach(function (el) { pillIO.unobserve(el); });
    $('#peek').classList.remove('is-on');
  }
  G.onDispose = function (fn) { disposers.push(fn); };

  function render(route, o) {
    o = o || {};
    if (route === 'membership') { route = 'zeal'; history.replaceState({ r: 'zeal' }, '', '#zeal'); } /* the old address */
    var page = G.pages.resolve(route);
    cleanup();
    app.innerHTML = page.html;
    current = route;
    setMeta(page);
    $$('.hdr-nav a, .menu-list a').forEach(function (a) {
      var on = a.getAttribute('href') === '#' + route && !a.dataset.goto;
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0); if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    setHeaderForPage(app);
    initCommon(app);
    if (page.init) page.init(app);
    initBlend(app);
    $$('[data-nopill]', app).forEach(function (el) { pillIO.observe(el); });
    ScrollTrigger.refresh();
    measureHeader(app);
    var y = 0;
    if (o.goto) { var t = doc.getElementById(o.goto); if (t) y = topOf(t) + (t.dataset.gotoOffset ? window.innerHeight * parseFloat(t.dataset.gotoOffset) : 0); }
    else if (o.restore && scrollMem[route]) y = scrollMem[route];
    if (y) scrollToY(y, { immediate: true });
    lastY = y; onScroll();
    if (G.pageSync) G.pageSync(true);
    if (!o.initial) {
      var m = $('#main'); m.focus({ preventScroll: true });
      $('#live').textContent = page.title;
    }
    track('page_view', { route: route, path: page.path });
  }

  var supportsVT = typeof doc.startViewTransition === 'function';
  function navigate(route, o) {
    o = o || {};
    if (busy) return;
    if (route === current) {
      if (o.goto) { var t = doc.getElementById(o.goto); if (t) scrollToY(topOf(t) + (t.dataset.gotoOffset ? window.innerHeight * parseFloat(t.dataset.gotoOffset) : 0), { duration: 1.8 }); }
      else scrollToY(0, { duration: 1.4 });
      return;
    }
    busy = true; pending = route;
    if (current) scrollMem[current] = scrollY();
    if (!o.noPush) history.pushState({ r: route }, '', route === 'home' ? location.pathname + location.search : '#' + route);
    var finish = function () { busy = false; pending = null; var r = routeFromHash(); if (!isIntake(r) && r !== current) onPop(); };
    var shared = o.shared && !RM ? o.shared : null;

    if (shared && supportsVT) {
      /* shared-element transition: the clicked image grows into the next page's hero */
      shared.style.viewTransitionName = 'world-hero';
      var vt = doc.startViewTransition(function () {
        shared.style.viewTransitionName = '';
        render(route, o);
        var target = o.back ? $(o.sharedTarget) : $('[data-hero-media]');
        if (target) { target.style.viewTransitionName = 'world-hero'; vt._t = target; }
      });
      vt.finished.then(function () { if (vt._t) vt._t.style.viewTransitionName = ''; finish(); }, function () { if (vt._t) vt._t.style.viewTransitionName = ''; finish(); });
      return;
    }
    if (shared) {
      /* GSAP fallback for browsers without the View Transitions API */
      var r = shared.getBoundingClientRect(), W = window.innerWidth, H = window.innerHeight;
      var img = $('img', shared), clone = doc.createElement('div');
      clone.className = 'shared'; clone.innerHTML = '<img src="' + (img ? img.currentSrc || img.src : '') + '" alt="">';
      var rad = r.width / 2, st = { t: 0 };
      var apply = function () {
        var k = 1 - st.t;
        clone.style.clipPath = 'inset(' + (r.top * k).toFixed(1) + 'px ' + ((W - r.right) * k).toFixed(1) + 'px ' + ((H - r.bottom) * k).toFixed(1) + 'px ' + (r.left * k).toFixed(1) + 'px round ' + (rad * k).toFixed(1) + 'px ' + (rad * k).toFixed(1) + 'px 0 0)';
      };
      apply(); doc.body.appendChild(clone);
      gsap.fromTo(clone, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' });
      gsap.to(st, { t: 1, duration: 0.9, ease: 'expo.inOut', onUpdate: apply, onComplete: function () {
        render(route, o);
        gsap.to(clone, { opacity: 0, duration: 0.6, ease: 'none', delay: 0.1, onComplete: function () { clone.remove(); finish(); } });
      } });
      return;
    }
    if (o.zoom && !RM) {
      /* walking through one of the courtyard arches: the scene pushes in to that room, then the world opens */
      var z = o.zoom;
      veil.style.clipPath = 'none'; veil.classList.add('is-on');
      gsap.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.45, delay: 0.45, ease: 'power1.in' });
      gsap.to(z.fade, { opacity: 0, duration: 0.3, ease: 'none' });
      gsap.to(z.el, { scale: 3.4, transformOrigin: z.x + 'px ' + z.y + 'px', duration: 0.95, ease: 'power3.in', onComplete: function () {
        render(route, o);
        requestAnimationFrame(function () { requestAnimationFrame(function () { veil.style.opacity = ''; veilOpen().then(finish); }); });
      } });
      return;
    }
    var x = o.x, y = o.y;
    if (x === undefined || (!x && !y)) { x = window.innerWidth / 2; y = window.innerHeight * 0.92; }
    veilCover(x, y).then(function () { render(route, o); return new Promise(function (r) { requestAnimationFrame(function () { requestAnimationFrame(r); }); }); }).then(veilOpen).then(finish);
  }
  G.navigate = navigate;
  G.current = function () { return current; };

  function onLinkClick(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a');
    if (!a) return;
    var href = a.getAttribute('href');
    if (a.hasAttribute('data-portal')) href = CONFIG.PORTAL_URL;
    if (!href) return;
    if (a.dataset.track) track(a.dataset.track, { from: current });
    if (href.charAt(0) !== '#') { if (a.hasAttribute('data-portal')) { e.preventDefault(); window.location.href = href; } return; }
    e.preventDefault();
    if (a.hasAttribute('data-skip')) { var m = $('#main'); m.focus(); return; }
    var route = href.slice(1) || 'home';
    var x = e.clientX, y = e.clientY;
    if (!x && !y) { var r = a.getBoundingClientRect(); x = r.left + r.width / 2; y = r.top + r.height / 2; }
    var wasMenu = menu.classList.contains('is-open');
    closeMenu(false);
    if (isIntake(route)) { var cx = ctxFrom(a); if (route === 'zeal-invitation') cx.membership = true; G.intake.open(cx, a, { hash: route }); return; }
    if (G.intake.isOpen()) G.intake.close({ silent: true, keepHistory: true });
    var sharedEl = a.hasAttribute('data-shared') ? ($('[data-shared-el]', a) || a) : null;
    navigate(route, { x: x, y: y, shared: wasMenu ? null : sharedEl, goto: a.dataset.goto, zoom: a._zoom ? a._zoom() : null });
  }
  /* context a Begin link carries into the intake */
  function ctxFrom(a) {
    var c = {};
    if (a.dataset.ctxWorld) c.world = a.dataset.ctxWorld;
    if (a.dataset.ctxWho) c.who = a.dataset.ctxWho;
    if (a.dataset.ctxMembership) c.membership = true;
    if (a.dataset.ctxTier) c.tier = a.dataset.ctxTier;
    if (a.dataset.ctxService) c.service = a.dataset.ctxService;
    return c;
  }
  function onPop() {
    var r = routeFromHash();
    if (isIntake(r)) { if (!G.intake.isOpen()) G.intake.open(r === 'zeal-invitation' ? { membership: true } : {}, null, { fromHistory: true }); return; }
    if (G.intake.isOpen()) G.intake.close({ silent: true, keepHistory: true });
    closeMenu(false);
    if (r === current || r === pending || busy) return;
    var o = { noPush: true, back: true, restore: true };
    /* going back from a world to its card reverses the shared-image transition */
    var hero = $('[data-hero-media]'), m = current && current.match(/^worlds-(.+)$/);
    if (hero && m && r === 'home' && supportsVT) { o.shared = hero; o.sharedTarget = '.wcard[data-world="' + m[1] + '"] .wcard-fig'; }
    navigate(r, o);
  }

  /* ------------------------------------------------- delegated behaviors */
  function onActionClick(e) {
    var t = e.target.closest && e.target.closest('[data-scroll]');
    if (t) {
      e.preventDefault();
      var el = $(t.dataset.scroll);
      if (el) { scrollToY(topOf(el) + (el.dataset.gotoOffset ? window.innerHeight * parseFloat(el.dataset.gotoOffset) : 0), { immediate: t.hasAttribute('data-jump'), duration: 2.2 }); if (t.hasAttribute('data-jump')) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); } }
      return;
    }
    var q = e.target.closest && e.target.closest('.faq-q');
    if (q) {
      var item = q.closest('.faq-item'), open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', String(open));
      setTimeout(function () { ScrollTrigger.refresh(); }, 750);
    }
  }
  function initNewsletter() {
    var f = $('#news'), input = $('#newsEmail'), msg = $('#newsMsg'), C = COPY.footer;
    input.placeholder = C.newsPlaceholder;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { msg.textContent = C.newsError; input.setAttribute('aria-invalid', 'true'); input.focus(); return; }
      input.removeAttribute('aria-invalid'); msg.textContent = '…';
      window.subscribeNewsletter(v).then(function (r) {
        msg.textContent = C.newsThanks + (r && r.dev ? ' ' + COPY.common.preview : '');
        input.value = ''; track('newsletter_subscribed');
      }, function () { msg.textContent = C.newsFail; });
    });
  }
  function initPeek() {
    if (!FINE || RM) return;
    var peek = $('#peek'), img = $('img', peek), qx = gsap.quickTo(peek, 'x', { duration: 0.6, ease: EASE }), qy = gsap.quickTo(peek, 'y', { duration: 0.6, ease: EASE });
    doc.addEventListener('mousemove', function (e) {
      var row = e.target.closest && e.target.closest('.svc[data-img]');
      if (!row) { peek.classList.remove('is-on'); return; }
      if (img.getAttribute('src') !== row.dataset.img) img.src = row.dataset.img;
      peek.classList.add('is-on');
      qx(Math.min(e.clientX + 28, window.innerWidth - 210)); qy(e.clientY - 120);
    }, { passive: true });
  }

  /* --------------------------------------------------------- preloader */
  function runPreloader() {
    return new Promise(function (res) {
      var pre = $('#pre');
      if (!pre.classList.contains('is-on')) { res(); return; }
      try { sessionStorage.setItem('gcl-pre', '1'); } catch (e) { /* storage may be unavailable */ }
      lock(true);
      var logo = $('.pre-logo', pre);
      requestAnimationFrame(function () { logo.classList.add('mark-draw--fast', 'in'); });
      /* mark draws (arch, then door), wordmark fades up, then the two doors part. 1.8s in total. */
      gsap.timeline({ onComplete: function () { pre.classList.remove('is-on'); pre.remove(); } })
        /* the hero headline starts rising behind the doors, so it is in place as they part */
        .call(setReady, null, 0.75)
        .to(logo, { opacity: 0, duration: 0.25, ease: 'none' }, 1.0)
        .call(function () { lock(false); res(); }, null, 1.1)
        .to('.pre-door--l', { xPercent: -101, duration: 0.7, ease: 'expo.inOut' }, 1.1)
        .to('.pre-door--r', { xPercent: 101, duration: 0.7, ease: 'expo.inOut' }, 1.1);
    });
  }

  /* ---------------------------------------------------------------- boot */
  G.boot = function () {
    app = $('#app'); hdr = $('#hdr'); prog = $('#prog'); progFill = $('#progFill'); pill = $('#pill'); veil = $('#veil');
    $$('[data-copy]').forEach(function (el) { var v = el.dataset.copy.split('.').reduce(function (o, k) { return o && o[k]; }, COPY); if (v) el.textContent = v; });
    var soc = $('#social'), links = Object.keys(CONFIG.SOCIAL).filter(function (k) { return CONFIG.SOCIAL[k]; });
    soc.outerHTML = links.map(function (k) { return '<a href="' + esc(CONFIG.SOCIAL[k]) + '" rel="noopener">' + esc(k) + '</a>'; }).join('');
    initScroll(); initMenu(); initCursor(); initNewsletter();
    pillIO.observe($('#foot')); $$('#foot [data-r]').forEach(observeReveal);
    doc.addEventListener('click', onLinkClick);
    doc.addEventListener('click', onActionClick);
    window.addEventListener('popstate', onPop);
    window.addEventListener('hashchange', onPop);
    prog.addEventListener('click', function () { scrollToY(0, { duration: 1.6 }); });
    window.addEventListener('load', function () { ScrollTrigger.refresh(); measureHeader(); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { ScrollTrigger.refresh(); measureHeader(); });

    var first = routeFromHash(), wantsIntake = isIntake(first), zealFirst = first === 'zeal-invitation';
    render(wantsIntake ? (zealFirst ? 'zeal' : 'home') : first, { initial: true });
    runPreloader().then(function () {
      setReady();
      if (wantsIntake) G.intake.open(zealFirst ? { membership: true } : {}, null, { fromHistory: true });
    });
  };
  G.setOverlay = function (on) { overlayOpen = on; updatePill(); };
})();
