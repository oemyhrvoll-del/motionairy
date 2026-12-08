/* Motionairy landing page */
(function () {
  'use strict';

  /* Where enquiries go. Set ONE of these before launch.
     formEndpoint: a form service URL that accepts a JSON POST (for example Formspree).
     contactEmail: an address; the form then opens the visitor's e-mail program instead. */
  var CONFIG = { formEndpoint: '', contactEmail: 'hei@motionairy.no' };

  var doc = document, root = doc.documentElement;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };

  /* ---------- language ---------- */
  var EN = {
    skip: 'Skip to content', navLabel: 'Main menu', langLabel: 'Language', ftrNavLabel: 'Footer menu',
    menuOpen: 'Open the menu', menuClose: 'Close the menu',
    navFilms: 'Films', navServices: 'Services', navFormats: 'Formats', navProcess: 'Process', navContact: 'Contact',
    ctaStart: 'Start a project', ctaSee: 'See the films',
    heroLabel: '3D animated films for companies',
    heroTitle: '3D animated films that lift your message.',
    heroLede: 'Motionairy makes tailor-made 3D animated explainer films and commercials for companies, with characters and a look shaped to your brand.',
    wmAlt: 'The Motionairy logo in 3D', tlPause: 'Pause the animation', tlPlay: 'Play the animation',
    tlHint: 'Drag the timeline', tlSlider: 'Timeline for the logo animation',
    pfLabel: 'Films', pfTitle: 'Films we have made.',
    pfBody: 'A selection of explainer films and commercials. Select a film to watch it with sound. The films are in Norwegian.',
    pfPlay: 'Play the film', lbClose: 'Close the film',
    typeExplainer: 'Explainer film', typeAd: 'Commercial',
    svcLabel: 'Services', svcTitle: 'Films that explain, sell and stay in mind.',
    svc1Title: 'Commercials', svc1Body: 'Short 3D animated commercials made to catch attention in the feed and on the screens where your customers are.',
    svc2Title: 'Explainer films', svc2Body: 'Make the complicated simple. An explainer film shows what you offer and why it matters, step by step.',
    svc3Title: 'Characters in your look', svc3Body: 'Characters, colours and settings are shaped to your brand, so the film looks like you and no one else.',
    svc4Title: 'Short clips for social media', svc4Body: 'Shorter versions and cut-downs of the film, ready for Reels, Stories, TikTok and Shorts.',
    fmtLabel: 'Formats', fmtTitle: 'One film, shaped for every screen.',
    fmtBody: 'What works in landscape does not automatically work in portrait. Motionairy adapts framing and pacing to each format, so the message lands wherever the film is shown.',
    fmt1Name: 'Landscape', fmt1Use: 'Website, YouTube, presentations',
    fmt2Name: 'Square', fmt2Use: 'Feed posts',
    fmt3Name: 'Portrait', fmt3Use: 'Mobile feed',
    fmt4Name: 'Vertical', fmt4Use: 'Stories, Reels, TikTok, Shorts',
    prcLabel: 'Process', prcTitle: 'From idea to finished film in four steps.',
    prc1Title: 'Brief', prc1Body: 'We start with the goal: who will watch the film, where will it be shown, and what should the viewer do next?',
    prc2Title: 'Script and storyboard', prc2Body: 'The message becomes a script and sketches, so you see the direction before animation begins.',
    prc3Title: 'Design and animation', prc3Body: 'Characters and settings are built in your brand\u2019s colours and look, then set in motion in 3D.',
    prc4Title: 'Delivery', prc4Body: 'You receive finished files in the formats you need, ready to publish.',
    prcNote: 'The films are made with AI-assisted tools and directed by a person, from first draft to finished film.',
    ctcLabel: 'Contact', ctcTitle: 'Got a message that deserves to be seen?',
    ctcBody: 'Tell us briefly what you need, and Motionairy will get in touch for a no-obligation chat.',
    fName: 'Name', fCompany: 'Company', fEmail: 'E-mail', fNeed: 'What do you need?',
    needClips: 'Short clips', needUnsure: 'Not sure yet',
    fMsg: 'About the project', fOpt: '(optional)', fSend: 'Send enquiry',
    fNote: 'Your details are only used to reply to your enquiry.',
    errReq: 'Please fill in this field.', errEmail: 'Please enter a valid e-mail address.',
    ftrLine: '3D animated explainer films and commercials for companies.',
    msgSent: 'Thank you. Your enquiry has been sent.',
    msgMail: 'Your e-mail program should now open with the enquiry ready to send.',
    msgFail: 'Something went wrong and the enquiry was not sent. Please try again.',
    msgPreview: 'Preview: the form is not connected to an inbox yet, so the enquiry was not sent.',
    msgSending: 'Sending\u2026',
    title: 'Motionairy \u2013 3D animated films for companies',
    desc: 'Motionairy makes tailor-made 3D animated explainer films and commercials for companies, with characters and a look shaped to your brand.'
  };
  var NO = {
    tlPause: 'Sett animasjonen p\u00e5 pause', tlPlay: 'Spill av animasjonen',
    menuOpen: '\u00c5pne menyen', menuClose: 'Lukk menyen',
    pfPlay: 'Spill av filmen',
    msgSent: 'Takk. Foresp\u00f8rselen er sendt.',
    msgMail: 'E-postprogrammet ditt skal n\u00e5 \u00e5pne seg med foresp\u00f8rselen klar til sending.',
    msgFail: 'Noe gikk galt, og foresp\u00f8rselen ble ikke sendt. Pr\u00f8v igjen.',
    msgPreview: 'Forh\u00e5ndsvisning: skjemaet er ikke koblet til en innboks enn\u00e5, s\u00e5 foresp\u00f8rselen ble ikke sendt.',
    msgSending: 'Sender\u2026',
    title: doc.title,
    desc: ($('meta[name="description"]') || {}).content || ''
  };
  $$('[data-i18n]').forEach(function (el) { var k = el.dataset.i18n; if (!(k in NO)) NO[k] = el.textContent; });
  $$('[data-i18n-aria]').forEach(function (el) { var k = el.dataset.i18nAria; if (!(k in NO)) NO[k] = el.getAttribute('aria-label'); });
  $$('[data-i18n-alt]').forEach(function (el) { var k = el.dataset.i18nAlt; if (!(k in NO)) NO[k] = el.getAttribute('alt'); });
  var DICT = { no: NO, en: EN }, lang = 'no';
  var t = function (k) { return DICT[lang][k] != null ? DICT[lang][k] : NO[k]; };
  var lastMsgKey = null;

  var films = $$('.pf__media'), menuBtn = $('#menuBtn'), hdr = $('#hdr');
  function syncFilms() { films.forEach(function (b) { b.setAttribute('aria-label', t('pfPlay') + ': ' + b.dataset.title); }); }
  function syncMenuLabel() { if (menuBtn) menuBtn.setAttribute('aria-label', t(hdr.classList.contains('is-open') ? 'menuClose' : 'menuOpen')); }

  function setLang(l) {
    lang = l === 'en' ? 'en' : 'no';
    root.lang = lang === 'en' ? 'en' : 'nb';
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
    $$('.lang__b').forEach(function (b) { var on = b.dataset.lang === lang; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    doc.title = t('title');
    var md = $('meta[name="description"]'); if (md) md.content = t('desc');
    syncPlayLabel(); syncFilms(); syncMenuLabel();
    if (lastMsgKey) showMsg(lastMsgKey);
  }
  $$('.lang__b').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang); }); });

  /* ---------- mobile menu ---------- */
  function setMenu(open) {
    hdr.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    syncMenuLabel();
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () { setMenu(!hdr.classList.contains('is-open')); });
    $$('.hdr__nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    doc.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && hdr.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });
    doc.addEventListener('click', function (ev) { if (hdr.classList.contains('is-open') && !hdr.contains(ev.target)) setMenu(false); });
  }

  /* ---------- hero: logo animation driven by a real timeline ---------- */
  var D = 6000, FPS = 25;
  var anims = [], playing = !reduced, heroVisible = true, scrubbing = false;
  var playBtn = $('#tlPlay'), lanes = $('#tlLanes'), tcEl = $('#tc');

  function syncPlayLabel() {
    if (!playBtn) return;
    playBtn.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-label', t(playing ? 'tlPause' : 'tlPlay'));
  }

  function buildAnims() {
    var p = {};
    $$('.sc[data-part]').forEach(function (el) { p[el.dataset.part] = el; });
    if (!p.logo || !p.logo.animate) return false;
    var opt = { duration: D, iterations: Infinity, fill: 'both' };
    var add = function (el, kf) { anims.push(el.animate(kf, opt)); };
    add(p.logo, [
      { offset: 0, transform: 'translateY(18%) scale(.5)', opacity: 0 },
      { offset: 0.14, transform: 'translateY(18%) scale(.5)', opacity: 0, easing: 'cubic-bezier(.2,.9,.3,1)' },
      { offset: 0.21, transform: 'translateY(0%) scale(1.07)', opacity: 1, easing: 'ease-in-out' },
      { offset: 0.25, transform: 'translateY(0%) scale(.98)', opacity: 1, easing: 'ease-in-out' },
      { offset: 0.28, transform: 'translateY(0%) scale(1)', opacity: 1, easing: 'ease-in-out' },
      { offset: 0.55, transform: 'translateY(-4.5%) scale(1)', opacity: 1, easing: 'ease-in-out' },
      { offset: 0.84, transform: 'translateY(0%) scale(1)', opacity: 1, easing: 'ease-in' },
      { offset: 0.87, transform: 'translateY(1%) scale(1.04)', opacity: 1, easing: 'cubic-bezier(.6,0,.9,.4)' },
      { offset: 0.92, transform: 'translateY(-14%) scale(.6)', opacity: 0 },
      { offset: 1, transform: 'translateY(-14%) scale(.6)', opacity: 0 }
    ]);
    add(p.a, [
      { offset: 0, transform: 'translateX(-70%)', opacity: 0 },
      { offset: 0.03, transform: 'translateX(-70%)', opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' },
      { offset: 0.34, transform: 'translateX(0%)', opacity: 1, easing: 'linear' },
      { offset: 0.86, transform: 'translateX(14%)', opacity: 1, easing: 'ease-in' },
      { offset: 0.96, transform: 'translateX(34%)', opacity: 0 },
      { offset: 1, transform: 'translateX(34%)', opacity: 0 }
    ]);
    add(p.b, [
      { offset: 0, transform: 'translateX(60%)', opacity: 0 },
      { offset: 0.03, transform: 'translateX(60%)', opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' },
      { offset: 0.34, transform: 'translateX(0%)', opacity: 1, easing: 'linear' },
      { offset: 0.86, transform: 'translateX(-9%)', opacity: 1, easing: 'ease-in' },
      { offset: 0.96, transform: 'translateX(-24%)', opacity: 0 },
      { offset: 1, transform: 'translateX(-24%)', opacity: 0 }
    ]);
    add(p.c, [
      { offset: 0, transform: 'translateX(60%)', opacity: 0 },
      { offset: 0.08, transform: 'translateX(60%)', opacity: 0, easing: 'cubic-bezier(.2,.8,.3,1)' },
      { offset: 0.4, transform: 'translateX(0%)', opacity: 1, easing: 'linear' },
      { offset: 0.86, transform: 'translateX(-22%)', opacity: 1, easing: 'ease-in' },
      { offset: 0.96, transform: 'translateX(-40%)', opacity: 0 },
      { offset: 1, transform: 'translateX(-40%)', opacity: 0 }
    ]);
    add(p.glow, [
      { offset: 0, transform: 'scale(.4)', opacity: 0 },
      { offset: 0.12, transform: 'scale(.4)', opacity: 0, easing: 'cubic-bezier(.2,.9,.3,1)' },
      { offset: 0.22, transform: 'scale(1.18)', opacity: 1, easing: 'ease-in-out' },
      { offset: 0.42, transform: 'scale(1)', opacity: 0.6 },
      { offset: 0.84, transform: 'scale(1)', opacity: 0.6, easing: 'ease-in' },
      { offset: 0.92, transform: 'scale(.6)', opacity: 0 },
      { offset: 1, transform: 'scale(.6)', opacity: 0 }
    ]);
    return true;
  }

  function now() { var c = anims[0].currentTime; c = typeof c === 'number' ? c : 0; return ((c % D) + D) % D; }
  function seek(ms) { ms = clamp(ms, 0, D - 1); anims.forEach(function (a) { a.currentTime = ms; }); draw(true); }
  function applyState() {
    var run = playing && heroVisible && !scrubbing;
    anims.forEach(function (a) { run ? a.play() : a.pause(); });
    if (run) tick();
  }
  var lastTc = '', raf = 0;
  function draw(force) {
    var ms = now(), f = ms / D;
    lanes.style.setProperty('--t', f.toFixed(4));
    var totalF = Math.floor(ms / 1000 * FPS), ss = Math.floor(totalF / FPS), ff = totalF % FPS;
    var s = '00:' + (ss < 10 ? '0' : '') + ss + ':' + (ff < 10 ? '0' : '') + ff;
    if (s !== lastTc || force) {
      lastTc = s;
      tcEl.innerHTML = s.split('').map(function (ch) { return ch === ':' ? '<i class="c">:</i>' : '<i>' + ch + '</i>'; }).join('');
      lanes.setAttribute('aria-valuenow', (ms / 1000).toFixed(1));
      lanes.setAttribute('aria-valuetext', (ms / 1000).toFixed(1) + ' s');
    }
  }
  function tick() {
    cancelAnimationFrame(raf);
    (function loop() { draw(); if (playing && heroVisible && !scrubbing) raf = requestAnimationFrame(loop); })();
  }

  if (lanes && buildAnims()) {
    if (reduced) { anims.forEach(function (a) { a.pause(); }); seek(0.6 * D); }
    syncPlayLabel(); applyState(); draw(true);

    playBtn.addEventListener('click', function () { playing = !playing; syncPlayLabel(); applyState(); });

    var wasPlaying = false;
    var fromEvent = function (ev) { var r = lanes.getBoundingClientRect(); return clamp((ev.clientX - r.left) / r.width, 0, 1) * D; };
    lanes.addEventListener('pointerdown', function (ev) {
      if (ev.button) return;
      scrubbing = true; wasPlaying = playing;
      try { lanes.setPointerCapture(ev.pointerId); } catch (e) {}
      applyState(); seek(fromEvent(ev));
    });
    lanes.addEventListener('pointermove', function (ev) { if (scrubbing) seek(fromEvent(ev)); });
    var end = function () { if (!scrubbing) return; scrubbing = false; playing = wasPlaying; applyState(); };
    lanes.addEventListener('pointerup', end);
    lanes.addEventListener('pointercancel', end);
    lanes.addEventListener('keydown', function (ev) {
      var step = ev.key === 'ArrowRight' || ev.key === 'ArrowUp' ? 100 : ev.key === 'ArrowLeft' || ev.key === 'ArrowDown' ? -100 : 0;
      if (ev.key === 'Home') { ev.preventDefault(); playing = false; syncPlayLabel(); applyState(); seek(0); return; }
      if (ev.key === 'End') { ev.preventDefault(); playing = false; syncPlayLabel(); applyState(); seek(D - 1); return; }
      if (!step) return;
      ev.preventDefault(); playing = false; syncPlayLabel(); applyState(); seek(now() + step);
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { heroVisible = es[0].isIntersecting; applyState(); }, { threshold: 0.05 }).observe($('#editor'));
    }
  }

  /* ---------- hero: pointer depth ---------- */
  var hero = $('.hero'), win = $('.editor__win'), clouds = $$('.hero__cloud');
  if (hero && !reduced && finePointer) {
    var px = 0, py = 0, cx = 0, cy = 0, moving = false;
    var glide = function () {
      cx += (px - cx) * 0.08; cy += (py - cy) * 0.08;
      win.style.setProperty('--ry', (cx * 5).toFixed(3) + 'deg');
      win.style.setProperty('--rx', (-cy * 4).toFixed(3) + 'deg');
      clouds.forEach(function (s) { var d = +s.dataset.depth; s.style.transform = 'translate3d(' + (cx * d).toFixed(2) + 'px,' + (cy * d).toFixed(2) + 'px,0)'; });
      if (Math.abs(px - cx) > 0.001 || Math.abs(py - cy) > 0.001) requestAnimationFrame(glide); else moving = false;
    };
    hero.addEventListener('pointermove', function (ev) {
      var r = hero.getBoundingClientRect();
      px = (ev.clientX - r.left) / r.width - 0.5; py = (ev.clientY - r.top) / r.height - 0.5;
      if (!moving) { moving = true; requestAnimationFrame(glide); }
    });
    hero.addEventListener('pointerleave', function () { px = 0; py = 0; if (!moving) { moving = true; requestAnimationFrame(glide); } });
    win.style.transition = 'none';
  }

  /* ---------- scroll: header, scrubber, active menu item, process playhead ---------- */
  var prc = $('#prc'), steps = $$('.prc__step'), ticking = false;
  var navLinks = $$('.hdr__nav a'), navSecs = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight, max = doc.documentElement.scrollHeight - vh;
    hdr.classList.toggle('is-scrolled', y > 16);
    hdr.style.setProperty('--sp', max > 0 ? clamp(y / max, 0, 1).toFixed(4) : '0');
    var active = -1;
    navSecs.forEach(function (s, k) { if (s && s.getBoundingClientRect().top <= vh * 0.42) active = k; });
    if (max > 0 && y >= max - 2) active = navSecs.length - 1;
    navLinks.forEach(function (a, k) { if (k === active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    if (prc) {
      var r = prc.getBoundingClientRect(), vertical = window.innerWidth <= 900, p;
      if (vertical) p = clamp((vh * 0.62 - r.top) / r.height, 0, 1);
      else p = clamp((vh * 0.88 - r.top) / (vh * 0.5), 0, 1);
      if (reduced) p = 1;
      prc.style.setProperty('--p', p.toFixed(4));
      var headPos = p * (vertical ? r.height : r.width);
      steps.forEach(function (s) { s.classList.toggle('is-on', (vertical ? s.offsetTop : s.offsetLeft) <= headPos + (vertical ? 24 : -24) || p >= 0.999); });
    }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- reveal + only animate what is on screen ---------- */
  if ('IntersectionObserver' in window) {
    var rvObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); rvObs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.rv').forEach(function (el) { rvObs.observe(el); });
    var liveObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-live', e.isIntersecting); });
    }, { threshold: 0.15 });
    $$('[data-anim]').forEach(function (el) { liveObs.observe(el); });
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('is-in'); });
    $$('[data-anim]').forEach(function (el) { el.classList.add('is-live'); });
  }

  /* ---------- films: silent preview on hover, full film with sound in a dialog ---------- */
  var lb = $('#lb'), lbV = $('#lbVideo'), lbT = $('#lbTitle');
  function stopPreview(b) {
    var v = $('video', b);
    b._want = false; b.classList.remove('is-prev');
    if (v && !v.paused) v.pause();
  }
  function startPreview(b) {
    if (reduced || (lb && lb.open)) return;
    var v = $('video', b);
    b._want = true;
    if (!v.getAttribute('src')) {
      v.addEventListener('loadedmetadata', function () { try { v.currentTime = +b.dataset.start || 0; } catch (e) {} }, { once: true });
      v.addEventListener('playing', function () { if (b._want) b.classList.add('is-prev'); else v.pause(); });
      v.addEventListener('timeupdate', function () { if (v.duration) b.style.setProperty('--pp', (v.currentTime / v.duration).toFixed(3)); });
      v.src = b.dataset.src;
    }
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  var opener = null;
  function openFilm(b) {
    opener = b;
    films.forEach(stopPreview);
    lbT.textContent = b.dataset.title;
    lbV.poster = b.dataset.poster;
    lbV.src = b.dataset.src;
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    root.classList.add('is-locked');
    var pr = lbV.play(); if (pr && pr.catch) pr.catch(function () {});
  }
  if (lb && films.length) {
    films.forEach(function (b) {
      b.addEventListener('click', function () { openFilm(b); });
      if (finePointer) {
        b.addEventListener('pointerenter', function () { startPreview(b); });
        b.addEventListener('pointerleave', function () { stopPreview(b); });
      }
    });
    lb.addEventListener('close', function () {
      lbV.pause(); lbV.removeAttribute('src'); lbV.removeAttribute('poster'); lbV.load();
      root.classList.remove('is-locked');
      if (opener) { try { opener.focus({ preventScroll: true }); } catch (e) { opener.focus(); } opener = null; }
    });
    lb.addEventListener('click', function (ev) { if (ev.target === lb) lb.close(); });
    $('#lbClose').addEventListener('click', function () { lb.close(); });
  }
  syncFilms();

  /* ---------- formats ---------- */
  var tabs = $$('.fmt__tab'), frame = $('#fmtFrame'), stage = $('#fmtStage'), pxEl = $('#fmtPx');
  if (tabs.length && frame) {
    var cur = 0, auto = null, stageVisible = false, userPicked = false;
    var ratio = function (s) { var a = s.split(':'); return a[0] / a[1]; };
    var fit = function () {
      var cs = getComputedStyle(stage);
      var mw = stage.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var mh = stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      var r = ratio(tabs[cur].dataset.r), w = Math.min(mw, mh * r);
      frame.style.aspectRatio = 'auto'; frame.style.width = w.toFixed(1) + 'px'; frame.style.height = (w / r).toFixed(1) + 'px';
    };
    var pick = function (i, focus) {
      cur = (i + tabs.length) % tabs.length;
      tabs.forEach(function (b, k) { var on = k === cur; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
      frame.dataset.r = tabs[cur].dataset.r; pxEl.textContent = tabs[cur].dataset.px;
      fit(); if (focus) tabs[cur].focus();
    };
    var schedule = function () {
      clearInterval(auto); auto = null;
      if (stageVisible && !userPicked && !reduced) auto = setInterval(function () { pick(cur + 1); }, 3000);
    };
    tabs.forEach(function (b, k) {
      b.addEventListener('click', function () { userPicked = true; schedule(); pick(k); });
      b.addEventListener('keydown', function (ev) {
        var d = ev.key === 'ArrowDown' || ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowUp' || ev.key === 'ArrowLeft' ? -1 : 0;
        if (!d) return; ev.preventDefault(); userPicked = true; schedule(); pick(cur + d, true);
      });
    });
    window.addEventListener('resize', fit);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { stageVisible = es[0].isIntersecting; schedule(); }, { threshold: 0.4 }).observe(stage);
    pick(0);
  }

  /* ---------- enquiry form ---------- */
  var form = $('#form'), msg = $('#formMsg');
  function showMsg(key) { lastMsgKey = key; msg.hidden = false; msg.textContent = t(key); }
  if (form) {
    var check = function (inp) { var ok = inp.checkValidity(); inp.closest('.fld').classList.toggle('is-bad', !ok); inp.setAttribute('aria-invalid', ok ? 'false' : 'true'); return ok; };
    $$('input[required]', form).forEach(function (inp) { inp.addEventListener('input', function () { if (inp.closest('.fld').classList.contains('is-bad')) check(inp); }); });
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var bad = $$('input[required]', form).filter(function (inp) { return !check(inp); });
      if (bad.length) { bad[0].focus(); return; }
      var fd = new FormData(form);
      if (fd.get('website')) return;
      var data = { name: fd.get('name'), company: fd.get('company'), email: fd.get('email'), need: fd.getAll('need').join(', '), message: fd.get('message'), language: lang };
      if (CONFIG.formEndpoint) {
        showMsg('msgSending');
        fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); showMsg('msgSent'); })
          .catch(function () { showMsg('msgFail'); });
      } else if (CONFIG.contactEmail) {
        var body = [data.name, data.company, data.email, '', data.need, '', data.message].join('\n');
        window.location.href = 'mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent('Motionairy: ' + data.company) + '&body=' + encodeURIComponent(body);
        showMsg('msgMail');
      } else {
        showMsg('msgPreview');
      }
    });
  }

  /* ---------- start ---------- */
  var nav = (navigator.language || 'nb').toLowerCase();
  if (!/^(nb|nn|no)\b/.test(nav)) setLang('en');
})();
