/* ==========================================================================
   Greencastle Life — "Begin": the conversational intake
   A full-screen layer with its own URL (#begin → /begin). One question per screen,
   a live profile card, full keyboard support. Sends one structured payload to
   window.submitIntake(payload) (see site.js).
   Rule: never ask medical or health questions. The only free-text fields are
   name, contact details, neighborhood / ZIP and the optional note.
   ========================================================================== */
(function () {
  'use strict';
  var G = window.GCL, COPY = G.COPY, C = COPY.intake, Q = C.q, WORLDS = G.WORLDS, CONFIG = G.CONFIG;
  var h = G.h, esc = h.esc, inlineEm = h.inlineEm, $ = G.u.$, $$ = G.u.$$, track = G.u.track;
  var BASE_STEPS = ['name', 'worlds', 'details', 'where', 'rhythm', 'who', 'when', 'contact', 'note'];
  var STEPS = BASE_STEPS.slice(), TOTAL = STEPS.length;
  /* A ZEAL membership request is the same conversation in ZEAL's black and gold, with one more question: the level. */
  function syncSteps() {
    STEPS = BASE_STEPS.slice();
    if (st.a.membership) STEPS.splice(STEPS.indexOf('who') + 1, 0, 'tier');
    TOTAL = STEPS.length;
    if (ink) ink.classList.toggle('ink--zeal', !!st.a.membership);
  }
  var ink, built = false, open = false, pushed = false, opener = null, prevTitle = '';
  var st, els = {};

  function fresh() {
    return { step: 0, started: false, done: false, sending: false, returnToReview: false, dev: false, openedFrom: null,
      a: { name: '', worlds: [], details: {}, where: [], area: '', rhythm: null, who: '', when: '', month: '', membership: false,
        contact: { fullName: '', email: '', mobile: '', method: '', time: '', consent: false }, note: '' } };
  }
  st = fresh(); syncSteps();
  var worldBy = function (id) { return WORLDS.filter(function (w) { return w.id === id; })[0]; };
  var fill = function (s) { return s.replace('{name}', st.a.name || ''); };
  var kbd = function (n) { return G.env.FINE ? '<kbd aria-hidden="true">' + n + '</kbd>' : ''; };

  /* ----------------------------------------------------------- building */
  function build() {
    ink = $('#intake');
    ink.innerHTML =
      '<div class="ink-bg" aria-hidden="true"><img alt="" src="' + G.THUMB('keyframe-c-courtyard') + '" class="on"><img alt=""></div>' +
      '<div class="ink-top"><span class="ink-mark" aria-hidden="true">' + h.tpl('svg-mark') + '</span>' +
        '<div class="ink-prog"><span class="ink-arch" aria-hidden="true"><i></i></span><span id="inkCount"></span></div>' +
        '<button class="ink-x" type="button" id="inkClose"><span>' + C.close + '</span><i aria-hidden="true"></i></button></div>' +
      '<div class="ink-main">' +
        '<form class="ink-q" id="inkQ" novalidate autocomplete="on"><div class="ink-step" id="inkStep"></div></form>' +
        '<aside class="ink-side" aria-label="' + C.card + '"><div class="pcard" data-card></div></aside>' +
        '<div class="ink-nav"><button class="ink-back" type="button" id="inkBack">' + h.ARR + '<span>' + C.back + '</span></button>' +
          '<button class="btn" type="button" id="inkNext"><span></span>' + h.ARR + '</button><span class="hint" id="inkHint"></span></div>' +
      '</div>' +
      '<div class="ink-drawer" id="inkDrawer"><div class="ink-drawer-panel" id="inkDrawerPanel"><div class="pcard" data-card></div></div>' +
        '<button class="ink-drawer-btn" type="button" id="inkDrawerBtn" aria-expanded="false" aria-controls="inkDrawerPanel"><span>' + C.card + '</span><b></b><i aria-hidden="true"></i></button></div>';
    els = { step: $('#inkStep', ink), q: $('#inkQ', ink), count: $('#inkCount', ink), arch: $('.ink-arch i', ink), back: $('#inkBack', ink), next: $('#inkNext', ink), hint: $('#inkHint', ink),
      cards: $$('[data-card]', ink), drawer: $('#inkDrawer', ink), drawerBtn: $('#inkDrawerBtn', ink), bg: $$('.ink-bg img', ink), nav: $('.ink-nav', ink) };
    $('#inkClose', ink).addEventListener('click', function () { close({}); });
    els.back.addEventListener('click', back);
    els.next.addEventListener('click', next);
    els.q.addEventListener('submit', function (e) { e.preventDefault(); next(); });
    els.drawerBtn.addEventListener('click', function () { var o = !els.drawer.classList.contains('is-open'); els.drawer.classList.toggle('is-open', o); els.drawerBtn.setAttribute('aria-expanded', String(o)); });
    ink.addEventListener('keydown', onKey);
    ink.addEventListener('click', function (e) {
      var ed = e.target.closest('[data-edit]');
      if (ed) { st.returnToReview = true; go(STEPS.indexOf(ed.dataset.edit), -1); }
    });
    built = true;
  }

  /* ------------------------------------------------------- profile card */
  function rowsData(full) {
    var a = st.a, L = C.labels, r = [];
    if (a.worlds.length) r.push(['worlds', L.worlds, a.worlds.map(function (id) { return worldBy(id).name; }).join(', ')]);
    var det = []; a.worlds.forEach(function (id) { (a.details[id] || []).forEach(function (d) { det.push(d); }); });
    if (det.length) r.push(['details', L.details, det.join(', ')]);
    if (a.where.length || a.area) r.push(['where', L.where, a.where.join(', ') + (a.area ? (a.where.length ? ' · ' : '') + a.area : '')]);
    if (a.rhythm !== null) r.push(['rhythm', L.rhythm, Q.rhythm.options[a.rhythm]]);
    if (a.who) r.push(['who', L.who, a.who]);
    if (a.when) r.push(['when', L.when, a.when + (a.when === Q.when.options[2] && a.month ? ' · ' + a.month : '')]);
    var c = a.contact, reach = [];
    if (full) { [c.fullName, c.email, c.mobile].forEach(function (v) { if (v) reach.push(v); }); }
    if (c.method) reach.push(c.method + (c.time ? ', ' + c.time.toLowerCase() : ''));
    if (reach.length) r.push(['contact', L.contact, reach.join(' · ')]);
    if (full && a.note) r.push(['note', L.note, a.note]);
    if (a.membership) r.push(['membership', L.membership, a.tier ? a.tier + ' \u00b7 ' + L.membershipYes.toLowerCase() : L.membershipYes]);
    return r;
  }
  function cardShell() {
    return '<div class="pcard-head"><p class="label">' + C.card + '</p><span aria-hidden="true">' + h.tpl('svg-mark') + '</span></div>' +
      '<p class="pcard-name" data-name></p><div class="pthumbs" data-thumbs aria-hidden="true"></div><p class="pcard-empty" data-empty>' + C.cardEmpty + '</p><dl data-rows></dl>';
  }
  /* keyed update, so only a new detail animates in */
  function paintCard(card, full, edit) {
    if (!card.firstChild) card.innerHTML = cardShell();
    var a = st.a, name = $('[data-name]', card), thumbs = $('[data-thumbs]', card), dl = $('[data-rows]', card), rows = rowsData(full);
    var nm = a.name ? esc(a.name) : '';
    if (name._v !== nm) { name._v = nm; name.innerHTML = nm ? '<em>' + nm + '</em>' : ''; }
    var tk = a.worlds.join(',');
    if (thumbs._v !== tk) {
      thumbs._v = tk;
      var have = {}; $$('span', thumbs).forEach(function (s) { if (a.worlds.indexOf(s.dataset.id) < 0) s.remove(); else have[s.dataset.id] = 1; });
      a.worlds.forEach(function (id) { if (!have[id]) { var s = document.createElement('span'); s.dataset.id = id; s.innerHTML = '<img src="' + worldBy(id).thumb + '" alt="">'; thumbs.appendChild(s); } });
    }
    $('[data-empty]', card).hidden = !!(rows.length || a.name);
    var seen = {};
    rows.forEach(function (r, i) {
      seen[r[0]] = 1;
      var row = $('[data-k="' + r[0] + '"]', dl);
      if (!row) {
        row = document.createElement('div'); row.className = 'prow'; row.dataset.k = r[0];
        row.innerHTML = '<dt>' + esc(r[1]) + '</dt><dd></dd>' + (edit ? '<button type="button" class="pedit" data-edit="' + (r[0] === 'membership' ? 'tier' : r[0]) + '" aria-label="' + C.q.review.edit + ' ' + esc(r[1]) + '">' + C.q.review.edit + '</button>' : '');
        dl.appendChild(row);
      }
      if (dl.children[i] !== row) dl.insertBefore(row, dl.children[i]);
      var dd = $('dd', row); if (dd.textContent !== r[2]) dd.textContent = r[2];
    });
    $$('.prow', dl).forEach(function (row) { if (!seen[row.dataset.k]) row.remove(); });
  }
  function paint() {
    els.cards.forEach(function (c) { paintCard(c, false, false); });
    var a = st.a, bits = []; if (a.name) bits.push(a.name); if (a.worlds.length) bits.push(a.worlds.length + (a.worlds.length === 1 ? ' world' : ' worlds'));
    $('b', els.drawerBtn).textContent = bits.join(' · ');
    var rc = $('[data-review-card]', ink); if (rc) paintCard(rc, true, true);
  }
  function setBg(src) {
    if (!src) return;
    var on = els.bg[0].classList.contains('on') ? 0 : 1, cur = els.bg[on], nxt = els.bg[1 - on];
    if (cur.getAttribute('src') === src) return;
    nxt.onload = function () { nxt.classList.add('on'); cur.classList.remove('on'); };
    nxt.src = src;
  }
  var PLACE_BG = { 'Home': 'onlocation-home', 'Hotel': 'corporate-hotel', 'Office': 'corporate-hotel', 'Yacht': 'world-travel', 'A partner location': 'world-wellness', 'It varies': 'keyframe-c-courtyard' };

  /* -------------------------------------------------------- step markup */
  function head(key, extra) {
    var q = Q[key];
    return (extra || '') + '<h2 class="ink-h" id="inkH" tabindex="-1">' + inlineEm(fill(q.h)) + '</h2>' + (q.help ? '<p class="ink-help" id="inkHelp">' + esc(q.help) + '</p>' : '');
  }
  function optList(options, value, cls) {
    return '<div class="opts ' + (cls || '') + '" role="radiogroup" aria-labelledby="inkH">' + options.map(function (o, i) {
      return '<button type="button" class="opt" role="radio" aria-checked="' + (value === o) + '" data-v="' + esc(o) + '">' + kbd(i + 1) + '<span>' + esc(o) + '</span></button>';
    }).join('') + '</div>';
  }
  var render = {
    name: function () {
      return head('name', st.a.membership ? '<p class="ink-hello">' + C.zealHello + '</p>' : '') + '<div class="field field--xl"><label class="sr-only" for="fName">' + Q.name.ph + '</label>' +
        '<input id="fName" name="given-name" type="text" autocomplete="given-name" autocapitalize="words" maxlength="40" placeholder="' + Q.name.ph + '" value="' + esc(st.a.name) + '" aria-describedby="inkErr"></div>';
    },
    worlds: function () {
      return head('worlds', '<p class="ink-hello">' + esc(fill(Q.worlds.hello)) + '</p>') + '<div class="wpick" role="group" aria-labelledby="inkH">' + WORLDS.map(function (w, i) {
        return '<button type="button" class="wopt" aria-pressed="' + (st.a.worlds.indexOf(w.id) > -1) + '" data-w="' + w.id + '"><span class="wopt-fig"><img src="' + w.thumb + '" alt="">' +
          (G.env.RM ? '' : '<video muted loop playsinline preload="none" data-src="' + w.video + '" aria-hidden="true" tabindex="-1"></video>') + '</span><b>' + kbd(i + 1) + '<span>' + esc(w.name) + '</span></b></button>';
      }).join('') + '</div>';
    },
    details: function () {
      return head('details') + st.a.worlds.map(function (id) {
        var w = worldBy(id), sel = st.a.details[id] || [];
        return '<div class="dgroup" role="group" aria-label="' + esc(w.name) + '"><span>' + esc(w.name) + (id === 'longevity' ? ' · arranged through partner providers' : '') + '</span><div class="opts opts--sm">' + w.chips.map(function (c) {
          return '<button type="button" class="opt" aria-pressed="' + (sel.indexOf(c) > -1) + '" data-d="' + id + '" data-v="' + esc(c) + '">' + esc(c) + '</button>';
        }).join('') + '</div></div>';
      }).join('');
    },
    where: function () {
      return head('where') + '<div class="opts" role="group" aria-labelledby="inkH">' + Q.where.options.map(function (o, i) { return '<button type="button" class="opt" aria-pressed="' + (st.a.where.indexOf(o) > -1) + '" data-v="' + esc(o) + '">' + kbd(i + 1) + '<span>' + esc(o) + '</span></button>'; }).join('') + '</div>' + '<div class="field" style="max-width:420px;margin-top:8px"><label for="fArea">' + Q.where.area + '</label>' +
        '<input id="fArea" name="postal-code" type="text" autocomplete="postal-code" maxlength="60" value="' + esc(st.a.area) + '"></div>';
    },
    rhythm: function () {
      var v = st.a.rhythm === null ? 1 : st.a.rhythm, o = Q.rhythm.options;
      return head('rhythm') + '<div class="slider" style="--p:' + (v / 4) + '"><div class="slider-val" id="fRhythmVal" aria-hidden="true">' + o[v] + '</div>' +
        '<div class="slider-track"><span class="slider-fill"></span><span class="slider-ticks" aria-hidden="true">' + o.map(function (_, i) { return '<i class="' + (i <= v ? 'on' : '') + '"></i>'; }).join('') + '</span><span class="slider-thumb"></span>' +
        '<input type="range" id="fRhythm" min="0" max="4" step="1" value="' + v + '" aria-labelledby="inkH" aria-valuetext="' + o[v] + '"></div>' +
        '<div class="slider-ends" aria-hidden="true"><span>' + o[0] + '</span><span>' + o[4] + '</span></div></div>';
    },
    who: function () { return head('who') + optList(Q.who.options, st.a.who); },
    tier: function () { return head('tier') + optList(Q.tier.options, st.a.tier || ''); },
    when: function () { return head('when') + optList(Q.when.options, st.a.when) + '<div id="fMonths"></div>'; },
    contact: function () {
      var c = st.a.contact, f = Q.contact;
      var field = function (id, lab, type, ac, val, extra) { return '<div class="field' + (extra || '') + '"><label for="' + id + '">' + lab + '</label><input id="' + id + '" type="' + type + '" autocomplete="' + ac + '" value="' + esc(val) + '" aria-describedby="' + id + 'E"' + (type === 'email' ? ' inputmode="email" autocapitalize="off"' : '') + (type === 'tel' ? ' inputmode="tel"' : '') + '><small id="' + id + 'E" role="alert"></small></div>'; };
      return head('contact') + '<div class="fgrid">' + field('fFull', f.fullName, 'text', 'name', c.fullName || '', ' full') + field('fEmail', f.email, 'email', 'email', c.email) + field('fMobile', f.mobile, 'tel', 'tel', c.mobile) +
        '<div class="field full"><span class="lab" id="lMethod">' + f.method + '</span><div class="opts opts--sm" role="radiogroup" aria-labelledby="lMethod">' + f.methods.map(function (m) { return '<button type="button" class="opt" role="radio" aria-checked="' + (c.method === m) + '" data-m="' + m + '">' + m + '</button>'; }).join('') + '</div></div>' +
        '<div class="field full"><span class="lab" id="lTime">' + f.time + '</span><div class="opts opts--sm" role="radiogroup" aria-labelledby="lTime">' + f.times.map(function (m) { return '<button type="button" class="opt" role="radio" aria-checked="' + (c.time === m) + '" data-t="' + m + '">' + m + '</button>'; }).join('') + '</div></div>' +
        '<div class="field full"><label class="check"><input type="checkbox" id="fConsent"' + (c.consent ? ' checked' : '') + ' aria-describedby="fConsentE"><i aria-hidden="true"></i><span>' + f.consent + '<a href="#privacy">' + f.consentLink + '</a>.</span></label><small id="fConsentE" role="alert"></small></div></div>';
    },
    note: function () {
      return head('note') + '<div class="field"><label class="sr-only" for="fNote">' + C.labels.note + '</label><textarea id="fNote" maxlength="600" placeholder="' + esc(Q.note.ph) + '" aria-describedby="inkHelp fNoteH">' + esc(st.a.note) + '</textarea><small id="fNoteH" style="color:rgba(245,243,235,.6)">' + Q.note.hint + '</small></div>';
    }
  };

  /* ------------------------------------------------------------ binding */
  var bind = {
    name: function (r) { $('#fName', r).addEventListener('input', function (e) { st.a.name = clean(e.target.value); st.started = true; paint(); }); },
    worlds: function (r) {
      $$('.wopt', r).forEach(function (b) {
        var v = $('video', b);
        var sync = function () { if (!v) return; if (b.getAttribute('aria-pressed') === 'true') G.media.play(v); else v.pause(); };
        sync();
        b.addEventListener('click', function () { toggleWorld(b.dataset.w); b.setAttribute('aria-pressed', String(st.a.worlds.indexOf(b.dataset.w) > -1)); sync(); });
      });
    },
    details: function (r) {
      $$('[data-d]', r).forEach(function (b) { b.addEventListener('click', function () {
        var id = b.dataset.d, v = b.dataset.v, list = st.a.details[id] = st.a.details[id] || [], i = list.indexOf(v);
        if (i > -1) list.splice(i, 1); else list.push(v);
        b.setAttribute('aria-pressed', String(i < 0)); paint();
      }); });
    },
    where: function (r) {
      $$('.opt[data-v]', r).forEach(function (b) { b.addEventListener('click', function () {
        var v = b.dataset.v, i = st.a.where.indexOf(v);
        if (i > -1) st.a.where.splice(i, 1); else { st.a.where = Q.where.options.filter(function (o) { return o === v || st.a.where.indexOf(o) > -1; }); setBg(G.THUMB(PLACE_BG[v] || 'keyframe-c-courtyard')); }
        b.setAttribute('aria-pressed', String(i < 0)); st.started = true; paint(); setErr('');
      }); });
      $('#fArea', r).addEventListener('input', function (e) { st.a.area = clean(e.target.value); paint(); });
    },
    rhythm: function (r) {
      var input = $('#fRhythm', r), val = $('#fRhythmVal', r), sl = $('.slider', r), ticks = $$('.slider-ticks i', r);
      var set = function () { var v = +input.value; st.a.rhythm = v; st.started = true; sl.style.setProperty('--p', v / 4); val.textContent = Q.rhythm.options[v]; input.setAttribute('aria-valuetext', Q.rhythm.options[v]); ticks.forEach(function (t, i) { t.classList.toggle('on', i <= v); }); paint(); };
      input.addEventListener('input', set);
      if (st.a.rhythm === null) set();
    },
    tier: function (r) { radios(r, '[data-v]', function (v) { st.a.tier = v; }); },
    who: function (r) { radios(r, '[data-v]', function (v) { st.a.who = v; if (v === Q.who.options[3] || v === Q.who.options[4]) setBg(G.THUMB('corporate-hotel')); }); },
    when: function (r) {
      var box = $('#fMonths', r);
      var months = function () {
        if (st.a.when !== Q.when.options[2]) { box.innerHTML = ''; return; }
        var d = new Date(), out = []; d.setDate(1);
        for (var i = 0; i < 12; i++) { d.setMonth(d.getMonth() + 1); out.push(d.toLocaleString('en-US', { month: 'long', year: 'numeric' })); }
        box.innerHTML = '<div class="field" style="margin-top:8px"><span class="lab" id="lMonth">' + Q.when.month + '</span><div class="months opts opts--sm" role="radiogroup" aria-labelledby="lMonth">' + out.map(function (m) { return '<button type="button" class="opt" role="radio" aria-checked="' + (st.a.month === m) + '" data-mo="' + m + '">' + m + '</button>'; }).join('') + '</div></div>';
        radios(box, '[data-mo]', function (v) { st.a.month = v; });
      };
      radios(r, '[data-v]', function (v) { st.a.when = v; months(); });
      months();
    },
    contact: function (r) {
      var c = st.a.contact;
      [['#fFull', 'fullName'], ['#fEmail', 'email'], ['#fMobile', 'mobile']].forEach(function (p) {
        $(p[0], r).addEventListener('input', function (e) { c[p[1]] = e.target.value.trim(); st.started = true; clearErr(e.target); });
        $(p[0], r).addEventListener('blur', function (e) { if (e.target.value) validateContact(p[1]); });
      });
      if (!c.fullName && st.a.name) { /* leave blank: we asked only for a first name */ }
      radios(r, '[data-m]', function (v) { c.method = v; });
      radios(r, '[data-t]', function (v) { c.time = v; });
      $('#fConsent', r).addEventListener('change', function (e) { c.consent = e.target.checked; if (c.consent) $('#fConsentE', r).textContent = ''; });
    },
    note: function (r) { $('#fNote', r).addEventListener('input', function (e) { st.a.note = e.target.value.trim(); }); }
  };
  function clean(v) { return v.replace(/\s+/g, ' ').replace(/^\s/, '').slice(0, 60); }
  function radios(root, sel, cb) {
    var btns = $$(sel, root);
    btns.forEach(function (b) {
      b.addEventListener('click', function () { btns.forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); }); st.started = true; cb(b.dataset.v || b.dataset.m || b.dataset.t || b.dataset.mo); paint(); setErr(''); });
      b.addEventListener('keydown', function (e) {
        var i = btns.indexOf(b), n = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : -9;
        if (n === -9) return; e.preventDefault(); btns[(n + btns.length) % btns.length].focus();
      });
    });
  }
  function toggleWorld(id) {
    var i = st.a.worlds.indexOf(id);
    if (i > -1) st.a.worlds.splice(i, 1);
    else { st.a.worlds = WORLDS.map(function (w) { return w.id; }).filter(function (w) { return w === id || st.a.worlds.indexOf(w) > -1; }); setBg(worldBy(id).thumb); }
    st.started = true; setErr(''); paint();
  }

  /* --------------------------------------------------------- validation */
  function setErr(msg) { var e = $('#inkErr', ink); if (e) e.textContent = msg || ''; }
  function clearErr(input) { var s = $('#' + input.id + 'E', ink); if (s) s.textContent = ''; input.removeAttribute('aria-invalid'); input.parentNode.classList.remove('is-bad'); }
  function fieldErr(id, msg) { var i = $('#' + id, ink), s = $('#' + id + 'E', ink); if (s) s.textContent = msg; if (i && i.type !== 'checkbox') { i.setAttribute('aria-invalid', 'true'); i.parentNode.classList.add('is-bad'); } return i; }
  function validateContact(only) {
    var c = st.a.contact, f = Q.contact, bad = null, t;
    var needsMobile = c.method === 'Call' || c.method === 'Text' || c.method === 'WhatsApp';
    if ((!only || only === 'fullName') && c.fullName.length < 2) { t = fieldErr('fFull', f.errName); bad = bad || t; }
    if ((!only || only === 'email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c.email)) { t = fieldErr('fEmail', f.errEmail); bad = bad || t; }
    if ((!only || only === 'mobile') && (needsMobile || c.mobile) && c.mobile.replace(/\D/g, '').length < 7) { if (!only || c.mobile) { t = fieldErr('fMobile', f.errMobile); bad = bad || t; } }
    if (!only && !c.consent) { t = fieldErr('fConsent', f.errConsent); bad = bad || t; }
    return bad;
  }
  function validate() {
    var k = STEPS[st.step];
    if (k === 'name' && !st.a.name.trim()) { setErr(Q.name.err); $('#fName', ink).focus(); return false; }
    if (k === 'worlds' && !st.a.worlds.length) { setErr(Q.worlds.err); return false; }
    if (k === 'contact') { var bad = validateContact(); if (bad) { bad.focus(); return false; } }
    return true;
  }

  /* --------------------------------------------------------- navigation */
  function show(html, dir, after) {
    var el = els.step, swap = function () {
      el.className = 'ink-step is-pre'; el.innerHTML = html; els.q.scrollTop = 0;
      if (after) after(el);
      requestAnimationFrame(function () { requestAnimationFrame(function () { el.className = 'ink-step'; }); });
    };
    if (!el.firstChild || G.env.RM) { swap(); return; }
    el.classList.add('is-out');
    setTimeout(swap, 300);
  }
  function chrome(mode) {
    var i = st.step, isQ = mode === 'q';
    ink.classList.toggle('is-wide', !isQ);
    els.count.textContent = isQ ? C.of(i + 1, TOTAL) : (mode === 'review' ? C.review : '');
    els.arch.style.transform = 'scaleY(' + (isQ ? (i + 1) / TOTAL : 1) + ')';
    els.nav.hidden = mode === 'done';
    els.back.disabled = isQ && i === 0;
    var optional = isQ && (STEPS[i] === 'details' || STEPS[i] === 'note');
    $('span', els.next).textContent = mode === 'review' ? C.send : (st.returnToReview ? C.review : C.cont);
    els.next.disabled = false;
    var k = STEPS[i], n = { worlds: 6, where: 6, rhythm: 5, who: 6, tier: 4, when: 4 }[k];
    els.hint.textContent = isQ ? (n ? C.hintKeys.replace('{n}', n) + ' · ' : '') + C.hintEnter + (optional ? ' to skip' : '') : '';
    els.drawer.classList.remove('is-open'); els.drawerBtn.setAttribute('aria-expanded', 'false');
  }
  function go(i, dir) {
    st.step = Math.max(0, Math.min(TOTAL - 1, i));
    var k = STEPS[st.step];
    if (k === 'details' && !st.a.worlds.length) { st.step = 1; k = 'worlds'; }
    chrome('q');
    show(render[k]() + '<p class="ink-err" id="inkErr" role="alert"></p>', dir, function (el) {
      bind[k](el);
      var f = $('#fName, #fFull', el);
      setTimeout(function () { (f && G.env.FINE ? f : $('#inkH', el)).focus({ preventScroll: true }); }, 380);
    });
    $('#live').textContent = 'Question ' + C.of(st.step + 1, TOTAL);
    track('intake_step_viewed', { step: st.step + 1, name: k });
    paint();
  }
  function review() {
    st.returnToReview = false;
    chrome('review');
    show('<div class="ink-review"><div class="stack">' + '<h2 class="ink-h" id="inkH" tabindex="-1">' + inlineEm(Q.review.h) + '</h2><p class="ink-help">' + Q.review.help + '</p><p class="ink-err" id="inkErr" role="alert"></p></div>' +
      '<div class="pcard" data-review-card></div></div>', 1, function (el) { paintCard($('[data-review-card]', el), true, true); setTimeout(function () { $('#inkH', el).focus({ preventScroll: true }); }, 380); });
    st.step = TOTAL; $('#live').textContent = C.review;
    track('intake_step_viewed', { step: TOTAL + 1, name: 'review' });
  }
  function next() {
    if (st.sending || st.done) return;
    if (st.step >= TOTAL) { send(); return; }
    if (!validate()) return;
    if (st.returnToReview || st.step === TOTAL - 1) { review(); return; }
    go(st.step + 1, 1);
  }
  function back() {
    if (st.sending) return;
    if (st.step >= TOTAL) { go(TOTAL - 1, -1); return; }
    if (st.step > 0) go(st.step - 1, -1);
  }

  /* --------------------------------------------------------------- send */
  function payload() {
    var a = st.a, route = G.current();
    return {
      firstName: a.name.trim(),
      worlds: a.worlds.slice(),
      interests: JSON.parse(JSON.stringify(a.details)),
      location: { place: a.where.join(', '), places: a.where.slice(), area: a.area },
      rhythm: a.rhythm === null ? '' : Q.rhythm.options[a.rhythm],
      audience: a.who,
      timing: { when: a.when, month: a.when === Q.when.options[2] ? a.month : '' },
      membershipInterest: !!a.membership,
      membershipLevel: a.tier || '',
      contact: { fullName: a.contact.fullName, email: a.contact.email, mobile: a.contact.mobile, preferredMethod: a.contact.method, bestTime: a.contact.time, consent: !!a.contact.consent },
      note: a.note,
      openedFrom: { route: st.openedFrom || route, path: G.ROUTE_PATHS[st.openedFrom || route] || '/' },
      submittedAt: new Date().toISOString()
    };
  }
  function send() {
    st.sending = true; setErr('');
    els.next.disabled = true; els.back.disabled = true; $('span', els.next).textContent = C.sending + '…';
    window.submitIntake(payload()).then(function (res) {
      st.sending = false; st.done = true; st.dev = !!(res && res.dev);
      track('intake_completed', { worlds: st.a.worlds.length, membership: !!st.a.membership });
      done();
    }, function () {
      st.sending = false; els.next.disabled = false; els.back.disabled = false;
      $('span', els.next).textContent = C.retry; setErr(C.fail);
    });
  }
  function done() {
    chrome('done');
    setBg(G.THUMB('texture-velvet-seal'));
    show('<div class="ink-done"><div class="mark-draw" id="inkDoneMark" aria-hidden="true">' + h.tpl('svg-mark') + '</div>' +
      '<h2 class="ink-h" id="inkH" tabindex="-1">' + inlineEm(fill(C.done.h)) + '</h2><p class="ink-help">' + C.done.p + '</p>' +
      (st.dev ? '<p class="ink-preview">' + COPY.common.preview + '</p>' : '') +
      '<div class="pcard" data-done-card></div>' +
      (st.a.worlds.indexOf('travel') > -1 ? '<p class="ink-help" style="margin-top:18px">' + esc(COPY.travelForm.ctaP) + ' <a class="ulink" href="#travel-discovery" data-done-travel>' + esc(COPY.travelForm.cta) + '</a></p>' : '') +
      '<div class="row"><button type="button" class="btn" data-done="home"><span>' + C.done.home + '</span>' + h.ARR + '</button><button type="button" class="btn btn--line" data-done="worlds"><span>' + C.done.worlds + '</span>' + h.ARR + '</button></div></div>', 1, function (el) {
      paintCard($('[data-done-card]', el), false, false);
      setTimeout(function () { $('#inkDoneMark', el).classList.add('in'); $('#inkH', el).focus({ preventScroll: true }); }, 420);
      var tl = $('[data-done-travel]', el); if (tl) tl.addEventListener('click', function (e) { e.preventDefault(); doClose({ keepHistory: true }); history.replaceState({ r: 'home' }, '', location.pathname + location.search); G.navigate('travel-discovery'); });
      $$('[data-done]', el).forEach(function (b) { b.addEventListener('click', function () { leaveTo(b.dataset.done === 'worlds' ? 'worlds' : null); }); });
    });
    $('#live').textContent = fill(C.done.h).replace(/\*/g, '') + ' ' + C.done.p;
  }
  function leaveTo(goto) {
    doClose({ keepHistory: true });
    history.replaceState({ r: 'home' }, '', location.pathname + location.search);
    if (G.current() !== 'home') G.navigate('home', { noPush: true, goto: goto });
    else if (goto) G.navigate('home', { goto: goto });
    else G.scroll.to(0, { duration: 1.4 });
  }

  /* ----------------------------------------------------------- keyboard */
  function onKey(e) {
    if ($('.ink-confirm', ink)) { if (e.key === 'Escape') { e.preventDefault(); $('.ink-confirm', ink).remove(); $('#inkClose', ink).focus(); } G.trapFocus($('.ink-confirm', ink) || ink, e); return; }
    if (e.key === 'Escape') { e.preventDefault(); close({}); return; }
    G.trapFocus(ink, e);
    if (st.done) return;
    var t = e.target, tag = t.tagName, typing = (tag === 'INPUT' && t.type !== 'range' && t.type !== 'checkbox') || tag === 'TEXTAREA';
    if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      if (tag === 'TEXTAREA' && e.shiftKey) return;
      if (tag === 'A' || t.closest('.ink-nav, .ink-top, .pedit, .ink-drawer, [data-edit]')) return;
      e.preventDefault(); next(); return;
    }
    if (!typing && /^[1-9]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey && st.step < TOTAL) {
      var n = +e.key - 1, k = STEPS[st.step], btns;
      if (k === 'worlds') btns = $$('.wopt', els.step);
      else if (k === 'where' || k === 'who' || k === 'tier' || k === 'when') btns = $$('.opt[data-v]', els.step);
      else if (k === 'rhythm' && n < 5) { var r = $('#fRhythm', els.step); r.value = n; r.dispatchEvent(new Event('input', { bubbles: true })); r.focus(); e.preventDefault(); return; }
      if (btns && btns[n]) { e.preventDefault(); btns[n].click(); btns[n].focus(); }
    }
  }

  /* -------------------------------------------------------- open / close */
  function applyCtx(ctx) {
    ctx = ctx || {};
    if (ctx.world && st.a.worlds.indexOf(ctx.world) < 0) toggleWorldSilent(ctx.world);
    if (ctx.service && !st.a.note) st.a.note = 'Interested in: ' + ctx.service;
    if (ctx.membership) st.a.membership = true;
    if (ctx.tier) st.a.tier = ctx.tier;
    if (ctx.who === 'company') st.a.who = Q.who.options[3];
    if (ctx.who === 'hotel') st.a.who = Q.who.options[4];
    if (ctx.who === 'partner') st.a.who = Q.who.options[5];
    if (ctx.who && !ctx.membership) { st.a.membership = false; st.a.tier = ''; }
    syncSteps();
  }
  function toggleWorldSilent(id) { st.a.worlds = WORLDS.map(function (w) { return w.id; }).filter(function (w) { return w === id || st.a.worlds.indexOf(w) > -1; }); }
  function openIntake(ctx, from, o) {
    o = o || {};
    if (!built) build();
    if (st.done) { st = fresh(); syncSteps(); els.cards.forEach(function (c) { c.innerHTML = ''; }); els.step.innerHTML = ''; }
    applyCtx(ctx);
    if (!st.openedFrom) st.openedFrom = G.current();
    opener = from || null;
    if (open) { paint(); return; }
    open = true;
    var hash = o.hash || (st.a.membership ? 'zeal-invitation' : 'begin');
    if (!o.fromHistory) { history.pushState({ r: hash }, '', '#' + hash); pushed = true; } else pushed = false;
    prevTitle = document.title; document.title = st.a.membership ? C.zealTitle : C.title;
    ink.classList.add('is-open'); G.scroll.lock(true); G.setOverlay(true);
    var ctxWorld = ctx && ctx.world ? worldBy(ctx.world) : null;
    if (ctxWorld) setBg(ctxWorld.thumb);
    if (st.step >= TOTAL) review(); else go(st.step, 1);
    track('intake_opened', { from: G.current(), world: (ctx && ctx.world) || null, membership: !!(ctx && ctx.membership), audience: (ctx && ctx.who) || null });
  }
  function doClose(o) {
    o = o || {};
    if (!open) return;
    open = false;
    ink.classList.remove('is-open'); G.scroll.lock(false); G.setOverlay(false);
    document.title = prevTitle || document.title;
    $$('video', ink).forEach(function (v) { v.pause(); });
    var c = $('.ink-confirm', ink); if (c) c.remove();
    if (!o.keepHistory) {
      if (pushed) history.back();
      else history.replaceState({ r: G.current() }, '', G.current() === 'home' ? location.pathname + location.search : '#' + G.current());
    }
    pushed = false;
    if (st.done || o.reset) { st = fresh(); syncSteps(); els.cards.forEach(function (c2) { c2.innerHTML = ''; }); els.step.innerHTML = ''; }
    if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
  }
  function close(o) {
    o = o || {};
    if (!open) return;
    if (o.silent || !st.started || st.done) { doClose(o); return; }
    /* Escape asks to confirm once they have started */
    if ($('.ink-confirm', ink)) return;
    var d = document.createElement('div');
    d.className = 'ink-confirm'; d.setAttribute('role', 'alertdialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'inkCq');
    d.innerHTML = '<div><h2 id="inkCq">' + C.closeQ + '</h2><p>' + C.closeP + '</p><div class="row"><button type="button" class="btn" data-stay><span>' + C.closeStay + '</span></button><button type="button" class="btn btn--line" data-leave><span>' + C.closeLeave + '</span></button></div></div>';
    ink.appendChild(d);
    $('[data-stay]', d).addEventListener('click', function () { d.remove(); $('#inkClose', ink).focus(); });
    $('[data-leave]', d).addEventListener('click', function () { doClose({ reset: true }); });
    $('[data-stay]', d).focus();
  }

  G.intake = { open: openIntake, close: close, isOpen: function () { return open; } };
})();
