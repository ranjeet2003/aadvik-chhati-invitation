/* =========================================================================
   🪔  CHHATHI SANSKAR INVITATION
   =========================================================================

   ✏️  EDIT YOUR DETAILS HERE — everything guests see comes from CONFIG.

   • Replace anything inside [square brackets].
   • Keep the quotes '…' around each value and the comma at the end of lines.
   • Times are 24-hour: '18:00' = 6:00 PM, '20:30' = 8:30 PM.
   • Also update the og: tags near the top of index.html — WhatsApp uses
     those (not this file) for the link-preview card.

   ========================================================================= */

const CONFIG = {

  // ── The little one & the hosts ────────────────────────────────────────
  baby: {
    name: 'Aadvik',
    monogram: 'A',                       // letter on the golden seal
  },
  parents: {
    mother: 'Poonam Devi',
    father: 'Subodh Kumar',
  },

  // ── Words at the top of the invitation ────────────────────────────────
  invocation: '॥ श्री गणेशाय नमः ॥',
  blessingLine: 'With the divine blessings of Chhathi Maiya & our elders',

  // Grandparents / family elders, shown under the welcome note.
  // Remove a line to hide it, or use  elders: []  to hide the whole block.
  elders: [
    { names: '[Dada Ji & Dadi Ji — Mr. Jagdish Babu & Mrs Mithlesh Kumari]', relation: 'Paternal Grandparents' },
    { names: '[Nana Ji & Nani Ji — Mr. Basant Kumar & Mrs Urmila Devi]', relation: 'Maternal Grandparents' },
  ],

  // Welcome note — each line is one paragraph.
  welcomeNote: [
    'Our home has been blessed with a tiny bundle of joy — our son Aadvik. His little fingers, sleepy yawns and soft coos have filled our hearts with a happiness we never knew before.',
    'As per our tradition, we are celebrating his Chhathi — the sixth-day ceremony where we pray to Chhathi Maiya for his good health, long life and a bright destiny.',
    'Please join us for the puja, shower Aadvik with your love, and share the Preeti Bhoj with our family.',
  ],

  // ── Ceremony date & timings (India Standard Time) ─────────────────────
  event: {
    date: '2026-12-27',       // YYYY-MM-DD  → shows as "Sunday, 27 December 2026"
    pujaTime: '18:00',        // Puja, Tilak & Chhathi rituals begin  (6:00 PM)
    dinnerTime: '20:00',      // Preeti Bhoj / dinner begins           (8:00 PM)
    endTime: '22:30',         // Rough end time — used for the calendar entry only
    utcOffset: '+05:30',      // IST — leave as is
  },

  // ── Venue ─────────────────────────────────────────────────────────────
  venue: {
    name: '54, Shahjahanpur',
    address: 'Village & Post Shahjahanpur, District Kanpur Dehat, UP, 209115',
    // Google Maps → search the venue → Share → Copy link, and paste it here.
    // Leave it as '' and the button will search the name + address instead.
    mapsUrl: 'https://maps.app.goo.gl/MshCZMAdg2dnshqc9',
  },

  // ── Contact (WhatsApp & Call buttons) ─────────────────────────────────
  contact: {
    name: 'Subodh Kumar',
    phone: '+91 6393237296',  // with country code, e.g. '+91 98765 43210'
    whatsappMessage: 'Namaste Subodh ji 🙏 I received the invitation for Aadvik’s Chhathi Sanskar.',
  },

  // ── Sharing ───────────────────────────────────────────────────────────
  share: {
    // Your website address once it's online, e.g. 'https://aadvik-chhathi.netlify.app'
    // Leave '' to use whatever address the page is opened from.
    url: '',
  },

  // ── Photos (put the files in assets/photos/) ──────────────────────────
  // focus = which part of the photo stays in view when it's cropped to fit,
  // e.g. 'center 30%' keeps the upper-middle (good for faces).
  photos: {
    hero:   { src: 'assets/photos/hero.png',    focus: 'center 35%' },
    family: { src: 'assets/photos/parents-baby.png', focus: 'center 40%' },
    gallery: [
      { src: 'assets/photos/gallery-1.jpeg', caption: 'Tiny fingers, big dreams',  focus: 'center' },
      { src: 'assets/photos/gallery-2.png', caption: 'Sweetest little yawns',     focus: 'center' },
      { src: 'assets/photos/gallery-3.jpeg', caption: 'Our little bundle of joy',  focus: 'center' },
    ],
  },

  // ── Background music ──────────────────────────────────────────────────
  music: {
    src: 'assets/jug jug jiya su lalanwa janmashtmi status.mp3',
    autoplayOnOpen: true,     // start softly when the guest taps "Open Invitation"
    volume: 0.45,             // 0 (silent) to 1 (full)
  },

  // ── Blessings wall ────────────────────────────────────────────────────
  // icon can be: leaf, sparkle, heart, diya
  blessingTags: [
    { id: 'health', label: 'Health & Happiness', icon: 'leaf',    color: '#4F7A3A' },
    { id: 'future', label: 'Bright Future',      icon: 'sparkle', color: '#C8640E' },
    { id: 'love',   label: 'Lots of Love',       icon: 'heart',   color: '#A8324A' },
    { id: 'long',   label: 'Long Life',          icon: 'diya',    color: '#9E7526' },
  ],
  // A few warm wishes from family, always shown on the wall.
  preloadedWishes: [
    { name: 'Dadi Maa',        tag: 'long',   message: 'Ayushman bhava, mere lalla! May Chhathi Maiya keep you healthy, happy and always smiling.' },
    { name: 'Nana Ji',         tag: 'future', message: 'May your life be lit with knowledge, kindness and success. Our blessings are always with you, beta.' },
    { name: 'Bua & Phupha Ji', tag: 'love',   message: 'Welcome to the world, little prince! Get ready to be spoiled with endless love.' },
    { name: 'Mausi',           tag: 'health', message: 'Nazar na lage! Lots of health, sweet giggles and peaceful sleep to our cutest Aadvik.' },
  ],

  // ── Effects ───────────────────────────────────────────────────────────
  effects: {
    petals: true,             // floating marigold petals
  },
};


/* =========================================================================
   You shouldn't need to edit anything below this line.
   ========================================================================= */
(function () {
  'use strict';
  window.__inviteReady = true;

  var doc = document;
  var root = doc.documentElement;
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var petalsOn = !(CONFIG.effects && CONFIG.effects.petals === false) && !reduceMotion;

  /* ---------------------------------------------------------------- helpers */
  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function el(tag, cls, text) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function icon(id, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" aria-hidden="true" focusable="false"><use href="#' + id + '"></use></svg>';
  }
  function getPath(obj, path) {
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, obj);
  }
  function safe(name, fn) {
    try { return fn(); } catch (err) { console.error('[Invitation] ' + name + ' failed:', err); }
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clamp(n, a, b) { return Math.min(b, Math.max(a, n)); }
  function slug(s) { return String(s || 'baby').toLowerCase().replace(/[^a-z0-9]+/g, '-'); }
  function firstName(s) { return String(s || '').trim().split(/\s+/)[0]; }
  function initials(s) {
    var parts = String(s || '').trim().split(/\s+/);
    return ((parts[0] || '').charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase();
  }
  function isPlaceholder(v) { return !v || /\[[^\]]*\]|X{3,}/.test(String(v)); }
  function hexToRgba(hex, a) {
    var h = String(hex).replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var n = parseInt(h, 16);
    if (isNaN(n)) return 'rgba(200,155,60,' + a + ')';
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }
  function debounce(fn, ms) {
    var t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function formatDateLong(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
    if (!m) return ymd || '';
    var y = +m[1], mo = +m[2], d = +m[3];
    var wd = new Date(Date.UTC(y, mo - 1, d)).getUTCDay();
    return DAYS[wd] + ', ' + d + ' ' + MONTHS[mo - 1] + ' ' + y;
  }
  function formatTime(hhmm) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(hhmm || '');
    if (!m) return hhmm || '';
    var h = +m[1];
    var ap = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m[2] + ' ' + ap;
  }
  function eventMoment(hhmm) {
    var e = CONFIG.event || {};
    var t = /^\d{1,2}:\d{2}$/.test(hhmm || '') ? (hhmm.length === 4 ? '0' + hhmm : hhmm) : '00:00';
    return new Date(e.date + 'T' + t + ':00' + (e.utcOffset || '+05:30'));
  }
  function phoneDigits() {
    var d = String((CONFIG.contact && CONFIG.contact.phone) || '').replace(/\D/g, '');
    if (d.length === 10) d = '91' + d;
    return d.length >= 11 && d.length <= 15 ? d : '';
  }
  function venueLine() {
    var v = CONFIG.venue || {};
    return [v.name, v.address].filter(Boolean).join(', ');
  }
  function mapsUrl() {
    var v = CONFIG.venue || {};
    if (v.mapsUrl && !isPlaceholder(v.mapsUrl)) return v.mapsUrl;
    var q = [v.name, v.address].filter(function (x) { return x && !isPlaceholder(x); }).join(', ') || v.name || '';
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
  }
  function shareUrl() {
    if (CONFIG.share && CONFIG.share.url) return CONFIG.share.url;
    return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
  }

  // Derived text (used by data-bind="@key")
  var D = {
    monogram: (CONFIG.baby.monogram || CONFIG.baby.name.charAt(0)).toUpperCase(),
    dateLong: formatDateLong(CONFIG.event.date),
    pujaClock: formatTime(CONFIG.event.pujaTime),
    dinnerClock: formatTime(CONFIG.event.dinnerTime),
    pujaTime: formatTime(CONFIG.event.pujaTime) + ' onwards',
    dinnerTime: formatTime(CONFIG.event.dinnerTime) + ' onwards',
    motherFirst: firstName(CONFIG.parents.mother),
    fatherFirst: firstName(CONFIG.parents.father),
    parentsShort: firstName(CONFIG.parents.mother) + ' & ' + firstName(CONFIG.parents.father),
    parentsFull: CONFIG.parents.mother + ' & ' + CONFIG.parents.father,
    hostInitials: initials(CONFIG.contact.name),
  };

  /* --------------------------------------------------------------- toast */
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-show'); }, 3200);
  }

  /* ------------------------------------------------ fill text from CONFIG */
  function bindText() {
    $$('[data-bind]').forEach(function (node) {
      var key = node.getAttribute('data-bind');
      var val = key.charAt(0) === '@' ? D[key.slice(1)] : getPath(CONFIG, key);
      if (val != null && val !== '') node.textContent = val;
    });
    doc.title = 'Chhathi Sanskar of ' + CONFIG.baby.name + ' · You\'re Invited';

    var note = $('#welcomeNote');
    (CONFIG.welcomeNote || []).forEach(function (p) { if (p) note.appendChild(el('p', null, p)); });

    var elders = (CONFIG.elders || []).filter(function (e) { return e && e.names; });
    var list = $('#eldersList');
    if (!elders.length) { $('#elders').hidden = true; }
    elders.forEach(function (e) {
      var li = el('li');
      li.appendChild(el('span', 'elder-names', e.names));
      if (e.relation) li.appendChild(el('span', 'elder-rel', e.relation));
      list.appendChild(li);
    });
  }

  /* ------------------------------------------------ decorative builders */
  function buildToran(svg) {
    var H = 80;
    var box = svg.getBoundingClientRect();
    var W = box.width > 0 && box.height > 0 ? Math.round((box.width / box.height) * H) : 400;
    W = clamp(W, 200, 3000);
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('preserveAspectRatio', 'xMidYMin meet');

    var out = [];
    function use(id, cx, cy, w, h, attrs) {
      h = h || w;
      out.push('<use href="#' + id + '" x="' + (cx - w / 2).toFixed(1) + '" y="' + (cy - h / 2).toFixed(1) +
        '" width="' + w + '" height="' + h + '"' + (attrs ? ' ' + attrs : '') + '/>');
    }

    out.push('<path class="toran-cord" d="M0 5H' + W + '"/>');
    // mango leaves hanging from the cord
    for (var x = 9, i = 0; x < W; x += 21, i++) {
      use('leaf', x, 13.5, 9, 17, 'transform="rotate(' + (i % 2 ? 9 : -9) + ' ' + x + ' 5)"');
    }
    var n = Math.max(2, Math.round(W / 100));
    var sw = W / n;
    var strands = [];
    for (var s = 0; s <= n; s++) strands.push({ x: s * sw, len: (s === 0 || s === n) ? 3 : (s % 2 ? 4 : 5) });
    strands.forEach(function (st) {
      out.push('<path class="toran-thread" d="M' + st.x.toFixed(1) + ' 5V' + (15 + st.len * 9.5) + '"/>');
    });
    // swags
    for (s = 0; s < n; s++) {
      for (var k = 1; k < 9; k++) {
        var t = k / 9;
        use('marigold', s * sw + sw * t, 7 + 22 * Math.sin(Math.PI * t), 11.5, 0, 'class="' + ((k + s) % 2 ? 'mg-o' : 'mg-y') + '"');
      }
    }
    // the main string along the top
    for (x = 5, i = 0; x < W + 6; x += 11, i++) {
      use('marigold', x, 5.5, 10, 0, 'class="' + (i % 3 === 1 ? 'mg-y' : 'mg-o') + '"');
    }
    // hanging strands + little bells
    strands.forEach(function (st) {
      for (var j = 0; j < st.len; j++) use('marigold', st.x, 15 + j * 9.5, 10.5, 0, 'class="' + (j % 2 ? 'mg-y' : 'mg-o') + '"');
      use('bell', st.x, 15 + st.len * 9.5 + 2.5, 8, 9.2);
    });
    svg.innerHTML = out.join('');
  }

  function buildMandala(svg) {
    if (!svg) return;
    svg.setAttribute('viewBox', '-100 -100 200 200');
    var parts = [];
    function ring(count, r, len, w) {
      for (var i = 0; i < count; i++) {
        parts.push('<path transform="rotate(' + (360 / count * i).toFixed(2) + ') translate(0 ' + (-r) + ')" d="M0 0C' + w + ' ' + (-len * 0.3) + ' ' +
          (w * 0.8) + ' ' + (-len * 0.8) + ' 0 ' + (-len) + 'C' + (-w * 0.8) + ' ' + (-len * 0.8) + ' ' + (-w) + ' ' + (-len * 0.3) + ' 0 0Z"/>');
      }
    }
    parts.push('<circle r="14"/>', '<circle r="7" fill="currentColor" fill-opacity=".45"/>');
    ring(8, 14, 20, 8);
    parts.push('<circle r="38"/>');
    ring(16, 38, 24, 7);
    parts.push('<circle r="64"/>', '<circle r="68" stroke-dasharray="1 5"/>');
    for (var i = 0; i < 32; i++) {
      var a = i * Math.PI / 16;
      parts.push('<circle cx="' + (Math.cos(a) * 74).toFixed(2) + '" cy="' + (Math.sin(a) * 74).toFixed(2) + '" r="2" fill="currentColor"/>');
    }
    ring(24, 80, 16, 5);
    parts.push('<circle r="97"/>');
    svg.innerHTML = '<g fill="none" stroke="currentColor" stroke-width=".8">' + parts.join('') + '</g>';
  }

  function buildDiyas() {
    var tpl = $('#tpl-diya');
    if (!tpl || !tpl.content) return;
    $$('[data-diya]').forEach(function (n) { n.appendChild(tpl.content.cloneNode(true)); });
  }

  /* ------------------------------------------------ photos with fallback */
  function loadInto(slot, photo, alt, eager) {
    if (!slot) return Promise.resolve(false);
    var src = typeof photo === 'string' ? photo : (photo && photo.src);
    var focus = photo && typeof photo === 'object' ? photo.focus : '';
    slot.classList.remove('is-loaded', 'is-missing');
    var old = slot.querySelector('img');
    if (old) old.parentNode.removeChild(old);
    if (!src) { slot.classList.add('is-missing'); return Promise.resolve(false); }
    return new Promise(function (resolve) {
      var img = new Image();
      img.alt = alt || '';
      img.decoding = 'async';
      if (!eager && 'loading' in HTMLImageElement.prototype) img.loading = 'lazy';
      if (focus) img.style.objectPosition = focus;
      img.addEventListener('load', function () { slot.classList.add('is-loaded'); resolve(true); });
      img.addEventListener('error', function () {
        if (img.parentNode) img.parentNode.removeChild(img);
        slot.classList.add('is-missing');
        resolve(false);
      });
      slot.appendChild(img);
      img.src = src;
    });
  }

  /* ------------------------------------------------------------- petals */
  var PETAL_TONES = [['#E07A16', '#F6B04A'], ['#F2B01E', '#FBD772'], ['#D2560E', '#F08A3A'], ['#A8324A', '#D0607A'], ['#F4A62A', '#FFE08A']];

  function makePetal(opts) {
    var loop = !!opts.loop;
    var flower = Math.random() < 0.25;
    var size = flower ? rand(12, 20) : rand(10, 18);
    var dur = loop ? rand(7, 13) : rand(4.5, 8);
    var delay = loop ? -rand(0, dur) : rand(0, opts.spread || 1.2);
    var p = el('span', 'petal' + (loop ? ' is-loop' : '') + (flower ? ' is-flower' : ''));
    p.style.cssText = '--x:' + rand(-4, 100).toFixed(1) + '%;--s:' + size.toFixed(1) + 'px;--dur:' + dur.toFixed(2) +
      's;--delay:' + delay.toFixed(2) + 's;--drift:' + rand(-80, 80).toFixed(0) + 'px;--rot:' + rand(-540, 540).toFixed(0) +
      'deg;--sway:' + rand(1.4, 2.6).toFixed(2) + 's';
    if (flower) {
      p.innerHTML = '<svg viewBox="0 0 24 24"><use href="#marigold" width="24" height="24" class="' + (Math.random() < 0.5 ? 'mg-o' : 'mg-y') + '"/></svg>';
    } else {
      var tone = PETAL_TONES[(Math.random() * PETAL_TONES.length) | 0];
      p.innerHTML = '<svg viewBox="0 0 20 28" style="--pa:' + tone[0] + ';--pb:' + tone[1] + '"><use href="#petal" width="20" height="28"/></svg>';
    }
    if (!loop) p.addEventListener('animationend', function (e) { if (e.target === p && p.parentNode) p.parentNode.removeChild(p); });
    return p;
  }
  function petalBurst(count, spread) {
    if (!petalsOn) return;
    var layer = $('#petalLayer');
    if (!layer) return;
    for (var i = 0; i < count; i++) layer.appendChild(makePetal({ spread: spread || 1.6 }));
  }

  /* -------------------------------------------------------------- music */
  function initMusic() {
    var btn = $('#musicBtn');
    var hint = $('#musicHint');
    var cfg = CONFIG.music || {};
    var target = clamp(typeof cfg.volume === 'number' ? cfg.volume : 0.45, 0, 1);
    var state = 'idle';
    var fadeTimer = null, hintTimer = null, resumeOnShow = false;
    var audio = new Audio();
    audio.loop = true;
    audio.preload = 'metadata';

    function setState(s) {
      state = s;
      btn.setAttribute('data-state', s);
      btn.setAttribute('aria-pressed', String(s === 'playing'));
      var label = s === 'unavailable' ? 'Background music not available'
        : s === 'playing' ? 'Pause background music' : 'Play background music';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
    function fade(to, ms, done) {
      clearInterval(fadeTimer);
      var from = audio.volume, steps = Math.max(1, Math.round(ms / 50)), i = 0;
      fadeTimer = setInterval(function () {
        i++;
        try { audio.volume = clamp(from + (to - from) * (i / steps), 0, 1); } catch (e) { /* iOS: volume is read-only */ }
        if (i >= steps) { clearInterval(fadeTimer); if (done) done(); }
      }, 50);
    }
    function showHint() {
      if (!hint || state === 'unavailable') return;
      hint.classList.add('is-show');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { hint.classList.remove('is-show'); }, 5000);
    }
    function hideHint() { if (hint) hint.classList.remove('is-show'); }

    function play() {
      hideHint();
      if (state === 'unavailable') { toast('Background music isn’t available right now.'); return; }
      try { audio.volume = 0; } catch (e) { /* ignore */ }
      setState('playing');
      var p;
      try { p = audio.play(); } catch (e) { setState('ready'); return; }
      if (p && typeof p.then === 'function') {
        p.then(function () { fade(target, 1800); })
         .catch(function () { setState(audio.error ? 'unavailable' : 'ready'); });
      } else {
        fade(target, 1800);
      }
    }
    function pause() {
      setState('ready');
      fade(0, 400, function () { audio.pause(); });
    }

    audio.addEventListener('loadedmetadata', function () { if (state === 'idle') setState('ready'); });
    audio.addEventListener('error', function () {
      setState('unavailable');
      console.info('[Invitation] No music found at "' + cfg.src + '". Add an MP3 there to enable the music button.');
    });
    audio.addEventListener('pause', function () {
      // paused by the phone (call, other app) rather than by us
      if (!doc.hidden && state === 'playing' && !audio.ended) setState('ready');
    });

    if (cfg.src) { audio.src = cfg.src; } else { setState('unavailable'); }

    btn.addEventListener('click', function () { if (state === 'playing') pause(); else play(); });

    // Pause while the guest switches back to WhatsApp, resume when they return
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden && state === 'playing') { resumeOnShow = true; audio.pause(); }
      else if (!doc.hidden && resumeOnShow) {
        resumeOnShow = false;
        var p = audio.play();
        if (p && p.catch) p.catch(function () { setState('ready'); });
        setState('playing');
      }
    });

    return {
      onOpen: function () {
        if (cfg.autoplayOnOpen && state !== 'unavailable') play();
        else setTimeout(showHint, 1600);
      }
    };
  }

  /* ------------------------------------------------------------ curtain */
  function initCurtain(music) {
    var curtain = $('#curtain');
    var main = $('#invite');

    // If the safety-net in index.html already removed the curtain styles, skip it.
    if (!curtain || !root.classList.contains('js')) {
      root.classList.add('js', 'is-open');
      root.classList.remove('is-locked');
      if (curtain && curtain.parentNode) curtain.parentNode.removeChild(curtain);
      return;
    }

    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    if (main) main.setAttribute('inert', '');

    if (petalsOn) {
      var holder = $('#curtainPetals');
      for (var i = 0; i < 14; i++) holder.appendChild(makePetal({ loop: true }));
    }

    var opened = false;
    function open() {
      if (opened) return;
      opened = true;
      if (music) safe('music', music.onOpen);
      curtain.classList.add('is-opening');
      if (main) main.removeAttribute('inert');
      window.scrollTo(0, 0);
      setTimeout(function () {
        root.classList.remove('is-locked');
        root.classList.add('is-open');
        petalBurst(26);
      }, reduceMotion ? 0 : 550);
      setTimeout(function () {
        if (curtain.parentNode) curtain.parentNode.removeChild(curtain);
        var h = $('#heroTitle');
        if (h) { try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
      }, reduceMotion ? 60 : 1800);
    }
    curtain.addEventListener('click', open);
  }

  /* ------------------------------------------------------ scroll reveal */
  function initReveal() {
    var els = $$('.reveal');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      els.forEach(function (e) { e.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* -------------------------------------------- event, maps & calendar */
  function utcStamp(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }
  function eventTimes() {
    var start = eventMoment(CONFIG.event.pujaTime);
    var end = eventMoment(CONFIG.event.endTime);
    if (isNaN(end) || end <= start) end = new Date(start.getTime() + 4 * 3600 * 1000);
    return { start: start, end: end };
  }
  function calendarTitle() { return 'Chhathi Sanskar of ' + CONFIG.baby.name; }
  function calendarDetails() {
    return [
      D.parentsFull + ' warmly invite you to the Chhathi Sanskar of ' + CONFIG.baby.name + '.',
      '',
      'Puja, Tilak & Chhathi rituals: ' + D.pujaTime,
      'Preeti Bhoj (dinner): ' + D.dinnerTime,
      '',
      'Directions: ' + mapsUrl()
    ].join('\n');
  }
  function googleCalUrl() {
    var t = eventTimes();
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(calendarTitle()) +
      '&dates=' + utcStamp(t.start) + '/' + utcStamp(t.end) +
      '&details=' + encodeURIComponent(calendarDetails()) +
      '&location=' + encodeURIComponent(venueLine());
  }

  function initEvent() {
    $('#mapsBtn').href = mapsUrl();
    $('#calBtn').href = googleCalUrl();
    initCountdown();
  }

  function initCountdown() {
    var box = $('#countdown');
    if (!box) return;
    var t = eventTimes();
    var start = t.start.getTime(), end = t.end.getTime();
    if (isNaN(start)) { box.hidden = true; return; }
    var nums = { d: $('[data-cd="d"]', box), h: $('[data-cd="h"]', box), m: $('[data-cd="m"]', box), s: $('[data-cd="s"]', box) };
    var grid = $('.cd-grid', box), title = $('.countdown-title', box), msg = $('.countdown-msg', box);
    var timer;
    function finish(text) { grid.hidden = true; title.hidden = true; msg.hidden = false; msg.textContent = text; }
    function tick() {
      var now = Date.now();
      if (now >= end) {
        finish('Thank you for showering ' + CONFIG.baby.name + ' with your love & blessings 🙏');
        clearInterval(timer);
        return;
      }
      if (now >= start) { finish('The celebration has begun — we’re waiting for you! 🪔'); return; }
      var diff = Math.floor((start - now) / 1000);
      var d = Math.floor(diff / 86400); diff -= d * 86400;
      var h = Math.floor(diff / 3600); diff -= h * 3600;
      var m = Math.floor(diff / 60);
      var s = diff - m * 60;
      nums.d.textContent = d;
      nums.h.textContent = pad(h);
      nums.m.textContent = pad(m);
      nums.s.textContent = pad(s);
    }
    tick();
    timer = setInterval(tick, 1000);
  }

  /* ------------------------------------------------- gallery & lightbox */
  var Lightbox = (function () {
    var items = [], index = 0, lastFocus = null, closeTimer = null;
    var box, slot, cap, count, btnClose, btnPrev, btnNext;

    function show(i) {
      index = (i + items.length) % items.length;
      var it = items[index];
      loadInto(slot, it, it.caption || (CONFIG.baby.name + ' photo ' + (index + 1)), true);
      cap.textContent = it.caption || '';
      count.textContent = (index + 1) + ' / ' + items.length;
    }
    function open(i) {
      if (!items.length) return;
      clearTimeout(closeTimer);
      lastFocus = doc.activeElement;
      show(i);
      box.hidden = false;
      void box.offsetWidth; // let the fade-in transition run
      box.classList.add('is-open');
      root.classList.add('is-locked');
      try { btnClose.focus({ preventScroll: true }); } catch (e) { btnClose.focus(); }
    }
    function close() {
      box.classList.remove('is-open');
      root.classList.remove('is-locked');
      closeTimer = setTimeout(function () { box.hidden = true; }, reduceMotion ? 0 : 260);
      if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) { lastFocus.focus(); } }
    }
    function init(list) {
      items = list;
      box = $('#lightbox'); slot = $('#lbSlot'); cap = $('#lbCaption'); count = $('#lbCount');
      btnClose = $('#lbClose'); btnPrev = $('#lbPrev'); btnNext = $('#lbNext');
      if (items.length < 2) { btnPrev.hidden = true; btnNext.hidden = true; }

      btnClose.addEventListener('click', close);
      btnPrev.addEventListener('click', function () { show(index - 1); });
      btnNext.addEventListener('click', function () { show(index + 1); });
      box.addEventListener('click', function (e) {
        if (e.target === box || e.target.id === 'lbStage' || e.target.classList.contains('lb-hint')) close();
      });
      doc.addEventListener('keydown', function (e) {
        if (box.hidden) return;
        if (e.key === 'Escape') { close(); }
        else if (e.key === 'ArrowLeft') { show(index - 1); }
        else if (e.key === 'ArrowRight') { show(index + 1); }
        else if (e.key === 'Tab') {
          var f = [btnClose, btnPrev, btnNext].filter(function (b) { return !b.hidden; });
          var at = f.indexOf(doc.activeElement);
          e.preventDefault();
          f[(at + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
        }
      });
      // swipe left/right to browse, swipe down to close
      var sx = 0, sy = 0, tracking = false;
      box.addEventListener('touchstart', function (e) {
        tracking = e.touches.length === 1;
        if (tracking) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }
      }, { passive: true });
      box.addEventListener('touchend', function (e) {
        if (!tracking) return;
        tracking = false;
        var tch = e.changedTouches[0];
        var dx = tch.clientX - sx, dy = tch.clientY - sy;
        if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3 && items.length > 1) show(index + (dx < 0 ? 1 : -1));
        else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.3) close();
      }, { passive: true });
    }
    return { init: init, open: open };
  })();

  function initGallery() {
    var items = ((CONFIG.photos && CONFIG.photos.gallery) || []).filter(function (g) { return g && g.src; });
    var section = $('#gallery');
    if (!items.length) { section.hidden = true; return; }
    var track = $('#galleryTrack'), dotsBox = $('#galleryDots');
    var tilts = ['-1.6deg', '1.2deg', '-0.8deg', '1.6deg'];
    var dots = [];

    var cards = items.map(function (item, i) {
      var card = el('button', 'gallery-item');
      card.type = 'button';
      card.style.setProperty('--tilt', tilts[i % tilts.length]);
      card.setAttribute('aria-label', 'View photo ' + (i + 1) + ' of ' + items.length + (item.caption ? ': ' + item.caption : ''));
      var slot = el('div', 'photo-slot');
      slot.innerHTML = '<div class="photo-fallback fallback-tone-' + (i % 3) + '">' +
        '<svg class="fallback-baby" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><use href="#i-baby"></use></svg></div>';
      card.appendChild(slot);
      if (item.caption) card.appendChild(el('span', 'gallery-caption', item.caption));
      loadInto(slot, item, item.caption || (CONFIG.baby.name + ' photo ' + (i + 1)), false);
      card.addEventListener('click', function () { Lightbox.open(i); });
      track.appendChild(card);

      var dot = el('button', 'gallery-dot');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Show photo ' + (i + 1));
      dot.addEventListener('click', function () { scrollToCard(i); });
      dotsBox.appendChild(dot);
      dots.push(dot);
      return card;
    });
    if (items.length < 2) dotsBox.hidden = true;

    function scrollToCard(i) {
      var c = cards[i];
      track.scrollTo({ left: c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    var ticking = false;
    function update() {
      ticking = false;
      var center = track.scrollLeft + track.clientWidth / 2, best = 0, bestD = Infinity;
      cards.forEach(function (c, i) {
        var dd = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
        if (dd < bestD) { bestD = dd; best = i; }
      });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === best);
        if (i === best) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    track.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
    Lightbox.init(items);
  }

  /* ------------------------------------------------------ blessings wall */
  var STORE_KEY = 'chhathi-blessings-' + slug(CONFIG.baby.name);
  var NAME_KEY = STORE_KEY + '-name';

  function storeGet(key, fallback) {
    try { var v = localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; }
  }
  function timeAgo(ts) {
    var s = Math.max(0, (Date.now() - ts) / 1000);
    if (s < 60) return 'Just now';
    if (s < 3600) return Math.floor(s / 60) + ' min ago';
    if (s < 86400) return Math.floor(s / 3600) + ' hr ago';
    var d = new Date(ts);
    return d.getDate() + ' ' + MONTHS[d.getMonth()].slice(0, 3);
  }

  function initBlessings() {
    var tags = (CONFIG.blessingTags && CONFIG.blessingTags.length) ? CONFIG.blessingTags
      : [{ id: 'love', label: 'Lots of Love', icon: 'heart', color: '#A8324A' }];
    function tagById(id) { return tags.filter(function (t) { return t.id === id; })[0] || tags[0]; }

    var form = $('#blessingForm');
    var nameIn = $('#wishName'), msgIn = $('#wishMsg');
    var nameErr = $('#wishNameError'), msgErr = $('#wishMsgError'), counter = $('#wishCount');
    var wall = $('#wishWall'), countEl = $('#wallCount');
    var success = $('#wishSuccess'), successName = $('#wishSuccessName'), successWa = $('#wishSuccessWa');
    var digits = phoneDigits();
    var maxLen = +msgIn.getAttribute('maxlength') || 180;

    // Blessing chips
    var chips = $('#blessingChips');
    tags.forEach(function (t, i) {
      var label = el('label', 'chip');
      label.style.setProperty('--tag-color', t.color);
      var input = el('input');
      input.type = 'radio';
      input.name = 'tag';
      input.value = t.id;
      if (i === 0) input.checked = true;
      var face = el('span', 'chip-face');
      face.innerHTML = icon('i-' + t.icon);
      face.appendChild(doc.createTextNode(t.label));
      label.appendChild(input);
      label.appendChild(face);
      chips.appendChild(label);
    });

    var mine = storeGet(STORE_KEY, []);
    if (!Array.isArray(mine)) mine = [];
    mine = mine.filter(function (w) { return w && typeof w.name === 'string' && typeof w.message === 'string'; });
    var savedName = storeGet(NAME_KEY, '');
    if (savedName && typeof savedName === 'string') nameIn.value = savedName;

    function blessingText(w) {
      return '🙏 Ashirwad for ' + CONFIG.baby.name + ' — ' + tagById(w.tag).label + '\n\n“' + w.message + '”\n\n— ' + w.name;
    }
    function waLink(text) { return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(text); }

    function card(w, own, isNew) {
      var t = tagById(w.tag);
      var li = el('li', 'wish' + (isNew ? ' is-new' : ''));
      li.style.setProperty('--tag-color', t.color);
      li.style.setProperty('--tag-bg', hexToRgba(t.color, 0.1));

      var top = el('div', 'wish-top');
      var tag = el('span', 'wish-tag');
      tag.innerHTML = icon('i-' + t.icon);
      tag.appendChild(doc.createTextNode(t.label));
      top.appendChild(tag);
      top.appendChild(own ? el('span', 'wish-meta', timeAgo(w.ts)) : el('span', 'wish-badge', 'Family'));
      li.appendChild(top);
      li.appendChild(el('p', 'wish-msg', w.message));
      li.appendChild(el('p', 'wish-from', '— ' + w.name));

      if (own) {
        var actions = el('div', 'wish-actions');
        if (digits) {
          var a = el('a');
          a.href = waLink(blessingText(w));
          a.target = '_blank';
          a.rel = 'noopener';
          a.innerHTML = icon('i-whatsapp');
          a.appendChild(doc.createTextNode('Send to family'));
          actions.appendChild(a);
        }
        var rm = el('button');
        rm.type = 'button';
        rm.innerHTML = icon('i-trash');
        rm.appendChild(doc.createTextNode('Remove'));
        rm.addEventListener('click', function () {
          mine = mine.filter(function (x) { return x.id !== w.id; });
          storeSet(STORE_KEY, mine);
          if (li.parentNode) li.parentNode.removeChild(li);
          updateCount();
          toast('Blessing removed from this phone');
        });
        actions.appendChild(rm);
        li.appendChild(actions);
      }
      return li;
    }
    function updateCount() {
      var total = mine.length + (CONFIG.preloadedWishes || []).length;
      countEl.textContent = total + (total === 1 ? ' blessing' : ' blessings');
    }
    function render() {
      wall.textContent = '';
      mine.slice().sort(function (a, b) { return b.ts - a.ts; }).forEach(function (w) { wall.appendChild(card(w, true)); });
      (CONFIG.preloadedWishes || []).forEach(function (w) { if (w && w.message) wall.appendChild(card(w, false)); });
      updateCount();
    }
    render();

    function setError(input, errEl, msg) {
      errEl.textContent = msg || '';
      if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    function updateCounter() { counter.textContent = msgIn.value.length + '/' + maxLen; }
    msgIn.addEventListener('input', function () { updateCounter(); if (msgIn.value.trim()) setError(msgIn, msgErr, ''); });
    nameIn.addEventListener('input', function () { if (nameIn.value.trim()) setError(nameIn, nameErr, ''); });
    updateCounter();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = nameIn.value.trim().replace(/\s+/g, ' ');
      var message = msgIn.value.trim();
      var checked = form.querySelector('input[name="tag"]:checked');
      var tagId = checked ? checked.value : tags[0].id;
      var bad = false;
      if (!name) { setError(nameIn, nameErr, 'Please add your name'); bad = true; } else setError(nameIn, nameErr, '');
      if (message.length < 2) { setError(msgIn, msgErr, 'Please write a short blessing'); bad = true; } else setError(msgIn, msgErr, '');
      if (bad) { (name ? msgIn : nameIn).focus(); return; }

      var wish = {
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
        name: name.slice(0, 40),
        tag: tagId,
        message: message.slice(0, maxLen),
        ts: Date.now()
      };
      mine.push(wish);
      var saved = storeSet(STORE_KEY, mine);
      storeSet(NAME_KEY, wish.name);

      wall.insertBefore(card(wish, true, true), wall.firstChild);
      updateCount();
      msgIn.value = '';
      updateCounter();

      successName.textContent = wish.name;
      if (digits) { successWa.href = waLink(blessingText(wish)); successWa.hidden = false; }
      else { successWa.hidden = true; }
      success.hidden = false;
      if (!saved) toast('Shown below — but this browser couldn’t save it for later.');
      petalBurst(16, 1);
    });
  }

  /* ------------------------------------------------ contact & sharing */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = el('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
      doc.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
      ta.parentNode.removeChild(ta);
      if (ok) resolve(); else reject(new Error('copy failed'));
    });
  }

  function initContact() {
    var digits = phoneDigits();
    var waBtn = $('#waHostBtn'), callBtn = $('#callBtn'), phoneLink = $('#hostPhone');
    if (digits) {
      waBtn.href = 'https://wa.me/' + digits + '?text=' + encodeURIComponent(CONFIG.contact.whatsappMessage || '');
      callBtn.href = 'tel:+' + digits;
      phoneLink.href = 'tel:+' + digits;
    } else {
      [waBtn, callBtn, phoneLink].forEach(function (a) {
        a.setAttribute('aria-disabled', 'true');
        a.removeAttribute('target');
        a.addEventListener('click', function (e) { e.preventDefault(); toast('The contact number will be added soon.'); });
      });
    }

    var url = shareUrl();
    var text = '🪔 You’re invited to the Chhathi Sanskar of ' + CONFIG.baby.name + '!\n' +
      D.dateLong + ' · Puja from ' + D.pujaClock + '\n' +
      'With love, ' + D.parentsFull +
      (url ? '\n\nOpen the invitation: ' + url : '');
    $('#waShareBtn').href = 'https://wa.me/?text=' + encodeURIComponent(text);

    $('#copyLinkBtn').addEventListener('click', function () {
      if (!url) { toast('Put the invitation online first to get a shareable link.'); return; }
      copyText(url).then(function () { toast('Link copied — paste it anywhere to share'); })
        .catch(function () { toast(url); });
    });
  }

  /* ------------------------------------- remind the owner what's left */
  function reportPlaceholders() {
    var checks = {
      'venue.name': CONFIG.venue.name,
      'venue.address': CONFIG.venue.address,
      'contact.phone': CONFIG.contact.phone
    };
    (CONFIG.elders || []).forEach(function (e, i) { checks['elders[' + i + '].names'] = e && e.names; });
    var todo = Object.keys(checks).filter(function (k) { return isPlaceholder(checks[k]); });
    if (todo.length) console.warn('[Invitation] Still to fill in CONFIG (script.js):\n  • ' + todo.join('\n  • '));
  }

  /* --------------------------------------------------------------- init */
  safe('bindText', bindText);
  safe('diyas', buildDiyas);
  safe('torans', function () { $$('[data-toran]').forEach(buildToran); });
  safe('mandala', function () { buildMandala($('#mandala')); });
  safe('photos', function () {
    loadInto($('[data-photo="hero"]'), CONFIG.photos.hero, 'Baby ' + CONFIG.baby.name, true);
    loadInto($('[data-photo="family"]'), CONFIG.photos.family, D.parentsFull + ' with ' + CONFIG.baby.name, false);
  });
  var music = safe('music', initMusic);
  safe('curtain', function () { initCurtain(music); });
  safe('event', initEvent);
  safe('gallery', initGallery);
  safe('blessings', initBlessings);
  safe('contact', initContact);
  safe('reveal', initReveal);
  safe('placeholders', reportPlaceholders);

  var lastWidth = window.innerWidth;
  window.addEventListener('resize', debounce(function () {
    if (Math.abs(window.innerWidth - lastWidth) < 30) return;
    lastWidth = window.innerWidth;
    $$('[data-toran]').forEach(buildToran);
  }, 250));
})();
