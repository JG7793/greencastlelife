/* ==========================================================================
   Greencastle Life — pages
   One function per page returns { title, desc, path, html, init }.
   All visible copy comes from COPY in data.js.
   ========================================================================== */
(function () {
  'use strict';
  var G = window.GCL, COPY = G.COPY, WORLDS = G.WORLDS, SERVICES = G.SERVICES, IMG = G.IMG, VID = G.VID, env = G.env;
  var h = G.h, hl = h.hl, label = h.label, btn = h.btn, tlink = h.tlink, video = h.video, sec = h.sec, esc = h.esc, inlineEm = h.inlineEm;
  var $ = G.u.$, $$ = G.u.$$, clamp = G.u.clamp, smooth = G.u.smooth;
  var CM = COPY.common;

  var faux = function (text) { return '<span class="tlink"><span>' + esc(text) + '</span>' + h.ARR + '</span>'; };
  /* every large photo ships with a lighter 1280/900px version; the browser picks the one its box needs */
  var VARIANTS = /assets\/img\/(keyframe-[a-e][^.]*|corporate-hotel|onlocation-home|texture-velvet-seal|world-[a-z]+|door-[a-z]+|side-[a-z]+|stack-[a-z]+|about-[a-z]+|zeal-[a-z]+|band-companies|hotel-suite)\.webp$/;
  var srcset = function (src) {
    var m = VARIANTS.exec(src); if (!m) return '';
    var portrait = /^(world-|onlocation|side-|hotel-suite)/.test(m[1]);
    return ' srcset="' + src.replace('.webp', '-1280.webp') + ' ' + (portrait ? 900 : 1280) + 'w, ' + src + ' ' + (portrait ? 1600 : 2400) + 'w"';
  };
  var img = function (src, alt, attrs, sizes) { var ss = srcset(src); return '<img src="' + src + '"' + ss + (ss ? ' sizes="' + (sizes || '(max-width: 900px) 92vw, 46vw') + '"' : '') + ' alt="' + esc(alt || '') + '" loading="lazy" decoding="async" ' + (attrs || '') + '>'; };
  /* a world image at the right resolution for its box, so nothing is ever upscaled */
  var worldImg = function (w, alt, sizes) { return '<img src="' + w.img + '" srcset="' + w.thumb + ' 560w, ' + w.img.replace('.webp', '-1280.webp') + ' 900w, ' + w.img + ' 1600w" sizes="' + sizes + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">'; };
  var archFig = function (src, alt, extra) { return '<figure class="arch" data-r><div class="par">' + img(src, alt) + (extra || '') + '</div></figure>'; };
  /* a footnote: the short gold line that sits beside a headline */
  var fnote = function (t, attrs) { return t ? '<p class="fnote" data-r ' + (attrs || '') + '>' + esc(t) + '</p>' : ''; };
  var worldById = function (id) { return WORLDS.filter(function (w) { return w.id === id; })[0]; };

  function stepsHTML(steps) {
    return '<ol class="steps"><span class="steps-line" aria-hidden="true"><i data-draw></i></span>' + steps.map(function (s, i) {
      return '<li class="step" data-r style="--d:' + (i * 0.08) + 's"><span class="num" aria-hidden="true">' + (i + 1) + '</span><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></li>';
    }).join('') + '</ol>';
  }
  function benefitsHTML(tag, reveal) {
    return '<ol class="mem-list">' + COPY.home.membership.benefits.map(function (b, i) {
      return '<li' + (reveal ? ' data-r="none" class="js-rv" style="transition-delay:' + (i * 0.1) + 's"' : '') + '><span class="num" aria-hidden="true">' + (i + 1) + '</span><' + tag + '>' + esc(b[0]) + '</' + tag + '><p>' + esc(b[1]) + '</p></li>';
    }).join('') + '</ol>';
  }
  function svcRow(s, w) {
    return '<li class="svc' + (s.desc ? '' : ' svc--bare') + '" data-img="' + w.thumb + '" data-world="' + s.world + '" data-home="' + (s.home ? 1 : 0) + '" data-text="' + esc((s.name + ' ' + s.desc + ' ' + s.cat + ' ' + w.name).toLowerCase()) + '">' +
      '<a class="svc-link" href="#begin" data-ctx-world="' + s.world + '" data-ctx-service="' + esc(s.name) + '" data-track="service_click" aria-label="' + esc(s.name + '. ' + CM.begin) + '">' +
      '<h4>' + esc(s.name) + '</h4>' + (s.desc ? '<p>' + esc(s.desc) + '</p>' : '') +
      '<div class="svc-meta"><b>' + esc(s.arranged) + '</b><i>' + CM.memberPricing + '</i>' + (s.home ? '<i class="svc-tag">' + CM.atHome + '</i>' : '') + '</div>' +
      '<span class="svc-go" aria-hidden="true">' + h.ARR + '</span></a></li>';
  }
  /* Membership levels: three arch-topped cards, then the partnership routes. No prices. */
  function tiersSec(num, id, surface) {
    var T = COPY.tiers;
    return sec({ cls: 'tiers', id: id, tone: 'dark', surface: surface, label: T.label, attrs: 'data-nopill' },
      '<div class="wrap stack stack--lg"><div class="stack tiers-head">' + label([num, T.label]) + hl(T.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + T.lead + '</p></div>' +
      '<ol class="tier-grid">' + T.list.map(function (t, i) {
        return '<li class="tier" data-r style="--d:' + (i * 0.1) + 's"><span class="num" aria-hidden="true">0' + (i + 1) + '</span><p class="label">' + esc(t.kicker) + '</p><h3>' + esc(t.name) + '</h3><p class="tier-line">' + esc(t.line) + '</p>' +
          '<ul>' + t.benefits.map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('') + '</ul>' +
          btn(CM.invite, '#zeal-invitation', 'btn--line', 'data-ctx-membership="1" data-ctx-tier="' + esc(t.name) + '" data-track="membership_click" aria-label="' + CM.invite + ': ' + esc(t.name) + '"') + '</li>';
      }).join('') + '</ol>' +
      '<div class="stack"><p class="label" data-r>' + T.alsoLabel + '</p><ul class="tier-also">' + T.also.map(function (a, i) {
        return '<li data-r style="--d:' + (i * 0.08) + 's"><h3>' + esc(a.name) + '</h3><p>' + esc(a.line) + '</p>' + tlink(a.cta, a.href, a.attrs + ' aria-label="' + esc(a.cta + ': ' + a.name) + '"') + '</li>';
      }).join('') + '</ul></div>' +
      '<div class="stack" style="gap:10px"><p class="note" data-r>' + T.note + '</p><p class="note" data-r>' + T.entry + ' <a class="ulink" href="#services">' + T.entryCta + '</a></p></div></div>');
  }
  function nextPanel(o) {
    return sec({ cls: 'next', tone: 'dark', surface: 'deep', label: CM.next + ': ' + o.label },
      '<a href="#' + o.route + '"' + (o.shared ? ' data-shared' : '') + ' data-cursor="' + CM.enter + '"' + (o.attrs ? ' ' + o.attrs : '') + '>' +
      '<div class="next-media"' + (o.shared ? ' data-shared-el' : '') + '>' + (o.world ? worldImg(o.world, '', '(max-width: 760px) 78vw, 46vw') : img(o.img, '')) + '</div>' +
      '<div class="next-copy"><p class="label" data-r>' + CM.next + ' — ' + esc(o.label) + '</p>' + hl(o.h, 'h2', 'h-sec') + faux(o.cta || CM.enter) + '</div></a>');
  }
  function pageHero(o) {
    return sec({ cls: 'phero' + (o.quiet ? ' phero--quiet' : '') + (o.cls ? ' ' + o.cls : ''), tone: 'dark', surface: o.surface || 'deep', attrs: 'data-media' },
      '<div class="phero-media" data-hero-media>' + '<img src="' + o.img + '"' + srcset(o.img) + ' sizes="100vw" alt="' + esc(o.alt) + '" fetchpriority="high" decoding="async">' + video(o.video) + '<i class="edge edge-b"></i></div>' +
      '<div class="phero-copy">' + (o.pre || label(o.label)) + hl(o.h, 'h1', 'h-hero') + '<p class="lead" data-r style="--d:.3s">' + esc(o.p) + '</p>' + (o.extra || '') + '</div>' +
      (o.num ? '<span class="phero-num" aria-hidden="true">' + o.num + '</span>' : ''));
  }
  function ctaBand(o) {
    return sec({ cls: 'cta-band', tone: o.tone || 'light', surface: o.surface, attrs: 'data-nopill' },
      '<div class="wrap">' + (o.pre || '') + hl(o.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + esc(o.p) + '</p><div class="row" data-r style="justify-content:center">' + o.buttons + '</div>' + (o.note ? '<p class="note" data-r>' + esc(o.note) + '</p>' : '') + '</div>');
  }

  /* ================================================================ HOME */
  function home() {
    var C = COPY.home, phone = env.phone(), I = phone ? G.IMG_M : IMG;
    var walk = sec({ cls: 'walk', id: 'arrival', tone: 'dark', label: C.hero.label[1] },
      '<div class="walk-stage">' +
        '<div class="walk-media" role="img" aria-label="A wide limestone staircase rises between cascading water to tall teak doors beneath palms. The doors open onto a sunlit lounge and a turquoise pool with stepping stones, leading to a gallery of six doors.">' +
          '<img class="w-a" src="' + I.a + '"' + srcset(I.a) + ' sizes="100vw" alt="" fetchpriority="high" decoding="async">' +
          ['d'].map(function (k) { var ss = srcset(I[k]); return '<img class="w-' + k + '" data-lazy="' + I[k] + '"' + (ss ? ' data-lazyset="' + ss.slice(9, -1) + '" sizes="100vw"' : '') + ' alt="">'; }).join('') +
          '<canvas class="w-seq" aria-hidden="true"></canvas>' +
          '<video class="w-idle" muted loop playsinline preload="auto" tabindex="-1" disablepictureinpicture></video>' +
          '<div class="walk-shade"></div><div class="walk-bloom"></div><div class="walk-flash"></div><div class="walk-fade"></div>' +
        '</div>' +
        '<div class="walk-hero" data-still="' + I.a + '">' +
          '<button class="walk-skip" type="button" data-scroll="#worlds" data-jump>' + C.hero.skip + '</button>' +
          '<div class="hero-top">' + label(C.hero.label) + hl(C.hero.h, 'h1', 'h-hero', 'style="--d:.15s"') + (C.hero.quote ? '<p class="hero-quote" data-r style="--d:.4s">' + esc(C.hero.quote) + '</p>' : '') + '</div>' +
          '<div class="hero-base">' +
            '<p class="hero-sub" data-r style="--d:.5s">' + C.hero.sub + '</p>' +
            '<div class="walk-cue" aria-hidden="true" data-r style="--d:.9s"><span>' + C.hero.cue + '</span><i></i></div>' +
            '<div class="hero-links" data-r style="--d:.65s">' + tlink(CM.begin, '#begin') + tlink(C.hero.cta3, '#zeal', 'data-track="membership_click"') + tlink(C.hero.cta2, '#home', 'data-goto="worlds"') + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="walk-welcome" data-still="' + I.c + '">' + '<p class="label"><span>' + C.welcome.label[0] + '</span> — ' + C.welcome.label[1] + '</p>' +
          hl(C.welcome.h, 'h2', 'h-hero', 'data-nr') + '<p class="welcome-line">' + C.welcome.line + '</p>' +
          '<ul class="welcome-tags">' + C.welcome.tags.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' + (C.welcome.foot ? '<p class="fnote">' + esc(C.welcome.foot) + '</p>' : '') +
        '</div>' +
        '<nav class="walk-rooms" aria-label="' + C.worlds.label[1] + '"><p class="walk-rooms-hint">' + (env.FINE ? C.rooms.hint : C.rooms.hintTouch) + '</p>' +
          WORLDS.map(function (w) { return '<a class="room" href="#' + w.route + '" data-room="' + w.id + '" data-cursor="' + CM.enter + ' →" tabindex="-1"><span><b>' + w.num + '</b>' + esc(w.name) + '<i class="room-go" aria-hidden="true">→</i></span></a>'; }).join('') +
          WORLDS.map(function (w) { return '<a class="room-hit" href="#' + w.route + '" aria-hidden="true" tabindex="-1"></a>'; }).join('') +
        '</nav>' +
      '</div>');

    var cards = WORLDS.map(function (w) {
      return '<a class="wcard" href="#' + w.route + '" data-world="' + w.id + '" data-shared data-cursor="' + CM.enter + '">' +
        '<div class="wcard-fig" data-shared-el>' + worldImg(w, w.alt, '(max-width: 760px) 62vw, 24vw') + video(w.video, '', 'data-manual') + '</div>' +
        '<div class="wcard-txt"><h3>' + esc(w.name) + '</h3><p>' + esc(w.promise) + '</p>' + faux(CM.enter) + '</div></a>';
    }).join('');
    var worlds = sec({ cls: 'worlds', id: 'worlds', tone: 'dark', label: C.worlds.label[1], attrs: 'data-nopill' },
      '<div class="worlds-stage">' +
        '<div class="worlds-head wrap"><div>' + label(C.worlds.label) + hl(C.worlds.h, 'h2', 'h-sec') + fnote(C.worlds.foot) + '</div>' +
        '<div class="worlds-count" aria-hidden="true"><b><i>' + WORLDS.map(function (w) { return '<span>' + w.num + '</span>'; }).join('') + '</i></b><small>/ 06</small><span class="worlds-go">' + h.ARR + '</span></div></div>' +
        '<nav class="worlds-view" aria-label="' + C.worlds.label[1] + '"><div class="worlds-track">' + cards + '</div></nav>' +
      '</div>');

    var A = C.arranged;
    var stack = [
      [IMG.onlocation, 'An in-home manicure setup on a travertine table in a Miami waterfront living room', VID.onlocation],
      [IMG.stackHotel, 'A hair and makeup station set up in a bright oceanfront hotel suite', ''],
      [IMG.stackWater, 'A linen-dressed massage table on the teak deck of a yacht at anchor in turquoise water', ''],
      [IMG.stackGarden, 'Yoga mats and bolsters laid out on the lawn of a walled tropical garden beside a reflecting pool', '']
    ];
    var arranged = sec({ cls: 'arranged', id: 'arranged', tone: 'light', label: A.label[1] },
      '<div class="wrap arr-grid">' +
        '<div class="arr-copy">' + label(A.label) + hl(A.h, 'h2', 'h-sec') + fnote(A.foot) + '<p class="lead" data-r>' + A.lead + '</p>' + stepsHTML(A.steps) + '<p class="note" data-r>' + A.note + '</p></div>' +
        '<div class="arr-media"><div class="pstack">' + stack.map(function (s, i) {
          return '<figure class="' + (i ? '' : 'is-on') + '">' + img(s[0], s[1]) + video(s[2], '', 'data-manual') + '</figure>';
        }).join('') + '</div><div class="pstack-tabs" role="group" aria-label="Where we arrive">' + A.places.map(function (n, i) { return '<button type="button" aria-pressed="' + (i ? 'false' : 'true') + '" data-place="' + i + '">' + esc(n[0]) + '</button>'; }).join('') + '</div>' +
          '<p class="pstack-sub" aria-live="polite">' + A.places.map(function (n, i) { return '<span' + (i ? '' : ' class="is-on"') + '>' + esc(n[1] || '') + '</span>'; }).join('') + '</p></div>' +
      '</div>');

    var M = C.membership;
    var mem = sec({ cls: 'mem', id: 'membership-intro', tone: 'dark', surface: 'deep', label: M.label[1], attrs: 'data-media' },
      '<div class="mem-stage">' +
        '<div class="mem-media"><img src="' + I.e + '" alt="A tall teak door standing ajar in a plaster wall at dusk, beneath a small brass disc, its lanterns reflected in still water" loading="lazy" decoding="async">' + video(phone ? G.VID_M.e : VID.e) + '<i class="edge edge-t"></i><i class="edge edge-b"></i></div>' +
        '<div class="mem-mark mark-draw" aria-hidden="true">' + h.tpl('svg-mark') + '</div>' +
        '<div class="mem-copy">' + label(M.label) + '<p class="zeal-kicker" data-r><b>ZEAL</b><span>A private membership by Greencastle Life</span></p>' + hl(M.h, 'h2', 'h-sec') + benefitsHTML('h3') +
          '<div class="row">' + btn(M.enter, '#zeal', '', 'data-track="zeal_enter"') + btn(CM.invite, '#zeal-invitation', 'btn--line', 'data-ctx-membership="1" data-track="membership_click"') + '</div><p class="note">' + M.note + '</p></div>' +
      '</div>');

    var K = C.companies;
    var comp = sec({ cls: 'band-sec', id: 'companies', tone: 'dark', label: K.label[1] },
      '<div class="wrap"><div class="band" data-r><div class="band-media">' + img(IMG.band, 'A team wellness morning set up on a planted rooftop terrace above Biscayne Bay', '', '100vw') + '</div>' +
      '<div class="band-copy">' + label(K.label) + hl(K.h, 'h2', 'h-band') + '<p data-r>' + K.p + '</p>' + tlink(K.link, '#companies-and-hotels') + '</div></div></div>');

    var Pf = COPY.proof;
    var proof = sec({ cls: 'proof', id: 'proof', tone: 'light', surface: 'stone', label: Pf.label[1] },
      '<div class="wrap"><div class="proof-head stack">' + label(Pf.label) + hl(Pf.h, 'h2', 'h-sec') + '</div>' +
      '<ul class="proof-list">' + Pf.items.map(function (q, k) { return '<li data-r style="--d:' + (k * 0.08) + 's"><div class="proof-item"><span class="num" aria-hidden="true">0' + (k + 1) + '</span><h3>' + esc(q[0]) + '</h3><p>' + esc(q[1]) + '</p></div></li>'; }).join('') + '</ul></div>');

    var B = C.begin;
    var begin = sec({ cls: 'begin-sec', id: 'begin-cta', tone: 'dark', surface: 'deep', attrs: 'data-nopill', label: B.label[1] },
      '<div class="wrap">' + label(B.label) + fnote(B.foot) + hl(B.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + B.p + '</p><div data-r>' + btn(CM.begin, '#begin', 'btn--lg') + '</div></div>');

    return { title: C.title, desc: C.desc, path: '/', html: walk + worlds + arranged + mem + comp + proof + begin, init: initHome };
  }

  function initHome(root) {
    var syncs = [];
    syncs.push(initWalk(root)); syncs.push(initWorlds(root)); initStack(root); initMem(root);
    G.pageSync = function (now) { syncs.forEach(function (fn) { if (fn) fn(now); }); };
    G.onDispose(function () { G.pageSync = null; });
  }

  /* The arrival: three scroll-scrubbed clips played as one unbroken walk.
     video.currentTime follows scroll progress, smoothed with a lerp in the animation frame.
     Stills sit under every clip, so a clip that has not loaded simply crossfades instead. */
  function initWalk(root) {
    var s = $('.walk', root); if (!s) return null;
    if (env.RM) { /* reduced motion: the scrubbed sequence becomes two still scenes */
      $$('[data-still]', s).forEach(function (el) { el.style.backgroundImage = 'linear-gradient(180deg, rgba(10,42,33,.42) 0%, rgba(10,42,33,.1) 40%, rgba(10,42,33,.78) 100%), url("' + el.dataset.still + '")'; });
      return null;
    }
    var phone = env.phone(), V = phone ? G.VID_M : VID;
    /* the courtyard's six arches become doorways once the walk comes to rest (wide screens) */
    var roomsBox = $('.walk-rooms', s), rooms = $$('.room', s), stageEl = $('.walk-stage', s), mediaEl = $('.walk-media', s);
    var ROOMS = [[621, 758], [843, 1000], [1065, 1209], [1278, 1458], [1518, 1710], [1764, 1928]], ROOM_Y = [546, 795];
    /* the same six doors in the portrait frame (810 x 1440), and the small shift that sets the walkway on the centre line (matched in CSS) */
    var ROOMS_M = [[113, 188], [219, 291], [321, 389], [419, 503], [531, 629], [655, 736]], ROOM_Y_M = [569, 729];
    var CEN = phone ? [0.031, 1.066] : [0.016, 1.034], hits = $$('.room-hit', s);
    function fitRect(bw, bh, x0, x1, y0, y1, W, H) {
      var sc = Math.max(W / bw, H / bh), ox = (W - bw * sc) / 2, oy = (H - bh * sc) / 2, k = CEN[1];
      var fx = function (x) { return W / 2 + (ox + x * sc - W / 2) * k + CEN[0] * W; }, fy = function (y) { return H / 2 + (oy + y * sc - H / 2) * k; };
      return [fx(x0), fx(x1), fy(y0), fy(y1)];
    }
    /* wide windows: the six arches themselves are the buttons. Portrait and narrow windows crop the colonnade, so the same six rooms are offered as a list instead. */
    var roomsOk = function () { return true; };
    /* the doors themselves are the buttons wherever there is a pointer to hover with and room to show them; a phone gets the tap targets and the list */
    var archMode = function () { return !phone || (env.FINE && stageEl.clientWidth >= 560); };
    var hasRooms = roomsOk();
    var seg = phone ? [0.3, 0.9, 1.25, 0.95, 0.9] : [0.4, 1.0, 1.6, 1.25, hasRooms ? 1.0 : 0];
    /* the walk pauses in the courtyard so "Welcome in." has time to be read */
    var hold = phone ? 1.7 : 2.3, DRIFT = 0.12;
    var total = seg[0] + seg[1] + seg[2] + hold + seg[3] + seg[4], b0 = seg[0], b1 = b0 + seg[1], b2 = b1 + seg[2], b2h = b2 + hold, b3 = b2h + seg[3];
    function placeRooms() {
      hasRooms = roomsOk(); if (!hasRooms) return;
      var W = stageEl.clientWidth, H = stageEl.clientHeight, list = !archMode();
      roomsBox.classList.toggle('walk-rooms--list', list);
      hits.forEach(function (h, i) {
        h.hidden = !list; if (!list) return;
        var q = fitRect(810, 1440, ROOMS_M[i][0], ROOMS_M[i][1], ROOM_Y_M[0], ROOM_Y_M[1], W, H), px = 5;
        h.style.width = (q[1] - q[0] + px * 2).toFixed(1) + 'px'; h.style.height = (q[3] - q[2] + px * 2).toFixed(1) + 'px';
        h.style.transform = 'translate3d(' + (q[0] - px).toFixed(1) + 'px,' + (q[2] - px).toFixed(1) + 'px,0)';
        h._zoom = function () { return { el: mediaEl, fade: roomsBox, x: Math.round((q[0] + q[1]) / 2), y: Math.round(q[2] + (q[3] - q[2]) * 0.6) }; };
      });
      if (list) { rooms.forEach(function (r) { r.hidden = false; r.style.width = r.style.height = r.style.transform = ''; r.firstElementChild.style.transform = ''; r._zoom = function () { return { el: mediaEl, fade: roomsBox, x: Math.round(W / 2), y: Math.round(H * 0.45) }; }; }); return; }
      rooms.forEach(function (r, i) {
        r.classList.remove('room--edge'); r.style.left = r.style.right = ''; r._lab = null;
        var q = phone ? fitRect(810, 1440, ROOMS_M[i][0], ROOMS_M[i][1], ROOM_Y_M[0], ROOM_Y_M[1], W, H) : fitRect(2400, 1357, ROOMS[i][0], ROOMS[i][1], ROOM_Y[0], ROOM_Y[1], W, H), x0 = q[0], x1 = q[1], y0 = q[2], y1 = q[3];
        r.style.width = (x1 - x0).toFixed(1) + 'px'; r.style.height = (y1 - y0).toFixed(1) + 'px';
        r.style.transform = 'translate3d(' + x0.toFixed(1) + 'px,' + y0.toFixed(1) + 'px,0)';
        /* in a narrower window the outer arches are cropped: keep any arch that is mostly on screen, and keep its label on screen */
        var seen = (Math.min(x1, W) - Math.max(x0, 0)) / (x1 - x0), cx = (x0 + x1) / 2, lab = r.firstElementChild;
        r.hidden = false;
        if (seen < 0.45) { /* this arch is cropped out of a narrower window: its door waits at the edge of the frame instead */
          var ym = (y0 - 64).toFixed(1), left = cx < W / 2;
          r.classList.add('room--edge'); r.style.width = r.style.height = ''; lab.style.transform = '';
          r.style.left = left ? '14px' : 'auto'; r.style.right = left ? 'auto' : '14px'; r.style.transform = 'translate3d(0,' + ym + 'px,0)';
          r._zoom = function () { return { el: mediaEl, fade: roomsBox, x: left ? 0 : W, y: Math.round(+ym) }; };
          return;
        }
        var half = (lab.offsetWidth || 120) / 2 + 12, shift = Math.min(Math.max(cx, half), W - half) - cx;
        r._lab = { el: lab, cx: cx, half: half - 8, pos: cx + shift };
        lab.style.transform = 'translateX(calc(-50% + ' + shift.toFixed(1) + 'px))';
        r._zoom = function () { return { el: mediaEl, fade: roomsBox, x: Math.round((x0 + x1) / 2), y: Math.round(y0 + (y1 - y0) * 0.6) }; };
      });
      /* the doors stand close together: nudge neighbouring labels apart so no two ever touch */
      var labs = rooms.filter(function (r) { return r._lab && !r.classList.contains('room--edge'); }).map(function (r) { return r._lab; });
      for (var pass = 0; pass < 6; pass++) for (var li = 1; li < labs.length; li++) {
        var A = labs[li - 1], B = labs[li], over = (A.pos + A.half + 4) - (B.pos - B.half - 4);
        if (over > 0) { A.pos -= over / 2; B.pos += over / 2; }
      }
      labs.forEach(function (l) { l.pos = Math.min(Math.max(l.pos, l.half + 12), W - l.half - 12); l.el.style.transform = 'translateX(calc(-50% + ' + (l.pos - l.cx).toFixed(1) + 'px))'; });
      /* when the six names cannot all sit side by side, each one appears only while its door is pointed at */
      var need = labs.reduce(function (t, l) { return t + l.half * 2 + 8; }, 0);
      roomsBox.classList.toggle('walk-rooms--tight', need > W - 24);
      if (need > W - 24) labs.forEach(function (l) { l.pos = Math.min(Math.max(l.cx, l.half + 12), W - l.half - 12); l.el.style.transform = 'translateX(calc(-50% + ' + (l.pos - l.cx).toFixed(1) + 'px))'; });
    }
    placeRooms();
    var onResRooms = function () { placeRooms(); }; window.addEventListener('resize', onResRooms);
    rooms.forEach(function (r) { r.addEventListener('focus', function () { if (r.matches(':focus-visible')) G.scroll.to(G.scroll.topOf(s) + s.offsetHeight - window.innerHeight * 1.25, { duration: 0.9 }); }); });
    s.style.setProperty('--walk-len', total * 100);
    var hero = $('.walk-hero', s), welcome = $('.walk-welcome', s), bloom = $('.walk-bloom', s), fade = $('.walk-fade', s);
    var shade = $('.walk-shade', s), shadeCur = 1; var sD = $('.w-d', s), idle = $('.w-idle', s), poster = $('.w-a', s), cv = $('.w-seq', s), ctx = cv.getContext('2d', { alpha: false });
    var SEQ = G.SEQ, dir = phone ? SEQ.dirM : SEQ.dir, LAST = SEQ.last;
    cv.width = phone ? SEQ.wM : SEQ.w; cv.height = phone ? SEQ.hM : SEQ.h;
    /* the canvas is drawn at the screen's own pixel density with high-quality scaling, instead of being stretched by the browser afterwards */
    var cvFit = null;
    function sizeCv() {
      var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) { cvFit = null; return; }
      var d = Math.min(window.devicePixelRatio || 1, 2.5), cw = Math.round(w * d), ch = Math.round(h * d), cap = 4096 / Math.max(cw, ch);
      if (cap < 1) { cw = Math.round(cw * cap); ch = Math.round(ch * cap); }
      if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; }
      ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; cvFit = { w: cw, h: ch }; shown = -1;
    }
    /* The walk is one continuous strip of stills: frames[k] = { clip, n (source frame), pos (0..3 along the walk), img, ok }.
       Nothing here seeks a video, so there is nothing for a browser to stall on: a frame is either loaded and drawn, or the nearest loaded one is. */
    var frames = [], byClip = [];
    var PACK = phone ? SEQ.packM : SEQ.pack;
    SEQ.clips.forEach(function (c, ci) {
      byClip[ci] = PACK[c].map(function (e) { var f = { n: e[0], len: e[1], pos: ci + e[0] / LAST, img: null, ok: false }; frames.push(f); return f; });
    });
    frames.sort(function (a, b) { return a.pos - b.pos; });
    var p = 0, dead = false, idleOn = false, idleO = 0, cur = 0, shown = -1, dirty = true, anyOk = false;
    sizeCv(); var onResCv = function () { sizeCv(); dirty = true; }; window.addEventListener('resize', onResCv);
    var setO = function (el, v) { v = Math.round(v * 1000) / 1000; if (el._o !== v) { el._o = v; el.style.opacity = v; } };
    /* loading: each clip arrives as one file, read as it streams in. The file is ordered coarse-first
       (every 8th frame, then the gaps), so the walk works within moments and sharpens as the rest lands. */
    function adopt(f, bytes) {
      var url = URL.createObjectURL(new Blob([bytes], { type: 'image/webp' })), im = new Image(); im.decoding = 'async';
      var done = function (ok) { URL.revokeObjectURL(url); if (dead) return; if (ok) { f.img = im; f.ok = true; anyOk = true; dirty = true; } };
      im.onload = function () { if (im.decode) im.decode().then(function () { done(true); }, function () { done(true); }); else done(true); };
      im.onerror = function () { done(false); };
      im.src = url;
    }
    function loadPack(ci, attempt) {
      var list = byClip[ci], next = 0, have = 0, parts = [], held = 0;
      var feed = function (chunk) {
        parts.push(chunk); held += chunk.length;
        while (next < list.length && held >= list[next].len) {
          var need = list[next].len, out = new Uint8Array(need), o = 0;
          while (o < need) { var c = parts[0], take = Math.min(c.length, need - o); out.set(c.subarray(0, take), o); o += take; if (take === c.length) parts.shift(); else parts[0] = c.subarray(take); }
          held -= need; if (!list[next].ok) adopt(list[next], out); next++;
        }
      };
      var retry = function () { if (!dead && (attempt || 0) < 3) setTimeout(function () { loadPack(ci, (attempt || 0) + 1); }, 800 * ((attempt || 0) + 1)); };
      return fetch(dir + SEQ.clips[ci] + '.webp').then(function (r) {
        if (!r.ok) throw new Error('pack');
        if (!r.body || !r.body.getReader) return r.arrayBuffer().then(function (b) { feed(new Uint8Array(b)); });
        var rd = r.body.getReader();
        var step = function () { return rd.read().then(function (x) { if (dead) { try { rd.cancel(); } catch (e) {} return; } if (x.done) return; feed(x.value); return step(); }); };
        return step();
      }).then(function () { if (next < list.length) retry(); }, retry);
    }
    var restStarted = false;
    var loadRest = function () {
      if (restStarted || dead) return; restStarted = true;
      ['wheel', 'touchmove', 'keydown', 'scroll'].forEach(function (ev) { window.removeEventListener(ev, loadRest); });
      $$('img[data-lazy]', s).forEach(function (im) { if (im.dataset.lazyset) im.srcset = im.dataset.lazyset; im.src = im.dataset.lazy; });
      loadPack(1); loadPack(2);
    };
    var afterPoster = function () {
      if (dead) return;
      idle.src = V.idle;
      idle.addEventListener('playing', function () { idleOn = true; }, { once: true });
      var pr = idle.play(); if (pr && pr.catch) pr.catch(function () {});
      loadPack(0);
      ['wheel', 'touchmove', 'keydown', 'scroll'].forEach(function (ev) { window.addEventListener(ev, loadRest, { passive: true }); });
      setTimeout(loadRest, 4000);
      if (window.scrollY > 10) loadRest();
    };
    /* the sequence waits until the page itself has finished loading, so it never competes with the first paint */
    var whenLoaded = function (fn) {
      var go = function () { (window.requestIdleCallback || function (f) { return setTimeout(f, 200); })(fn, { timeout: 1200 }); };
      if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
    };
    if (poster.complete) whenLoaded(afterPoster); else { poster.addEventListener('load', function () { whenLoaded(afterPoster); }, { once: true }); poster.addEventListener('error', function () { whenLoaded(afterPoster); }, { once: true }); }
    /* nearest loaded frame to a position along the walk */
    function nearest(pos) {
      var lo = 0, hi = frames.length - 1, m;
      while (lo < hi) { m = (lo + hi) >> 1; if (frames[m].pos < pos) lo = m + 1; else hi = m; }
      if (lo > 0 && pos - frames[lo - 1].pos < frames[lo].pos - pos) lo--;
      if (frames[lo].ok) return lo;
      for (var d = 1; d < frames.length; d++) { if (lo - d >= 0 && frames[lo - d].ok) return lo - d; if (lo + d < frames.length && frames[lo + d].ok) return lo + d; }
      return -1;
    }
    /* frames around the camera are kept decoded and ready (a small moving window), so drawing one never has to wait on a decode */
    var warm = [], canBmp = false;
    function warmAround(k) {
      if (!canBmp) return;
      var lo = Math.max(0, k - 7), hi = Math.min(frames.length - 1, k + 7), i;
      for (i = warm.length - 1; i >= 0; i--) { var w = warm[i]; if (w < k - 14 || w > k + 14) { var fw = frames[w]; if (fw.bmp) { try { fw.bmp.close(); } catch (e) {} fw.bmp = null; } fw.warming = false; warm.splice(i, 1); } }
      for (i = lo; i <= hi; i++) {
        (function (f, n) {
          if (!f.ok || f.bmp || f.warming) return; f.warming = true; warm.push(n);
          window.createImageBitmap(f.img).then(function (bm) { if (dead || !f.warming) { try { bm.close(); } catch (e) {} return; } f.bmp = bm; }, function () { f.warming = false; });
        })(frames[i], i);
      }
    }
    function draw() {
      var k = nearest(cur); dirty = false;
      if (k < 0) return;
      warmAround(k);
      if (k === shown) return;
      var src = frames[k].bmp || frames[k].img;
      try {
        if (cvFit) {
          var iw = src.width || src.naturalWidth, ih = src.height || src.naturalHeight, sc = Math.max(cvFit.w / iw, cvFit.h / ih), sw = cvFit.w / sc, sh = cvFit.h / sc;
          ctx.drawImage(src, (iw - sw) / 2, (ih - sh) / 2, sw, sh, 0, 0, cvFit.w, cvFit.h);
        } else ctx.drawImage(src, 0, 0, cv.width, cv.height);
        shown = k;
      } catch (e) {}
    }

    var st = ScrollTrigger.create({ trigger: s, start: 'top top', end: 'bottom bottom', onUpdate: function (self) { p = self.progress; } });
    var heroHidden = false, welcomeOn = false, roomsOn = false, lastBloom = -1, lastHp = -1, walkVis = true;
    var vis = ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'bottom top', onToggle: function (self) { walkVis = self.isActive; if (!walkVis && roomsOn) { roomsOn = false; roomsBox.classList.remove('in'); rooms.forEach(function (r) { r.tabIndex = -1; }); } } });

    function tick(now) {
      if (!walkVis && now !== true) return;
      var u = p * total;
      var hp = clamp(u / (b0 + 0.22));
      if (hp !== lastHp) {
        lastHp = hp;
        hero.style.opacity = (1 - hp).toFixed(3);
        hero.style.transform = 'translate3d(0,' + (-hp * 80).toFixed(1) + 'px,0)';
        if ((hp >= 1) !== heroHidden) { heroHidden = hp >= 1; hero.style.visibility = heroHidden ? 'hidden' : ''; }
      }
      var q1 = clamp((u - b0 * 0.5) / (b1 - b0 * 0.5)), q2 = clamp((u - b1) / (b2 - b1)), q3 = clamp((u - b2h) / (b3 - b2h));
      /* where the camera should be along the walk (0 = gate, 1 = doors open, 2 = in the courtyard, 3 = at the arches).
         Through the welcome it keeps drifting slowly, so the picture never stands still while the page is moving. */
      var target = q1 + q2 + clamp((u - b2) / (b2h - b2)) * DRIFT + q3 * (1 - DRIFT);
      /* the living loop of the gate dissolves on the spot before the first step: the camera waits for it, so the two never overlap in motion */
      var idleWant = idleOn && q1 <= 0 && cur < 0.004 ? 1 : 0;
      idleO += idleWant > idleO ? 0.05 : idleWant < idleO ? -0.07 : 0; idleO = clamp(idleO);
      if (idleO > 0.02) target = 0;
      var before = cur;
      cur += (target - cur) * (now === true ? 1 : 0.1);
      if (Math.abs(target - cur) < 0.0004) cur = target;
      if (cur !== before || dirty) draw();
      setO(cv, anyOk && shown >= 0 ? 1 : 0);
      setO(idle, smooth(idleO));
      if (idleOn && !idleWant && idleO <= 0 && !idle.paused) idle.pause(); else if (idleWant && idle.paused && idleOn) { var pr = idle.play(); if (pr && pr.catch) pr.catch(function () {}); }
      /* the sharp still of the colonnade settles in once the walk has arrived */
      var rest = q3 >= 0.995 && Math.abs(cur - 3) < 0.012;
      setO(sD, rest ? 1 : 0);
      var ro = hasRooms && rest && u >= b3 - 0.02;
      if (ro !== roomsOn) { roomsOn = ro; roomsBox.classList.toggle('in', ro); rooms.forEach(function (r) { r.tabIndex = ro ? 0 : -1; }); }
      /* a soft warm glow sits in the doorway as the doors part; the frame itself never washes out */
      var bl = q2 > 0 ? 1 - smooth(q2 / 0.26) : smooth((q1 - 0.68) / 0.32);
      bl = Math.round(bl * 500) / 500;
      if (bl !== lastBloom) { lastBloom = bl; bloom.style.opacity = (bl * 0.3).toFixed(3); }
      /* as the walk ends, the foot of the scene melts into the page so no edge scrolls past */
      setO(fade, smooth((u - (b3 - 0.45)) / 0.45));
      /* "Welcome in." belongs to the courtyard: it arrives once the camera is through the doors and leaves before the walk moves on */
      var w = u >= b2 - 0.1 && u < b2h - 0.04;
      if (w !== welcomeOn) { welcomeOn = w; welcome.classList.toggle('in', w); }
      /* the dark wash is there for the words: it lifts while the walk is only picture, so the scene shows at full brightness */
      var shT = Math.max(1 - hp * 0.72, welcomeOn ? 0.86 : 0, roomsOn ? 0.5 : 0);
      shadeCur += (shT - shadeCur) * (now === true ? 1 : 0.09); if (Math.abs(shT - shadeCur) < 0.004) shadeCur = shT;
      setO(shade, shadeCur);
    }
    gsap.ticker.add(tick);
    G.onDispose(function () {
      dead = true; gsap.ticker.remove(tick); st.kill(); vis.kill(); window.removeEventListener('resize', onResRooms); window.removeEventListener('resize', onResCv);
      ['wheel', 'touchmove', 'keydown', 'scroll'].forEach(function (ev) { window.removeEventListener(ev, loadRest); });
      frames.forEach(function (f) { if (f.bmp) { try { f.bmp.close(); } catch (e) {} f.bmp = null; } if (f.img) { f.img.onload = f.img.onerror = null; f.img = null; } });
    });
    return function (now) { if (now) { p = st.progress; tick(true); } };
  }

  /* Six worlds: a pinned horizontal sequence of arch cards. */
  function initWorlds(root) {
    var s = $('.worlds', root); if (!s) return null;
    var cards = $$('.wcard', s);
    if (env.RM) { cards.forEach(function (c) { c.classList.add('on'); }); return null; }
    var len = env.phone() ? 1.6 : 1.5;
    s.style.setProperty('--worlds-len', len * 100);
    var track = $('.worlds-track', s), strip = $('.worlds-count i', s);
    var p = 0, cur = 0, x0 = 0, x1 = 0, active = -1, inView = false, lastX = null;
    function measure() {
      var vw = window.innerWidth, f = cards[0], l = cards[cards.length - 1];
      x0 = vw / 2 - (f.offsetLeft + f.offsetWidth / 2); x1 = vw / 2 - (l.offsetLeft + l.offsetWidth / 2); lastX = null;
    }
    measure();
    var onRes = function () { measure(); }; window.addEventListener('resize', onRes);
    var st = ScrollTrigger.create({ trigger: s, start: 'top top', end: 'bottom bottom', onUpdate: function (self) { p = self.progress; }, onRefresh: measure });
    var vis = ScrollTrigger.create({ trigger: s, start: 'top bottom', end: 'bottom top', onToggle: function (self) { inView = self.isActive; setActive(active, true); } });
    function setActive(i, force) {
      if (i === active && !force) return;
      active = i;
      cards.forEach(function (c, k) {
        var on = k === i; c.classList.toggle('on', on);
        var v = $('video', c); if (!v) return;
        if (on && inView) G.media.play(v); else v.pause();
      });
      strip.style.transform = 'translate3d(0,' + (-Math.max(0, i)) + 'em,0)';
    }
    function tick(now) {
      if (!inView && now !== true) return;
      cur += (p - cur) * (now === true ? 1 : 0.11);
      /* on a phone a card is most of the screen: rest on each one, and move briskly between them, so its words are never half off the edge */
      var pos = cur;
      if (env.phone()) { var f = cur * (cards.length - 1), k = Math.min(Math.floor(f), cards.length - 2), t = f - k; t = t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) * (1 - t) * (1 - t); pos = (k + t) / (cards.length - 1); }
      var x = Math.round((x0 + (x1 - x0) * pos) * 10) / 10;
      if (x !== lastX) { lastX = x; track.style.transform = 'translate3d(' + x + 'px,0,0)'; }
      setActive(Math.round(cur * (cards.length - 1)));
    }
    gsap.ticker.add(tick);
    cards.forEach(function (c, i) {
      c.addEventListener('focus', function () {
        if (!c.matches(':focus-visible')) return;
        var dist = s.offsetHeight - window.innerHeight;
        G.scroll.to(G.scroll.topOf(s) + (i / (cards.length - 1)) * dist, { duration: 0.9 });
      });
    });
    G.onDispose(function () { gsap.ticker.remove(tick); window.removeEventListener('resize', onRes); st.kill(); vis.kill(); });
    return function (now) { if (now) { measure(); p = st.progress; tick(true); } };
  }

  /* Arranged around you: the image stack shuffles as you scroll. */
  /* "Wherever you are, we arrive": the three steps light up one at a time as you read down them.
     The picture is not tied to scroll at all - it dissolves slowly from place to place on its own, or when a place is chosen. */
  function initStack(root) {
    var st = $('.pstack', root); if (!st) return;
    var figs = $$('figure', st), tabs = $$('.pstack-tabs button', root), steps = $$('.arranged .step', root), list = $('.arranged .steps', root);
    var idx = 0, seen = false, timer = null, held = 0;
    var playTop = function () { figs.forEach(function (f, k) { var v = $('video', f); if (!v) return; if (k === idx && seen) G.media.play(v); else v.pause(); }); };
    var show = function (i) {
      if (i === idx) return; idx = i;
      figs.forEach(function (f, k) { f.classList.toggle('is-on', k === i); });
      tabs.forEach(function (t, k) { t.setAttribute('aria-pressed', String(k === i)); });
      $$('.pstack-sub span', root).forEach(function (t, k) { t.classList.toggle('is-on', k === i); });
      playTop();
    };
    var run = function () { clearInterval(timer); timer = null; if (!seen || env.RM) return; timer = setInterval(function () { if (Date.now() < held) return; show((idx + 1) % figs.length); }, 5200); };
    ScrollTrigger.create({ trigger: st, start: 'top bottom', end: 'bottom top', onToggle: function (self) { seen = self.isActive; playTop(); run(); } });
    tabs.forEach(function (t, k) { t.addEventListener('click', function () { held = Date.now() + 14000; show(k); }); });
    G.onDispose(function () { clearInterval(timer); });
    if (list && steps.length) {
      list.classList.add('is-live');
      var cur = -1, mark = function (i) { if (i === cur) return; cur = i; steps.forEach(function (li, k) { li.classList.toggle('is-cur', k === i); li.classList.toggle('is-done', k < i); }); };
      mark(0);
      ScrollTrigger.create({ trigger: list, start: 'top 62%', end: 'bottom 46%', onUpdate: function (self) { mark(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))); } });
    }
  }

  /* Membership: the gold mark draws itself over the blank medallion in the stone. */
  function initMem(root) {
    var s = $('.mem', root); if (!s) return;
    var stage = $('.mem-stage', s), mark = $('.mem-mark', s), items = $$('.mem-list li', s);
    function place() {
      var phone = env.phone(), iw = phone ? 1080 : 2400, ih = phone ? 1920 : 1357;
      var cy = phone ? 0.181 : 0.180, d = phone ? 0.32 : 0.1008;
      var W = stage.clientWidth, H = stage.clientHeight, sc = Math.max(W / iw, H / ih);
      var x = (W - iw * sc) / 2 + 0.5 * iw * sc, y = (H - ih * sc) / 2 + cy * ih * sc, dia = d * iw * sc;
      var mh = dia * 0.54, mw = mh * 80 / 112;
      mark.style.width = mw.toFixed(1) + 'px';
      mark.style.transform = 'translate3d(' + (x - mw / 2).toFixed(1) + 'px,' + (y - mh / 2 + dia * 0.015).toFixed(1) + 'px,0)';
    }
    place();
    var onRes = function () { place(); }; window.addEventListener('resize', onRes);
    G.onDispose(function () { window.removeEventListener('resize', onRes); });
    if (env.RM) { mark.classList.add('in'); items.forEach(function (li) { li.classList.add('in'); }); return; }
    s.style.setProperty('--mem-len', env.phone() ? 90 : 120);
    /* the words arrive with the scene rather than riding in on its top edge */
    var copyEl = $('.mem-copy', s), lastO = -1;
    var fadeST = ScrollTrigger.create({ trigger: s, start: 'top 78%', end: 'top 22%', onUpdate: function (self) { var o = Math.round(self.progress * self.progress * 100) / 100; if (o !== lastO) { lastO = o; copyEl.style.opacity = o === 1 ? '' : o; } }, onRefresh: function (self) { var o = Math.round(self.progress * self.progress * 100) / 100; lastO = o; copyEl.style.opacity = o === 1 ? '' : o; } });
    G.onDispose(function () { fadeST.kill(); });
    ScrollTrigger.create({
      trigger: s, start: 'top 35%', end: 'bottom bottom', onRefresh: place,
      onUpdate: function (self) {
        var p = self.progress;
        mark.classList.toggle('in', p > 0.08);
        items.forEach(function (li, i) { li.classList.toggle('in', p > 0.3 + i * 0.2); });
      }
    });
  }

  /* =============================================================== WORLD */
  var SIDE = {
    beauty: [IMG.side.beauty, 'Nail lacquers in soft neutrals on a brass tray beside an orchid and a round mirror'],
    wellness: [IMG.side.wellness, 'Rolled linen towels, oils and frangipani on a limestone ledge beside a plunge pool'],
    longevity: [IMG.side.longevity, 'A linen daybed on a shaded terrace with a robe, water and citrus beside a lap pool'],
    travel: [IMG.side.travel, 'Breakfast for two on a villa terrace above a turquoise bay, a yacht at anchor below'],
    sustainability: [IMG.side.sustainability, 'Handmade ceramics, woven baskets and undyed linen on limestone shelves'],
    lifestyle: [IMG.side.lifestyle, 'A place setting with a rosemary-tied napkin, white roses and candles beside a pool at dusk']
  };
  /* each world has its own door in the gallery: the same door, opened, is that world's full-width image */
  var MOMENT = IMG.door;

  function world(w) {
    var C = COPY.world, i = WORLDS.indexOf(w), nx = WORLDS[(i + 1) % WORLDS.length], n = 2;
    var num = function () { n += 1; return ('0' + (n - 1)).slice(-2); };
    var out = pageHero({ img: w.img, alt: w.alt, video: w.video, label: ['01', C.label + ' ' + w.num], h: w.title, p: w.promise, num: w.num, extra: fnote(w.foot, 'style="--d:.45s"') });

    out += sec({ tone: 'light' }, '<div class="wrap split"><div class="split-copy">' + label([num(), C.introLabel]) +
      '<p class="lead" data-r style="font-size:clamp(1.35rem,2.1vw,2rem);line-height:1.3">' + esc(w.intro[0]) + '</p><p data-r>' + esc(w.intro[1]) + '</p></div>' +
      '<div class="split-media">' + archFig(SIDE[w.id][0], SIDE[w.id][1]) + '</div></div>');

    if (w.list) {
      var cats = w.categories.map(function (cat) {
        var all = SERVICES.filter(function (s) { return s.world === w.id && s.cat === cat; });
        return '<div class="svc-cat"><div class="svc-head" data-r><h3>' + esc(cat) + '</h3><span>' + COPY.services.count(all.length) + '</span></div><ul class="svc-list">' +
          all.slice(0, w.categories.length > 2 ? 3 : 5).map(function (s) { return svcRow(s, w); }).join('') + '</ul></div>';
      }).join('');
      out += sec({ tone: 'light', surface: 'stone' }, '<div class="wrap">' + label([num(), C.servicesLabel]) + '<div style="margin-top:20px">' + hl(C.servicesH, 'h2', 'h-sec') + '</div>' +
        (w.note ? '<p class="note" data-r style="margin-top:24px">' + esc(w.note) + '</p>' : '') + cats +
        '<div data-r style="margin-top:40px">' + tlink(C.fullMenu, '#services', 'data-filter-world="' + w.id + '"') + '</div></div>');
    } else {
      out += sec({ tone: 'light', surface: 'stone' }, '<div class="wrap stack stack--lg"><div class="stack"><span class="flag" data-r>' + C.draft + '</span>' + label([num(), C.principlesLabel]) + hl(C.principlesH, 'h2', 'h-sec') + '</div>' +
        '<ul class="principles">' + w.principles.map(function (p, k) { return '<li data-r style="--d:' + (k * 0.06) + 's"><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></li>'; }).join('') + '</ul></div>');
    }

    if (w.id === 'travel') { var TF = COPY.travelForm; out += sec({ tone: 'dark', attrs: 'data-nopill' }, '<div class="wrap split" style="align-items:center"><div class="split-copy">' + label([num(), TF.label[1]]) + hl(TF.ctaH, 'h2', 'h-sec') + '</div><div class="split-media stack" style="max-width:none"><p class="lead" data-r>' + esc(TF.ctaP) + '</p><div data-r>' + btn(TF.cta, '#travel-discovery', '', 'data-track="travel_form_click"') + '</div></div></div>'); }
    var sg = sigWorldSec(w, ('0' + n).slice(-2)); if (sg) { n += 1; out += sg; }
    out += sec({ cls: 'moment', tone: 'dark', surface: 'deep', attrs: 'data-media' }, '<div class="moment-media" aria-hidden="true"><div class="par">' + img(MOMENT[w.id], '', '', '100vw') + '</div><i class="edge edge-t"></i><i class="edge edge-b"></i></div>' +
      '<div class="wrap"><p class="quote hl" data-r>' + inlineEm(w.moment) + '</p></div>');

    var short = w.id === 'lifestyle' ? 'Lifestyle' : w.name;
    out += ctaBand({
      pre: w.onLocation ? '<div class="onloc" style="width:100%;text-align:left;margin-bottom:clamp(40px,6vw,88px)">' + hl(C.onLocH, 'h2', 'h-3 h-onloc') + '<p data-r>' + C.onLocP + '</p></div>' : '',
      h: C.beginH.map(function (l) { return l.replace('{world}', short); }), p: C.beginP,
      buttons: btn(CM.begin, '#begin', 'btn--lg', 'data-ctx-world="' + w.id + '"')
    });
    out += nextPanel({ route: nx.route, label: C.label + ' ' + nx.num, h: nx.title, world: nx, shared: true });
    return { title: w.name + ' | Greencastle Life', desc: w.promise + ' Arranged by your Greencastle Life concierge in Miami.', path: w.path, html: out };
  }

  /* ============================================== SIGNATURE EXPERIENCES */
  /* Greencastle's own collection (COPY.signature, edited in the site editor). Hidden entries and a switched-off section render nothing. */
  var SIG = COPY.signature || {};
  var sigOn = function () { return !!(SIG.enabled && SIG.services && SIG.services.length); };
  var sigList = function (atelier) { return SIG.services.filter(function (s) { return s.show !== false && s.atelier === atelier; }); };
  var sigPrice = function (s) {
    if (!SIG.showPrices || !(Number(s.price) > 0)) return SIG.rateNote;
    return (s.priceFrom ? SIG.from + ' ' : '') + '$' + Number(s.price).toLocaleString('en-US');
  };
  function sigCard(s, A, i, plain) {
    var soon = !!s.comingSoon, cta = soon ? SIG.ctaSoon : SIG.ctaNow;
    return '<li class="sig-card' + (soon ? ' is-soon' : '') + '"' + (plain ? '' : ' data-r style="--d:' + ((i % 3) * 0.08) + 's"') + ' data-text="' + esc((s.name + ' ' + s.sub + ' ' + s.text + ' ' + A.name + ' ' + SIG.teaser.label).toLowerCase()) + '">' +
      '<p class="sig-status">' + esc(soon ? SIG.statusSoon : SIG.statusNow) + '</p>' +
      '<h4>' + esc(s.name) + '</h4>' + (s.sub ? '<p class="sig-sub">' + esc(s.sub) + '</p>' : '') +
      '<p class="sig-text">' + esc(s.text) + '</p>' +
      '<p class="sig-meta"><span>' + esc(s.duration) + '</span><span>' + esc(sigPrice(s)) + '</span></p>' +
      tlink(cta, '#begin', (A.world ? 'data-ctx-world="' + A.world + '" ' : '') + 'data-ctx-service="' + esc(s.name) + '" data-track="service_click" aria-label="' + esc(cta + ': ' + s.name) + '"') + '</li>';
  }
  /* the premium block inside a Services group: every atelier that belongs to that world ('' = the collection's own group) */
  function sigBlock(worldId) {
    if (!sigOn()) return '';
    var parts = SIG.ateliers.filter(function (A) { return (A.world || '') === worldId && A.id !== 'finishing'; }).map(function (A) {
      var list = sigList(A.id); if (!list.length) return '';
      return '<div class="sig-at"><div class="sig-at-head"><h3>' + esc(A.name) + '</h3><p>' + esc(A.line) + '</p></div><ul class="sig-grid">' + list.map(function (s, i) { return sigCard(s, A, i, true); }).join('') + '</ul></div>';
    }).join('');
    return parts ? '<div class="sig-block" data-tone="dark" data-surface="deep"><p class="label">' + esc(SIG.teaser.label) + '</p>' + parts + '</div>' : '';
  }
  /* the block a world page shows: its own ateliers, available experiences first, three at most */
  function sigWorldSec(w, num) {
    if (!sigOn()) return '';
    var picks = [];
    SIG.ateliers.forEach(function (A) { if (A.world === w.id) sigList(A.id).forEach(function (s) { picks.push([s, A]); }); });
    if (!picks.length) return '';
    picks = picks.filter(function (x) { return !x[0].comingSoon; }).concat(picks.filter(function (x) { return x[0].comingSoon; })).slice(0, 3);
    return sec({ cls: 'sig-sec', tone: 'dark', surface: 'deep', label: SIG.world.label, attrs: 'data-nopill' },
      '<div class="wrap stack stack--lg"><div class="stack">' + label([num, SIG.world.label]) + hl(SIG.world.h, 'h2', 'h-sec') + '</div>' +
      '<ul class="sig-grid">' + picks.map(function (x, i) { return sigCard(x[0], x[1], i); }).join('') + '</ul>' +
      '<div data-r>' + tlink(SIG.world.cta, '#services', 'data-filter-world="' + w.id + '"') + '</div></div>');
  }

  /* ============================================================ SERVICES */
  function services() {
    var C = COPY.services, listed = WORLDS.filter(function (w) { return w.list; });
    var groups = listed.map(function (w) {
      return '<section class="svc-world svc-world--' + w.id + '" id="sw-' + w.id + '" data-world="' + w.id + '"><header class="svc-banner"><img src="' + IMG.door[w.id].replace('.webp', '-1280.webp') + '" alt="" loading="lazy" decoding="async"><div><span class="num" aria-hidden="true">' + w.num + '</span><h2 class="hl">' + esc(w.name) + '</h2><p>' + esc(w.promise) + '</p></div></header>' +
        sigBlock(w.id) +
        w.categories.map(function (cat) {
          var all = SERVICES.filter(function (s) { return s.world === w.id && s.cat === cat; });
          return '<div class="svc-cat"><div class="svc-head"><h3>' + esc(cat) + '</h3><a href="#' + w.route + '">' + esc(w.name) + '</a></div><ul class="svc-list">' + all.map(function (s) { return svcRow(s, w); }).join('') + '</ul></div>';
        }).join('') + '</section>';
    }).join('');
    /* the collection's own group: private experiences and the finishing touches */
    if (sigOn()) {
      var fin = sigList('finishing'), own = sigBlock('');
      if (own || fin.length) groups += '<section class="svc-world svc-world--signature" id="sw-signature" data-world="signature"><header class="svc-banner"><img src="' + IMG.velvet.replace('.webp', '-1280.webp') + '" alt="" loading="lazy" decoding="async"><div><h2 class="hl">' + esc(SIG.teaser.label) + '</h2><p>' + esc(SIG.teaser.p) + '</p></div></header>' + own +
        (fin.length ? '<div class="sig-fin"><div class="svc-head"><h3>' + esc(SIG.ateliers.filter(function (A) { return A.id === 'finishing'; })[0].name) + '</h3><span>' + esc(SIG.finishingNote) + '</span></div><ul class="sig-extras">' + fin.map(function (s) {
          return '<li class="sig-card sig-card--row" data-text="' + esc((s.name + ' ' + SIG.teaser.label).toLowerCase()) + '"><h4>' + esc(s.name) + '</h4><span>' + esc(s.duration) + (SIG.showPrices && Number(s.price) > 0 ? ' · ' + esc(sigPrice(s)) : '') + '</span></li>'; }).join('') + '</ul></div>' : '') + '</section>';
    }
    var html = sec({ cls: 'lhero', tone: 'light' }, '<div class="wrap">' + label(C.label) + hl(C.h, 'h1', 'h-hero') + '<p class="lead" data-r style="--d:.3s">' + C.lead + '</p></div>') +
      sec({ cls: 'svc-sec', tone: 'light', attrs: 'style="padding-top:0"' },
        '<div class="tools" data-tone="light"><div class="wrap tools-in">' +
          '<div class="tools-row"><label class="search"><span class="sr-only">' + C.search + '</span><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="7" cy="7" r="5"/><path d="M11 11l4 4"/></svg><input type="search" id="svcSearch" placeholder="' + C.search + '" autocomplete="off" enterkeyhint="search"></label></div>' +
          '<div class="chips" role="group" aria-label="Service types"><button class="chip" type="button" aria-pressed="true" data-fw="all">' + C.all + '</button>' +
            listed.map(function (w) { return '<button class="chip" type="button" aria-pressed="false" data-fw="' + w.id + '">' + esc(w.name) + '</button>'; }).join('') +
            '<button class="chip" type="button" aria-pressed="false" data-fh>' + CM.atHome + '</button>' + (sigOn() ? '<button class="chip chip--sig" type="button" aria-pressed="false" data-fs>' + esc(SIG.teaser.label) + '</button>' : '') + '</div>' +
        '</div></div>' +
        '<div class="wrap" id="svcWrap"><p class="label" id="svcCount" role="status" aria-live="polite" style="padding-top:28px"></p>' + groups +
          '<div class="svc-empty" id="svcEmpty" hidden><p class="lead">' + C.empty[0] + '</p><p>' + C.empty[1] + '</p><button class="tlink" type="button" id="svcClear"><span>' + C.clear + '</span>' + h.ARR + '</button></div>' +
          '<p class="note" style="margin-top:56px">' + C.note + '</p>' + (sigOn() ? '<p class="note" style="margin-top:12px">' + esc(SIG.note) + '</p>' : '') + '</div>') +
      nextPanel({ route: 'zeal', label: C.next.label, h: C.next.h, img: G.IMG_M.e, cta: C.next.cta, attrs: 'data-track="membership_click"' });
    return { title: C.title, desc: C.desc, path: '/services', html: html, init: initServices };
  }
  /* Services: every type stays on the page. A type chip takes you to the top of that group;
     "at home" and search narrow the list. Nothing re-flows under the cursor mid-animation. */
  function initServices(root) {
    var C = COPY.services, rows = $$('.svc', root), sigs = $$('.sig-card', root), state = { home: false, q: '', sig: !!G.servicesSig }, startAt = G.servicesFilter || '';
    G.servicesFilter = null; G.servicesSig = false;
    var count = $('#svcCount', root), empty = $('#svcEmpty', root), input = $('#svcSearch', root), wrap = $('#svcWrap', root), tools = $('.tools', root);
    var chips = $$('[data-fw]', root), worlds = $$('.svc-world', root), current = 'all', jumping = false, jumpT;
    var mark = function (id) { if (id === current) return; current = id; chips.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.fw === id)); });
      var on = chips.filter(function (b) { return b.dataset.fw === id; })[0], box = on && on.parentNode;
      if (box && box.scrollWidth > box.clientWidth) box.scrollTo({ left: Math.max(0, on.offsetLeft - 24), behavior: env.RM ? 'auto' : 'smooth' }); };
    var offset = function () { return tools.offsetHeight + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr-h')) || 72) + 12; };
    function apply() {
      var q = state.q.trim().toLowerCase(), n = 0;
      rows.forEach(function (r) { var ok = !state.sig && (!state.home || r.dataset.home === '1') && (!q || r.dataset.text.indexOf(q) > -1); r.classList.toggle('is-gone', !ok); if (ok) n++; });
      sigs.forEach(function (r) { var ok = !state.home && (!q || r.dataset.text.indexOf(q) > -1); r.classList.toggle('is-gone', !ok); if (ok) n++; });
      $$('.svc-cat', root).forEach(function (c) { c.classList.toggle('is-gone', !$('.svc:not(.is-gone)', c)); });
      $$('.sig-at, .sig-block, .sig-fin', root).forEach(function (c) { c.classList.toggle('is-gone', !$('.sig-card:not(.is-gone)', c)); });
      worlds.forEach(function (w) { w.classList.toggle('is-gone', !$('.svc:not(.is-gone), .sig-card:not(.is-gone)', w)); });
      count.textContent = C.count(n); empty.hidden = n > 0;
      $('[data-fh]', root).setAttribute('aria-pressed', String(state.home));
      var fs = $('[data-fs]', root); if (fs) fs.setAttribute('aria-pressed', String(state.sig));
      chips.forEach(function (b) { if (b.dataset.fw === 'all') return; var w = document.getElementById('sw-' + b.dataset.fw); b.disabled = !!(w && w.classList.contains('is-gone')); });
      ScrollTrigger.refresh();
    }
    /* go to the top of a group (or of the whole list) and stay there */
    function go(id, immediate) {
      var t = id === 'all' ? wrap : document.getElementById('sw-' + id); if (!t) return;
      if (t.classList.contains('is-gone')) { state = { home: false, q: '', sig: false }; input.value = ''; apply(); }
      jumping = true; clearTimeout(jumpT); mark(id);
      var y = Math.max(0, G.scroll.topOf(t) - offset() + (id === 'all' ? 0 : parseFloat(getComputedStyle(t).paddingTop) - 8));
      var far = Math.abs(y - window.scrollY) > window.innerHeight * 3;
      if (immediate || env.RM || far) {
        /* a long way off: cut there behind a quick fade instead of racing past the whole menu */
        if (!immediate && !env.RM) gsap.fromTo(wrap, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: 'power1.out', overwrite: true, clearProps: 'opacity' });
        G.scroll.to(y, { immediate: true }); jumpT = setTimeout(function () { jumping = false; }, 250);
      } else { G.scroll.to(y, { duration: 0.9 }); jumpT = setTimeout(function () { jumping = false; }, 1100); }
    }
    /* after narrowing the list, never leave the visitor stranded below it */
    function settle() { var top = G.scroll.topOf(wrap) - offset(); if (window.scrollY > top) { G.scroll.to(Math.max(0, top), { immediate: true }); } if (!env.RM) gsap.fromTo(wrap, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power1.out', overwrite: true, clearProps: 'opacity' }); }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fw]'); if (b) { go(b.dataset.fw); return; }
      if (e.target.closest('[data-fh]')) { state.home = !state.home; if (state.home) state.sig = false; apply(); settle(); return; }
      if (e.target.closest('[data-fs]')) { state.sig = !state.sig; if (state.sig) state.home = false; apply(); settle(); return; }
      if (e.target.closest('#svcClear')) { state = { home: false, q: '', sig: false }; input.value = ''; apply(); settle(); input.focus(); return; }
    });
    var deb; input.addEventListener('input', function () { clearTimeout(deb); deb = setTimeout(function () { state.q = input.value; apply(); settle(); }, 160); });
    /* the chip for the group you are reading lights up as you scroll */
    worlds.forEach(function (w) {
      if (w.dataset.world === 'signature') return;
      ScrollTrigger.create({ trigger: w, start: function () { return 'top ' + (offset() + 60) + 'px'; }, end: function () { return 'bottom ' + (offset() + 60) + 'px'; },
        onToggle: function (self) { if (jumping) return; if (self.isActive) mark(w.dataset.world); else if (w === worlds[0] && self.direction < 0) mark('all'); } });
    });
    apply();
    if (startAt && startAt !== 'all') requestAnimationFrame(function () { go(startAt, true); });
  }

  /* ========================================================== MEMBERSHIP */
  function zeal() {
    var Z = COPY.zeal, M = COPY.membership, A = COPY.about, Zs = { tone: 'dark', surface: 'zeal' };
    var z = function (o, inner) { return sec(Object.assign({}, Zs, o), inner); };
    var inv = 'data-ctx-membership="1" data-track="membership_click"';
    var moment = function (m, flip, src) {
      return z({ cls: 'moment zmoment' + (flip ? ' zmoment--r' : ''), attrs: 'data-media' },
        '<div class="moment-media" aria-hidden="true"><div class="par">' + img(src, '', '', '100vw') + '</div><i class="edge edge-t"></i><i class="edge edge-b"></i></div>' +
        '<div class="wrap"><p class="label" data-r>' + esc(m.label) + '</p>' + hl(m.h, 'h2', 'h-sec') +
        '<ul class="zlines">' + m.lines.map(function (l, i) { return '<li data-r style="--d:' + (0.1 + i * 0.1) + 's">' + esc(l) + '</li>'; }).join('') + '</ul></div>');
    };
    var html = pageHero({ cls: 'phero--zeal', surface: 'zeal', img: IMG.e, video: VID.e, alt: 'A lantern-lit teak door standing ajar in a plaster wall at dusk',
        pre: '<p class="zeal-word" data-r>ZEAL</p><p class="zeal-by" data-r style="--d:.1s">' + esc(Z.by) + '</p>',
        h: Z.hero.h, p: Z.hero.p,
        extra: '<div class="row" data-r style="--d:.45s">' + btn(CM.invite, '#zeal-invitation', '', inv) + '<button type="button" class="btn btn--line" data-mag data-scroll="#tiers"><span>' + esc(Z.hero.levels) + '</span>' + h.ARR + '</button></div>' }) +
      z({ surface: 'zeal-char' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['01', Z.member.label]) + hl(Z.member.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media" style="max-width:none"><p class="lead" data-r>' + Z.member.p + '</p><p class="note" data-r style="margin-top:18px">' + Z.member.note + '</p></div></div>') +
      z({ cls: 'zworld' }, '<div class="wrap stack stack--lg"><div class="stack">' + label(['02', Z.world.label]) + hl(Z.world.h, 'h2', 'h-sec') + '</div>' +
        '<ul class="zworld-list">' + Z.world.list.map(function (w, i) {
          var W = worldById(w[3]);
          return '<li data-r style="--d:' + (i * 0.08) + 's"><a href="#' + w[2] + '" data-cursor="' + CM.enter + '"><span class="zworld-fig">' + worldImg(W, '', '(max-width: 760px) 44vw, 22vw') + '</span><span class="num" aria-hidden="true">0' + (i + 1) + '</span><h3>' + esc(w[0]) + '</h3><p>' + esc(w[1]) + '</p></a></li>';
        }).join('') + '</ul></div>') +
      moment(Z.moments[0], false, IMG.zealRhythm) +
      tiersSec('03', 'tiers', 'zeal-bronze') +
      moment(Z.moments[1], true, IMG.zealMoments) +
      z({ surface: 'zeal-char' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['04', Z.journey.label]) + hl(Z.journey.h, 'h2', 'h-sec') + '</div><div class="split-media" style="max-width:none">' + stepsHTML(M.how.steps) + '</div></div>') +
      z({ surface: 'zeal-green' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['05', Z.standard.label]) + hl(Z.standard.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media" style="max-width:none"><ul class="zstd">' + Z.standard.list.map(function (s, i) { return '<li data-r style="--d:' + (i * 0.08) + 's"><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></li>'; }).join('') + '</ul></div></div>') +
      z({ cls: 'zpartner', surface: 'zeal-bronze' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['06', Z.partner.label]) + hl(Z.partner.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media" style="max-width:none"><ul class="points">' + Z.partner.list.map(function (p, i) { return '<li data-r style="--d:' + (i * 0.05) + 's"><span class="num" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(p) + '</span></li>'; }).join('') + '</ul>' +
        '<p data-r style="margin-top:22px">' + Z.partner.p + '</p><div data-r style="margin-top:18px">' + tlink(Z.partner.cta, '#begin', 'data-ctx-who="partner" data-track="partner_click"') + '</div></div></div>') +
      z({ surface: 'zeal-char' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['07', Z.founder.label]) + hl(A.founder.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media" style="max-width:none"><p class="lead" data-r>' + A.founder.p + '</p><p data-r style="margin-top:18px"><strong style="font-weight:500;color:var(--fg)">' + A.founder.name + '</strong><br>' + A.founder.role + '</p></div></div>') +
      z({ surface: 'zeal-flat' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(['08', Z.faqLabel]) + hl(Z.faqH, 'h2', 'h-sec') + '</div><div class="split-media" style="max-width:none"><div class="faq">' +
        M.faq.items.map(function (f, i) {
          return '<div class="faq-item"><h3 style="margin:0"><button class="faq-q" type="button" aria-expanded="false" aria-controls="faq' + i + '" id="faqb' + i + '"><span>' + esc(f[0]) + '</span><i aria-hidden="true"></i></button></h3>' +
            '<div class="faq-a" id="faq' + i + '" role="region" aria-labelledby="faqb' + i + '"><div><p>' + esc(f[1]) + '</p></div></div></div>';
        }).join('') + '</div></div></div>') +
      ctaBand({ tone: 'dark', surface: 'zeal-bronze', pre: '<p class="zeal-word zeal-word--sm" data-r aria-hidden="true">ZEAL</p>', h: Z.cta.h, p: Z.cta.p, buttons: btn(CM.invite, '#zeal-invitation', 'btn--lg', inv), note: COPY.home.membership.note }) +
      affiliateSec('dark', 'zeal-flat') +
      nextPanel({ route: 'services', label: Z.next.label, h: Z.next.h, img: IMG.velvet, cta: Z.next.cta });
    return { title: Z.title, desc: Z.desc, path: '/zeal', html: html };
  }

  /* ================================================== COMPANIES & HOTELS */
  function companies() {
    var C = COPY.companies;
    var pts = function (a) { return '<ul class="points">' + a.map(function (p, i) { return '<li data-r style="--d:' + (i * 0.05) + 's"><span class="num" aria-hidden="true">' + (i + 1) + '</span><span>' + esc(p) + '</span></li>'; }).join('') + '</ul>'; };
    var html = pageHero({ img: IMG.corporate, alt: 'A hotel suite overlooking Biscayne Bay and the Miami skyline at blue hour', video: VID.corporate, label: C.hero.label, h: C.hero.h, p: C.hero.p }) +
      sec({ tone: 'light' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(C.company.label) + hl(C.company.h, 'h2', 'h-sec') + C.company.p.map(function (p) { return '<p data-r>' + p + '</p>'; }).join('') +
        '<div data-r>' + btn(C.company.cta, '#begin', '', 'data-ctx-who="company"') + '</div></div>' +
        '<div class="split-media" style="max-width:none">' + pts(C.company.points) + '<p class="label" data-r style="margin:36px 0 4px">' + C.company.programsLabel + '</p>' +
        '<ul class="svc-list">' + C.company.programs.map(function (p) { return '<li class="svc svc--bare"><h4>' + esc(p) + '</h4><div class="svc-meta"><b>Book with your concierge</b></div></li>'; }).join('') + '</ul></div></div>') +
      sec({ tone: 'light', surface: 'stone' }, '<div class="wrap split split--flip" style="align-items:start"><div class="split-copy">' + label(C.hotel.label) + hl(C.hotel.h, 'h2', 'h-sec') + C.hotel.p.map(function (p) { return '<p data-r>' + p + '</p>'; }).join('') + pts(C.hotel.points) +
        '<div data-r>' + btn(C.hotel.cta, '#begin', '', 'data-ctx-who="hotel"') + '</div></div>' +
        '<div class="split-media">' + archFig(IMG.hotelSuite, 'A massage table prepared beside floor-to-ceiling windows in an oceanfront hotel suite') + '</div></div>') +
      sec({ cls: 'chapter', tone: 'light' }, '<div class="wrap"><div class="chapter-head stack">' + label(C.onsite.label) + hl(C.onsite.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + C.onsite.p + '</p></div>' +
        '<figure class="wide wide-media" data-r><div class="par">' + img(IMG.band, 'A team wellness morning set up on a planted rooftop terrace above Biscayne Bay', '', '100vw') + '</div></figure>' +
        '<ul class="principles onsite-list">' + C.onsite.list.map(function (p, k) { return '<li data-r style="--d:' + (k * 0.06) + 's"><span class="num" aria-hidden="true">0' + (k + 1) + '</span><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p></li>'; }).join('') + '</ul></div>') +
      sec({ tone: 'dark', attrs: 'data-nopill' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(C.how.label) + hl(C.how.h, 'h2', 'h-sec') +
        '<div class="row" data-r>' + btn(C.company.cta, '#begin', '', 'data-ctx-who="company"') + btn(C.hotel.cta, '#begin', 'btn--line', 'data-ctx-who="hotel"') + '</div></div>' +
        '<div class="split-media" style="max-width:none">' + stepsHTML(C.how.steps) + '</div></div>') +
      affiliateSec('light', 'stone') +
      nextPanel({ route: 'about', label: C.next.label, h: C.next.h, img: IMG.aboutHero });
    return { title: C.title, desc: C.desc, path: '/companies-and-hotels', html: html };
  }

  /* =============================================================== ABOUT */
  function about() {
    var C = COPY.about;
    var media = [[IMG.aboutApproach, 'An empty lounge chair with an open book and a coffee beside a still pool in morning light'], [IMG.aboutPartners, 'A specialist\u2019s shears, brushes and tools laid out precisely on a linen cloth'], null, [IMG.aboutPlace, 'A timber boardwalk through coastal mangroves toward open turquoise water, a basket of cut herbs on the rail']];
    var tones = [{ tone: 'light' }, { tone: 'light', surface: 'stone' }, { tone: 'dark' }, { tone: 'light' }];
    var html = pageHero({ img: IMG.aboutHero, alt: 'A concierge desk with an open notebook, a brass bell and a key, a sunlit pool and palms beyond', label: C.hero.label, h: C.hero.h, p: C.hero.p }) +
      C.chapters.map(function (c, i) {
        return sec(Object.assign({ cls: 'chapter' }, tones[i]), '<div class="wrap"><div class="chapter-head stack">' + label(c.label) + hl(c.h, 'h2', 'h-sec') + '</div>' +
          '<div class="chapter-body">' + c.p.map(function (p, k) { return '<p data-r' + (k ? '' : ' class="lead"') + '>' + p + '</p>'; }).join('') + '</div>' +
          (media[i] ? '<figure class="wide wide-media" data-r><div class="par">' + img(media[i][0], media[i][1], '', '100vw') + '</div></figure>' : '') +
          (c.quote ? '<p class="quote hl" data-r>' + inlineEm(c.quote) + '</p>' : '') + '</div>');
      }).join('') +
      sec({ cls: 'founder', id: 'founder', tone: 'light', surface: 'stone' }, '<div class="wrap split split--flip" style="align-items:start">' +
        '<div class="split-copy">' + label(C.founder.label) + hl(C.founder.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + C.founder.p + '</p>' + C.founder.more.map(function (t) { return '<p data-r>' + t + '</p>'; }).join('') +
          '<div class="founder-note" data-r><p class="label">' + C.founder.noteLabel + '</p><p class="founder-words">' + C.founder.note + '</p><p class="founder-sig"><span>' + C.founder.name + '</span>' + C.founder.role + '</p></div>' +
          '<div data-r>' + tlink(C.founder.cta, '#contact') + '</div></div>' +
        '<div class="split-media"><figure class="arch founder-arch" data-r><div class="founder-mono" aria-hidden="true"><span>' + C.founder.mono + '</span></div><figcaption>' + C.founder.name + '<br><small>' + C.founder.role + '</small></figcaption></figure></div></div>' +
        '<div class="wrap"><p class="quote hl" data-r style="margin-top:clamp(48px,7vw,104px)">' + inlineEm(C.founder.quote) + '</p></div>') +
      ctaBand({ tone: 'light', surface: 'stone', h: COPY.home.begin.h, p: COPY.home.begin.p, buttons: btn(CM.begin, '#begin', 'btn--lg') }) +
      nextPanel({ route: 'zeal', label: C.next.label, h: C.next.h, img: G.IMG_M.e, attrs: 'data-track="membership_click"' });
    return { title: C.title, desc: C.desc, path: '/about', html: html };
  }

  /* ============================================================= CONTACT */
  /* Affiliates: one invitation, shown on the Companies and ZEAL pages */
  function affiliateSec(tone, surface) {
    var F = COPY.affiliate;
    return sec({ cls: 'aff', tone: tone, surface: surface, label: F.label, attrs: 'data-nopill' },
      '<div class="wrap split" style="align-items:center"><div class="split-copy"><p class="label" data-r>' + esc(F.label) + '</p>' + hl(F.h, 'h2', 'h-sec') + '<p class="lead" data-r style="margin-top:28px">' + esc(F.p) + '</p><div data-r style="margin-top:28px">' + btn(F.cta, '#begin', '', 'data-ctx-who="partner" data-track="partner_click"') + '</div></div>' +
      '<div class="split-media">' + archFig(IMG.sideAffiliate, 'A travertine console with folded linen, a brass bowl and a monstera leaf beside an arched doorway to a garden') + '</div></div>');
  }

  /* ========================================================== PHILOSOPHY */
  function philosophy() {
    var P = COPY.philosophy, T = P.intent, S = P.standard, B = P.begin;
    var html = pageHero({ quiet: true, img: IMG.aboutPhilosophy, alt: '', label: P.hero.label, h: P.hero.h, p: P.hero.p, extra: fnote(COPY.home.welcome.foot, 'style="--d:.45s"') }) +
      sec({ tone: 'light' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(T.label) + fnote(T.foot) + hl(T.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media stack" style="max-width:none"><p class="lead" data-r style="font-size:clamp(1.35rem,2.1vw,2rem);line-height:1.3">' + esc(T.lead) + '</p>' + T.p.map(function (x) { return '<p data-r>' + esc(x) + '</p>'; }).join('') + '</div></div>') +
      sec({ cls: 'pillars', tone: 'light', surface: 'stone' }, '<div class="wrap"><ul class="pillar-list">' + P.pillars.map(function (x, i) { return '<li data-r style="--d:' + (i * 0.1) + 's"><span class="num" aria-hidden="true">0' + (i + 1) + '</span><h3>' + esc(x) + '</h3></li>'; }).join('') + '</ul></div>') +
      sec({ cls: 'moment', tone: 'dark', surface: 'deep', attrs: 'data-media' }, '<div class="moment-media" aria-hidden="true"><div class="par">' + img(IMG.aboutTable, '', '', '100vw') + '</div><i class="edge edge-t"></i><i class="edge edge-b"></i></div>' +
        '<div class="wrap">' + fnote(P.moment.foot) + '<p class="quote hl" data-r>' + inlineEm(P.moment.quote) + '</p></div>') +
      sec({ tone: 'light' }, '<div class="wrap split" style="align-items:start"><div class="split-copy">' + label(S.label) + fnote(S.foot) + hl(S.h, 'h2', 'h-sec') + '</div>' +
        '<div class="split-media stack" style="max-width:none"><p class="lead" data-r>' + esc(S.p) + '</p><div data-r>' + tlink(S.cta, '#worlds-sustainability') + '</div></div></div>') +
      ctaBand({ tone: 'dark', surface: 'deep', pre: fnote(B.foot), h: B.h, p: B.p, buttons: btn(CM.begin, '#begin', 'btn--lg') + btn(B.cta2, '#zeal', 'btn--line', 'data-track="membership_click"') });
    return { title: P.title, desc: P.desc, path: '/philosophy', html: html };
  }

  /* ==================================================== TRAVEL DISCOVERY */
  /* One long page, not a wizard: people fill this in with their plans in front of them. Sent through window.submitIntake. */
  function travelForm() {
    var F = COPY.travelForm, Q = G.TRAVEL_Q, K = F.contact;
    var field = function (f, pre) {
      var id = pre + f.id, help = f.help ? '<p class="tf-help" id="' + id + 'h">' + esc(f.help) + '</p>' : '';
      if (f.options) {
        return '<div class="tf-q" role="group" aria-labelledby="' + id + 'l"><p class="lab" id="' + id + 'l">' + esc(f.label) + '</p>' + help + '<div class="opts opts--sm">' + f.options.map(function (o) {
          return '<button type="button" class="opt" aria-pressed="false" data-f="' + f.id + '"' + (f.single ? ' data-single' : '') + ' data-v="' + esc(o) + '"><span>' + esc(o) + '</span></button>'; }).join('') + '</div>' +
          (f.other ? '<div class="field" style="max-width:420px;margin-top:14px"><label for="' + id + 'o">' + esc(f.other) + '</label><input id="' + id + 'o" type="text" maxlength="200" data-k="' + f.id + 'Other"></div>' : '') + '</div>';
      }
      return '<div class="tf-q field"><label for="' + id + '">' + esc(f.label) + '</label>' + help + '<textarea id="' + id + '" rows="3" maxlength="2000" data-k="' + f.id + '"' + (f.help ? ' aria-describedby="' + id + 'h"' : '') + '></textarea></div>';
    };
    var contact = function (pre) {
      return '<div class="tf-row"><div class="tf-q field"><label for="' + pre + 'name">' + esc(K.name) + '</label><input id="' + pre + 'name" type="text" autocomplete="name" maxlength="120" data-k="name"></div>' +
        '<div class="tf-q field"><label for="' + pre + 'email">' + esc(K.email) + '</label><input id="' + pre + 'email" type="email" autocomplete="email" inputmode="email" maxlength="160" data-k="email"></div>' +
        '<div class="tf-q field"><label for="' + pre + 'phone">' + esc(K.phone) + '</label><input id="' + pre + 'phone" type="tel" autocomplete="tel" inputmode="tel" maxlength="40" data-k="phone"></div></div>' +
        field({ id: 'reach', label: K.reach, options: K.reachOptions }, pre);
    };
    var form = function (mode, secs, on) {
      var pre = 'tf' + mode;
      return '<form class="tf" data-mode="' + mode + '" novalidate' + (on ? '' : ' hidden') + '>' + secs.map(function (g, i) {
        return '<fieldset class="tf-sec"><legend><span class="num" aria-hidden="true">0' + (i + 1) + '</span>' + esc(g.title) + (g.optional ? ' <small>' + esc(F.optional) + '</small>' : '') + '</legend>' +
          (i === 0 ? contact(pre) : '') + g.fields.map(function (f) { return field(f, pre); }).join('') + '</fieldset>';
      }).join('') +
        '<p class="note">' + esc(F.privacy) + '</p>' +
        '<label class="tf-consent"><input type="checkbox" data-consent><span>' + esc(F.consent) + '<a class="ulink" href="#privacy">' + esc(F.consentLink) + '</a>.</span></label>' +
        '<p class="tf-err" role="alert"></p><div><button class="btn btn--lg" type="submit"><span>' + esc(F.send) + '</span>' + h.ARR + '</button></div></form>';
    };
    var html = pageHero({ quiet: true, img: worldById('travel').img, alt: '', label: F.label, h: F.h, p: F.lead }) +
      sec({ cls: 'tf-sec-wrap', tone: 'dark', surface: 'deep', attrs: 'data-nopill' }, '<div class="wrap tf-wrap">' +
        '<div class="tf-modes" role="group" aria-label="' + esc(F.label[1]) + '">' + F.modes.map(function (m, i) { return '<button type="button" class="chip" aria-pressed="' + (i ? 'false' : 'true') + '" data-tf-mode="' + i + '">' + esc(m) + '</button>'; }).join('') + '</div>' +
        '<p class="tf-modehelp" aria-live="polite">' + esc(F.modeHelp[0]) + '</p>' +
        form(0, Q.long, true) + form(1, [{ title: Q.long[0].title, fields: [] }].concat(Q.short), false) +
        '<div class="tf-done" hidden tabindex="-1">' + '<h2 class="tf-doneh">' + inlineEm(F.doneH.join(' ')) + '</h2>' + '<p class="lead">' + esc(F.doneP) + '</p><p class="note tf-dev" hidden>' + esc(F.doneDev) + '</p><div class="row">' + btn(COPY.notFound.home, '#home') + '</div></div>' +
      '</div>');
    return { title: F.title, desc: F.desc, path: '/travel-discovery', html: html, init: function (root) {
      var forms = $$('.tf', root), help = $('.tf-modehelp', root), done = $('.tf-done', root);
      $$('[data-tf-mode]', root).forEach(function (b) { b.addEventListener('click', function () {
        var m = +b.dataset.tfMode; $$('[data-tf-mode]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        forms.forEach(function (f, i) { f.hidden = i !== m; }); help.textContent = F.modeHelp[m]; if (window.ScrollTrigger) ScrollTrigger.refresh();
      }); });
      forms.forEach(function (f) {
        f.addEventListener('click', function (e) {
          var o = e.target.closest('.opt'); if (!o) return;
          var on = o.getAttribute('aria-pressed') !== 'true';
          if (o.hasAttribute('data-single')) $$('.opt[data-f="' + o.dataset.f + '"]', f).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
          o.setAttribute('aria-pressed', String(on));
        });
        f.addEventListener('submit', function (e) {
          e.preventDefault();
          var a = {}, err = $('.tf-err', f), sb = $('button[type=submit]', f);
          $$('[data-k]', f).forEach(function (el) { var v = el.value.trim(); if (v) a[el.dataset.k] = v; });
          $$('.opt[aria-pressed="true"]', f).forEach(function (o) { (a[o.dataset.f] = a[o.dataset.f] || []).push(o.dataset.v); });
          if (!a.name || !(a.email || a.phone)) { err.textContent = F.errRequired; ($('[data-k="' + (a.name ? 'email' : 'name') + '"]', f)).focus(); return; }
          if (!$('[data-consent]', f).checked) { err.textContent = F.errConsent; $('[data-consent]', f).focus(); return; }
          err.textContent = ''; sb.disabled = true; $('span', sb).textContent = F.sending + '\u2026';
          window.submitIntake({ form: f.dataset.mode === '1' ? 'vip-milestone-discovery' : 'travel-discovery', answers: a, consent: true, submittedAt: new Date().toISOString() }).then(function (res) {
            G.u.track('travel_form_completed', { form: f.dataset.mode });
            forms.forEach(function (x) { x.hidden = true; }); $('.tf-modes', root).hidden = true; help.hidden = true;
            done.hidden = false; $('.tf-dev', done).hidden = !(res && res.dev); done.focus({ preventScroll: true });
            G.scroll.to(Math.max(0, G.scroll.topOf(done) - 120), { duration: 0.8, immediate: env.RM });
          }, function () { sb.disabled = false; $('span', sb).textContent = F.send; err.textContent = F.fail; });
        });
      });
    } };
  }

  function contact() {
    var C = COPY.contact, F = G.CONFIG;
    var vals = ['<a href="tel:' + F.CONTACT_TEL + '">' + F.CONTACT_PHONE + '</a>', '<a href="mailto:' + F.CONTACT_EMAIL + '">' + F.CONTACT_EMAIL + '</a>', '<span>' + F.CONTACT_PLACE + '</span>'];
    var html = sec({ cls: 'lhero', tone: 'light' }, '<div class="wrap">' + label(C.hero.label) + hl(C.hero.h, 'h1', 'h-hero') + '<p class="lead" data-r style="max-width:34em">' + C.hero.p + '</p></div>') +
      sec({ tone: 'light', attrs: 'style="padding-top:clamp(24px,4vw,56px)"' }, '<div class="wrap"><ul class="contact-ways">' + C.ways.map(function (w, k) {
        return '<li data-r style="--d:' + (k * 0.08) + 's"><p class="label"><span>0' + (k + 1) + '</span> — ' + esc(w[0]) + '</p><p class="contact-val">' + vals[k] + '</p><p class="contact-sub">' + esc(w[1]) + '</p></li>'; }).join('') + '</ul></div>') +
      sec({ cls: 'begin-sec', tone: 'dark', surface: 'deep', attrs: 'data-nopill' }, '<div class="wrap">' + label(C.begin.label) + hl(C.begin.h, 'h2', 'h-sec') + '<p class="lead" data-r>' + C.begin.p + '</p><div data-r>' + btn(C.begin.cta, '#begin', 'btn--lg') + '</div></div>');
    return { title: C.title, desc: C.desc, path: '/contact', html: html };
  }

  /* =============================================================== LEGAL */
  /* a legal section is a list of paragraphs; lines that begin with a bullet are gathered into a list */
  function legalBody(b) {
    var out = '', ul = [];
    var flush = function () { if (ul.length) { out += '<ul>' + ul.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; ul = []; } };
    [].concat(b).forEach(function (t) { if (t.charAt(0) === '\u2022') ul.push(t.slice(1).trim()); else { flush(); out += '<p>' + esc(t) + '</p>'; } });
    flush(); return out;
  }
  function legal(key) {
    var L = COPY.legal, C = L[key];
    var html = sec({ cls: 'lhero', tone: 'light' }, '<div class="wrap">' + label(['01', key === 'privacy' ? 'Privacy' : 'Terms']) + hl(C.h, 'h1', 'h-hero') + '<p class="legal-meta" data-r>' + esc(L.updated) + '</p></div>') +
      sec({ tone: 'light', attrs: 'style="padding-top:clamp(24px,4vw,56px)"' }, '<div class="wrap"><div class="legal">' + (C.intro ? '<div data-r>' + legalBody(C.intro) + '</div>' : '') + C.sections.map(function (s, k) { return '<div data-r><h2><span class="num" aria-hidden="true">' + (k + 1) + '</span>' + esc(s[0]) + '</h2>' + legalBody(s[1]) + '</div>'; }).join('') +
        '<div data-r>' + tlink(COPY.notFound.home, '#home') + '</div></div></div>');
    return { title: C.title, desc: C.desc, path: '/' + key, html: html };
  }
  function notFound() {
    var C = COPY.notFound;
    var html = sec({ cls: 'nf', tone: 'dark', surface: 'deep', attrs: 'data-nopill' }, '<div class="wrap stack">' + label(['404', 'Not found']) + hl(C.h, 'h1', 'h-hero') + '<p class="lead" data-r>' + C.p + '</p>' +
      '<div class="row" data-r>' + btn(C.home, '#home') + btn(C.worlds, '#home', 'btn--line', 'data-goto="worlds"') + '</div></div>');
    return { title: C.title, desc: C.desc, path: '/404', html: html, noindex: true };
  }

  /* ------------------------------------------------------------ resolver */
  G.pages = {
    resolve: function (route) {
      if (route === 'home') return home();
      if (route === 'services') return services();
      if (route === 'zeal') return zeal();
      if (route === 'companies-and-hotels') return companies();
      if (route === 'about') return about();
      if (route === 'contact') return contact();
      if (route === 'philosophy') return philosophy();
      if (route === 'travel-discovery') return travelForm();
      if (route === 'signature') { G.servicesSig = true; return services(); }
      if (route === 'privacy' || route === 'terms') return legal(route);
      var m = route.match(/^worlds-([a-z]+)$/), w = m && worldById(m[1]);
      if (w) return world(w);
      return notFound();
    }
  };

  /* "See the full menu" on a world page opens Services filtered to that world */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-filter-world]');
    if (a) G.servicesFilter = a.dataset.filterWorld;
  }, true);
})();
