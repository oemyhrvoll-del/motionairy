/* Motionairy landing page */
(function () {
  'use strict';

  /* Where bookings go.
     formEndpoint: a form service URL that accepts a JSON POST and forwards it by e-mail.
     formKey: the public form key, for services that expect one in the body (sent as access_key).
     contactEmail: shown as the fallback if sending fails; also used if no endpoint is set.
     PRICES: each price is written once, on its price card in index.html (data-price). The form reads it from there. */
  var CONFIG = { formEndpoint: 'https://api.web3forms.com/submit', formKey: '6a4a4f6c-94c3-4486-adc1-3b3d1d72c241', contactEmail: 'hei@motionairy.no' };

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
    navFilms: 'Films', navPrices: 'Prices', navServices: 'Services', navFormats: 'Formats', navProcess: 'Process', navContact: 'Book',
    ctaStart: 'Book a film', ctaPrices: 'See prices',
    heroLabel: '3D animated films for companies',
    heroTitle: '3D animated film at a fixed price.', heroTitle2: 'Delivered in 5 to 10 working days.',
    heroLede: 'Motionairy makes tailor-made 3D animated explainer films and commercials for companies, with characters and a look shaped to your brand.',
    wmAlt: 'The Motionairy logo in 3D', tlPause: 'Pause the clip', tlPlay: 'Play the clip', heroVidLabel: 'Excerpt from the film we made for Student',
    tlHint: 'Drag the timeline', tlSlider: 'Timeline for the film clip',
    pfLabel: 'Films', pfTitle: 'Films we have made.',
    pfBody: 'A selection of explainer films and commercials. Select a film to watch it with sound. The films are in Norwegian.',
    pfPlay: 'Play the film', lbClose: 'Close the film',
    typeExplainer: 'Explainer film', typeAd: 'Commercial',
    typeCampaign: 'Campaign package', typeSub: 'Subscription', perMo: '/ mo.', perMonth: 'per month',
    subKicker: 'Subscription', subTitle: 'A new commercial every month.', subPer: 'per month ex. VAT',
    sub1: 'One Commercial a month: up to 30 seconds, one format.', sub2: 'Three rounds of changes on that month\u2019s film.', sub3: 'Minimum two months.', sub4: 'Invoiced monthly in advance.',
    subNote: 'Unused changes and films do not carry over to the next month.', subGo: 'Start subscription',
    subSave: 'You save {x} per film compared with the single-film price.',
    fmtShots: 'Stills from the film about the Christmas quiz at Festiviteten, shown in the selected format',
    priLabel: 'Prices', priTitle: 'Fixed price. Finished film in days, not weeks.',
    priVat: 'ex. VAT', priPick: 'Book',
    priPick1: 'Book: Commercial', priPick2: 'Book: Explainer film', priPick3: 'Book: Campaign package',
    pri1a: 'Up to 30 seconds.', pri1b: 'Script, characters in your style, music and text.', pri1c: 'One format.', pri1d: 'Two rounds of changes.', pri1e: 'Delivered in 5 working days.',
    pri2a: 'Up to 60 seconds.', pri2b: 'Script and storyboard, Norwegian voice-over, music and subtitles.', pri2c: 'Two formats.', pri2d: 'Two rounds of changes.', pri2e: 'Delivered in 7 working days.',
    pri3a: 'A film of up to 90 seconds, a 30-second commercial version and three short clips.', pri3b: 'All four formats.', pri3c: 'Delivered in 10 working days.',
    priNote: 'All prices are ex. VAT. Delivery time counts from the approved script.',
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
    ctcLabel: 'Book', ctcTitle: 'Book your film',
    ctcBody: 'Choose a package and tell us briefly what the film should say. You get a reply within one working day, and pay nothing until the job is confirmed.',
    ctcAlt: 'Want a quote or more information first?', ctcAltGo: 'Send an enquiry',
    askTitle: 'Ask for a quote', askBody: 'Tell us briefly what you need or what you are wondering about. You get a reply within one working day, with no obligation.',
    askAlt: 'Ready to book?', askAltGo: 'Go to booking',
    tabsLabel: 'Choose a form', tabBook: 'Book a film', tabAsk: 'Quote and questions',
    aMsg: 'What would you like a quote for, or what are you wondering about?', aSend: 'Send enquiry',
    aNote: 'Your details are only used to answer your enquiry.',
    askDoneTitle: 'Thank you, your enquiry has been received.',
    askMail: 'Your e-mail program should now open with the enquiry ready to send.',
    askFail: 'Something went wrong and the enquiry was not sent. Please try again, or write to',
    priLaunch: 'Launch price for the first ten bookings and enquiries.',
    priAsk: 'Need something else?', priAskGo: 'Ask for a quote',
    fPack: 'Package', fVat: 'Launch price on the film packages. Prices are ex. VAT.', errPack: 'Please choose a package.',
    fName: 'Name', fCompany: 'Company', fEmail: 'E-mail', fPhone: 'Phone',
    fAbout: 'What should the film be about?', fWhen: 'When do you need the film?',
    fOpt: '(optional)', fSend: 'Send booking',
    fNote: 'Your details are only used to handle your booking.',
    errReq: 'Please fill in this field.', errEmail: 'Please enter a valid e-mail address.',
    doneTitle: 'Thank you, your booking has been received.', doneBody: 'We will reply within one working day.',
    pfFrom: 'A film in this style: from', priT1: 'Half is invoiced at the start, the rest when the film is approved.', priT2: 'Two rounds of changes are included.', priT3: 'The delivery date is agreed in writing.', addTitle: 'Add-ons', addHint: 'Extra length, more formats, languages and express', add1: 'Extra length, per started 10 seconds', add2: 'One extra format', add3: 'All four formats (16:9, 1:1, 4:5 and 9:16)', add4: 'Three short clips cut from the film', add5: 'Extra language version with new voice and text', add6: 'Norwegian voice-over on a Commercial', add7: 'Extra round of changes', add8: 'Your own mascot or character made for reuse', add9: 'Express: half the delivery time, when we have capacity', add9v: '+25%, minimum NOK\u00a02,900', addNote: 'Add-ons are ex. VAT and come on top of the package price.', smpTitle: 'Not sure? Get a free sample scene.', smpBody: 'We make a sample scene of 6 to 8 seconds with your product, so you can see the style before you decide. The offer is for companies.', smpGo: 'Ask for a sample scene', smpMsg: 'We would like a free sample scene.\nCompany and website: \nProduct or service: ', faqLabel: 'Questions and answers', faqTitle: 'Good to know before you book.', faq1Q: 'Who owns the film?', faq1A: 'You do. Once the final invoice is paid, you receive the finished files and can use the film freely in your own channels and ads, with no time limit.', faq2Q: 'How do you use AI?', faq2A: 'The films are made with AI-assisted tools and directed by a person, from first draft to finished film. You approve the script and storyboard before animation begins.', faq3Q: 'What if we are not happy with the script?', faq3A: 'Then we change it before moving on. Animation only starts once you have approved the script, and the delivery time counts from that day.', faq4Q: 'Is VAT added on top?', faq4A: 'All prices are stated ex. VAT. Any VAT comes in addition and is shown clearly in the confirmation you receive before the job starts.',
    vat: 'ex. VAT',
    ftrLine: '3D animated explainer films and commercials for companies.',
    ftrPart: 'Motionairy is part of Student AS', ftrOrg: 'Org. no.', privacy: 'Privacy',
    msgMail: 'Your e-mail program should now open with the booking ready to send.',
    msgFail: 'Something went wrong and the booking was not sent. Please try again, or write to',
    msgSending: 'Sending\u2026',
    title: 'Motionairy \u2013 3D animated films for companies',
    desc: 'Motionairy makes tailor-made 3D animated explainer films and commercials for companies, with characters and a look shaped to your brand.'
  };
  var NO = {
    tlPause: 'Sett klippet p\u00e5 pause', tlPlay: 'Spill av klippet',
    menuOpen: '\u00c5pne menyen', menuClose: 'Lukk menyen',
    pfPlay: 'Spill av filmen',
    smpMsg: 'Vi \u00f8nsker en gratis pr\u00f8vescene.\nBedrift og nettside: \nProdukt eller tjeneste: ',
    msgMail: 'E-postprogrammet ditt skal n\u00e5 \u00e5pne seg med bestillingen klar til sending.',
    msgFail: 'Noe gikk galt, og bestillingen ble ikke sendt. Pr\u00f8v igjen, eller skriv til',
    vat: 'eks. mva.', perMonth: 'per m\u00e5ned',
    subSave: 'Dere sparer {x} per film mot enkeltprisen.',
    askTitle: 'Be om tilbud', askBody: 'Fortell kort hva dere trenger eller lurer p\u00e5. Du f\u00e5r svar innen \u00e9n arbeidsdag, helt uforpliktende.',
    askAlt: 'Klar til \u00e5 bestille?', askAltGo: 'G\u00e5 til bestilling',
    askDoneTitle: 'Takk, foresp\u00f8rselen er mottatt.',
    askMail: 'E-postprogrammet ditt skal n\u00e5 \u00e5pne seg med foresp\u00f8rselen klar til sending.',
    askFail: 'Noe gikk galt, og foresp\u00f8rselen ble ikke sendt. Pr\u00f8v igjen, eller skriv til',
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
    syncPlayLabel(); syncFilms(); syncMenuLabel(); syncPrices();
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

  /* ---------- hero: film clip driven by the timeline ---------- */
  var D = 6000, FPS = 24;
  var vid = $('#heroVid'), playing = !reduced, heroVisible = true, scrubbing = false;
  var playBtn = $('#tlPlay'), lanes = $('#tlLanes'), tcEl = $('#tc');

  function syncPlayLabel() {
    if (!playBtn) return;
    playBtn.classList.toggle('is-paused', !playing);
    playBtn.setAttribute('aria-label', t(playing ? 'tlPause' : 'tlPlay'));
  }
  function now() { return clamp((vid.currentTime || 0) * 1000, 0, D); }
  function seek(ms) { ms = clamp(ms, 0, D - 40); try { vid.currentTime = ms / 1000; } catch (e) {} draw(true, ms); }
  function applyState() {
    var run = playing && heroVisible && !scrubbing;
    if (run) {
      var pr = vid.play();
      if (pr && pr.catch) pr.catch(function () { playing = false; syncPlayLabel(); });
      tick();
    } else { vid.pause(); }
  }
  var lastTc = '', raf = 0;
  function draw(force, at) {
    var ms = typeof at === 'number' ? at : now(), f = ms / D;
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

  if (lanes && vid) {
    vid.muted = true;
    vid.addEventListener('loadedmetadata', function () { if (isFinite(vid.duration) && vid.duration > 1) D = Math.round(vid.duration * 1000); draw(true); });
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
      if (ev.key === 'End') { ev.preventDefault(); playing = false; syncPlayLabel(); applyState(); seek(D); return; }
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
      es.forEach(function (e) { e.target.classList.toggle('is-live', e.isIntersecting); syncLive(e.target, e.isIntersecting); });
    }, { threshold: 0.15 });
    $$('[data-anim]').forEach(function (el) { liveObs.observe(el); });
  } else {
    $$('.rv').forEach(function (el) { el.classList.add('is-in'); });
    $$('[data-anim]').forEach(function (el) { el.classList.add('is-live'); syncLive(el, true); });
  }
  /* service cards: the small film clips load and play only while their card is on screen; with reduced motion they stay as still images */
  function syncLive(card, on) {
    $$('video.lv', card).forEach(function (v) {
      if (on && !reduced) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause();
    });
  }
  $$('.mini').forEach(function (m) {
    var v = $('video', m);
    if (v) v.addEventListener('timeupdate', function () { if (v.duration) m.style.setProperty('--p', (v.currentTime / v.duration).toFixed(3)); });
  });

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
      $$('.fmt__shot', frame).forEach(function (im) { im.classList.toggle('is-on', im.dataset.r === tabs[cur].dataset.r); });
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

  /* ---------- booking and enquiry forms ---------- */
  var form = $('#form'), askForm = $('#formAsk'), done = $('#formDone');
  /* where the visitor arrived, kept in memory only (no cookies, no storage) */
  var ARRIVAL = { url: window.location.href, referrer: doc.referrer || '' };

  /* prices: the number is read once from each price card, then shown in the visitor's language on the card and in the form */
  var PRICE = {};
  $$('.pri__card [data-price], .sub__price [data-price]').forEach(function (el) { PRICE[el.dataset.price] = parseInt(el.textContent.replace(/\D/g, ''), 10); });
  function fmtPrice(n) {
    if (!n) return '';
    var g = String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '\u00a0');
    return lang === 'en' ? 'NOK\u00a0' + g : g + '\u00a0kr';
  }
  function syncPrices() {
    $$('[data-price]').forEach(function (el) { el.textContent = fmtPrice(PRICE[el.dataset.price]); });
    $$('[data-amt]').forEach(function (el) { el.textContent = fmtPrice(parseInt(el.dataset.amt, 10)); });
    /* the saving is shown only when a single Reklamefilm costs more than a month of subscription */
    var sv = $('#subSave'), diff = (PRICE.Reklamefilm || 0) - (PRICE.Abonnement || 0);
    if (sv) { sv.hidden = !(diff > 0); sv.textContent = diff > 0 ? t('subSave').replace('{x}', fmtPrice(diff)) : ''; }
    syncSum();
  }
  function picked() { var c = form && $('input[name="package"]:checked', form); return c ? c.value : ''; }
  function packName(v) { var c = form && $('input[name="package"][value="' + v + '"]', form); return c ? $('.pk__name', c.parentNode).textContent : v; }
  function syncSum() { var s = $('#doneSum'), v = s && s.dataset.pack; if (s) s.textContent = v ? packName(v) + ' \u00b7 ' + fmtPrice(PRICE[v]) + ' ' + (v === 'Abonnement' ? t('perMonth') + ' ' : '') + t('vat') : ''; }

  /* status line under a form; re-rendered when the language changes */
  var lastMsgEl = null;
  function showMsg(key, el) {
    if (el) lastMsgEl = el;
    var m = lastMsgEl; if (!m) return;
    lastMsgKey = key; m.hidden = false; m.textContent = t(key);
    if (/Fail$/.test(key) && CONFIG.contactEmail) {
      var a = doc.createElement('a'); a.href = 'mailto:' + CONFIG.contactEmail; a.textContent = CONFIG.contactEmail;
      m.appendChild(doc.createTextNode(' ')); m.appendChild(a); m.appendChild(doc.createTextNode('.'));
    }
  }
  function clearMsg() { if (lastMsgEl) lastMsgEl.hidden = true; lastMsgKey = null; }

  /* two forms in one panel: "book" (order a package now) and "ask" (quote or question) */
  var MODES = {
    book: { form: form, title: 'ctcTitle', body: 'ctcBody', alt: 'ctcAlt', go: 'ctcAltGo', other: 'ask' },
    ask: { form: askForm, title: 'askTitle', body: 'askBody', alt: 'askAlt', go: 'askAltGo', other: 'book' }
  };
  var mode = 'book', formTabs = $$('#formTabs [role="tab"]');
  function setKey(el, key) { if (el) { el.dataset.i18n = key; el.textContent = t(key); } }
  function setMode(m) {
    if (!MODES[m] || !form || !askForm) return;
    mode = m;
    var cfg = MODES[m];
    formTabs.forEach(function (b) { var on = b.dataset.mode === m; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on ? 'true' : 'false'); b.tabIndex = on ? 0 : -1; });
    form.hidden = m !== 'book'; askForm.hidden = m !== 'ask'; if (done) done.hidden = true;
    clearMsg();
    setKey($('#ctcTitle'), cfg.title); setKey($('#ctcBody'), cfg.body); setKey($('#ctcAlt'), cfg.alt);
    var sw = $('#ctcSwitch'); if (sw) { setKey(sw, cfg.go); sw.dataset.mode = cfg.other; }
  }
  formTabs.forEach(function (b, i) {
    b.addEventListener('click', function () { setMode(b.dataset.mode); });
    b.addEventListener('keydown', function (ev) {
      if (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft') return;
      ev.preventDefault();
      var n = formTabs[(i + (ev.key === 'ArrowRight' ? 1 : formTabs.length - 1)) % formTabs.length];
      setMode(n.dataset.mode); n.focus();
    });
  });
  /* links elsewhere on the page open the right form */
  $$('a[href="#contact"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      setMode(a.dataset.mode || 'book');
      if (a.dataset.prefill) { var pm = $('#a-msg'); if (pm && !pm.value.trim()) pm.value = t(a.dataset.prefill); }
      if (a.id === 'ctcSwitch') {
        ev.preventDefault();
        var tl = $('#formTabs'); if (tl) tl.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
      }
    });
  });
  /* price cards: "Bestill" opens the booking form with that package selected */
  $$('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!form) return;
      var c = $('input[name="package"][value="' + b.dataset.pick + '"]', form);
      if (c) { c.checked = true; checkPack(); }
    });
  });
  function checkPack() { var ok = !!picked(), f = $('#f-pack'); if (f) f.classList.toggle('is-bad', !ok); return ok; }

  var busy = false;
  function showDone(titleKey, pack) {
    var s = $('#doneSum'); if (s) { s.dataset.pack = pack || ''; syncSum(); }
    setKey($('#doneTitle'), titleKey);
    clearMsg(); form.hidden = true; askForm.hidden = true; done.hidden = false;
    try { done.focus({ preventScroll: true }); } catch (e) { done.focus(); }
    var top = done.getBoundingClientRect().top;
    if (top < 80 || top > window.innerHeight - 160) done.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
  }
  /* opts.build(val) returns the fields to send; opts.pre() runs extra checks and returns an element to focus, or null */
  function wire(f, opts) {
    if (!f) return;
    var msg = $('.form__msg', f), btn = $('button[type="submit"]', f);
    var req = $$('input[required]:not([type="radio"]), textarea[required]', f);
    var check = function (inp) { var ok = inp.checkValidity() && inp.value.trim() !== ''; inp.closest('.fld').classList.toggle('is-bad', !ok); inp.setAttribute('aria-invalid', ok ? 'false' : 'true'); return ok; };
    req.forEach(function (inp) { inp.addEventListener('input', function () { if (inp.closest('.fld').classList.contains('is-bad')) check(inp); }); });
    var setBusy = function (on) { busy = on; if (btn) { btn.disabled = on; btn.setAttribute('aria-busy', on ? 'true' : 'false'); } };
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (busy) return;
      var first = opts.pre ? opts.pre() : null;
      var bad = req.filter(function (inp) { return !check(inp); });
      if (first) { first.focus(); return; }
      if (bad.length) { bad[0].focus(); return; }
      var fd = new FormData(f);
      if (fd.get('website')) return;
      var val = function (k) { return String(fd.get(k) || '').trim(); };
      var data = opts.build(val);
      data.from_name = 'motionairy.no'; data.language = lang;
      data.landing_page = ARRIVAL.url; data.referrer = ARRIVAL.referrer;
      if (CONFIG.formEndpoint) {
        if (CONFIG.formKey) data.access_key = CONFIG.formKey;
        setBusy(true); showMsg('msgSending', msg);
        var ctl = window.AbortController ? new AbortController() : null;
        var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 20000);
        fetch(CONFIG.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: ctl ? ctl.signal : undefined })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === false) throw new Error(r.status); }); })
          .then(function () { clearTimeout(timer); setBusy(false); f.reset(); showDone(opts.doneKey, data.package); })
          .catch(function () { clearTimeout(timer); setBusy(false); showMsg(opts.failKey, msg); });
      } else if (CONFIG.contactEmail) {
        window.location.href = 'mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent(data.subject) + '&body=' + encodeURIComponent(opts.mail(data));
        showMsg(opts.mailKey, msg);
      }
    });
  }
  if (form && askForm && done) {
    $$('input[name="package"]', form).forEach(function (c) { c.addEventListener('change', checkPack); });
    wire(form, {
      doneKey: 'doneTitle', failKey: 'msgFail', mailKey: 'msgMail',
      pre: function () { return checkPack() ? null : $('input[name="package"]', form); },
      build: function (val) {
        var pack = picked();
        return {
          subject: 'Bestilling: ' + pack + ' \u2013 ' + val('company'), type: 'Bestilling',
          package: pack, price: String(PRICE[pack] || '') + (pack === 'Abonnement' ? ' kr per m\u00e5ned eks. mva.' : ' kr eks. mva.'),
          name: val('name'), company: val('company'), email: val('email'), phone: val('phone'),
          about: val('about'), deadline: val('deadline')
        };
      },
      mail: function (d) { return [d.package + ' (' + d.price + ')', '', d.name, d.company, d.email, d.phone, '', d.about, '', d.deadline].join('\n'); }
    });
    wire(askForm, {
      doneKey: 'askDoneTitle', failKey: 'askFail', mailKey: 'askMail',
      build: function (val) {
        return {
          subject: 'Foresp\u00f8rsel: ' + (val('company') || val('name')), type: 'Foresp\u00f8rsel',
          name: val('name'), company: val('company'), email: val('email'), phone: val('phone'),
          message: val('message')
        };
      },
      mail: function (d) { return [d.name, d.company, d.email, d.phone, '', d.message].join('\n'); }
    });
    /* motionairy.no/#tilbud opens the enquiry form directly */
    if (/^#(tilbud|offer)$/.test(window.location.hash)) {
      setMode('ask');
      var moved = false, goAsk = function () { var c = $('#contact'); if (c && !moved) c.scrollIntoView(); };
      ['wheel', 'touchstart', 'keydown'].forEach(function (e) { window.addEventListener(e, function () { moved = true; }, { passive: true, once: true }); });
      goAsk(); window.addEventListener('load', function () { goAsk(); setTimeout(goAsk, 500); setTimeout(goAsk, 1500); });
    }
  }
  syncPrices();

  /* ---------- start ---------- */
  var nav = (navigator.language || 'nb').toLowerCase();
  if (!/^(nb|nn|no)\b/.test(nav)) setLang('en');
})();
