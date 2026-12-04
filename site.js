/* Yangsiyu Chen · Portfolio — FR / EN switch, project deck, accordions, copy email */
(function () {
  var KEY = 'ysc-lang';
  var root = document.documentElement;

  /* ---------- language ---------- */
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  function setLang(lang, save) {
    if (lang !== 'en') lang = 'fr';
    root.lang = lang;
    if (save) store(lang);
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    document.querySelectorAll('[data-alt-en]').forEach(function (el) {
      if (!el.hasAttribute('data-alt-fr')) el.setAttribute('data-alt-fr', el.getAttribute('alt') || '');
      el.setAttribute('alt', el.getAttribute('data-alt-' + lang));
    });
    document.querySelectorAll('[data-aria-en]').forEach(function (el) {
      if (!el.hasAttribute('data-aria-fr')) el.setAttribute('data-aria-fr', el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', el.getAttribute('data-aria-' + lang));
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set') === lang));
    });
  }

  // ?lang=en in the URL wins (old /en links redirect here), then the saved choice, then French
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'fr') { store(q); }
  setLang(q || stored() || 'fr', false);

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set'), true); });
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY && e.newValue) setLang(e.newValue, false); });

  /* ---------- reading mode (case pages) ---------- */
  document.querySelectorAll('.mode-t button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.body.setAttribute('data-mode', b.getAttribute('data-mode'));
      document.querySelectorAll('.mode-t button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    });
  });

  /* ---------- experience accordion ---------- */
  document.querySelectorAll('.job-b').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.job-b').forEach(function (x) {
        x.setAttribute('aria-expanded', 'false');
        x.querySelector('.pm').textContent = '+';
        document.getElementById(x.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        b.setAttribute('aria-expanded', 'true');
        b.querySelector('.pm').textContent = '−';
        document.getElementById(b.getAttribute('aria-controls')).hidden = false;
      }
    });
  });

  /* ---------- copy email ---------- */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var done = function () { b.classList.add('copied'); b.querySelectorAll('.c0').forEach(function (s) { s.hidden = true; }); b.querySelectorAll('.c1').forEach(function (s) { s.hidden = false; }); };
      if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done, done); else done();
    });
  });

  /* ---------- project deck: click a back tab, or swipe the front card ---------- */
  var deck = document.querySelector('.deck');
  if (deck) {
    var cards = Array.prototype.slice.call(deck.querySelectorAll('.card'));
    var tabs = Array.prototype.slice.call(deck.querySelectorAll('.tab'));
    var dots = Array.prototype.slice.call(document.querySelectorAll('.dots span'));
    var count = document.querySelector('[data-count]');
    var cur = 0;
    function show(i) {
      cur = (i + cards.length) % cards.length;
      cards.forEach(function (c, k) { c.hidden = k !== cur; });
      tabs.forEach(function (t) { t.hidden = +t.getAttribute('data-i') === cur; });
      dots.forEach(function (d, k) { d.classList.toggle('on', k === cur); });
      if (count) count.textContent = '0' + (cur + 1);
    }
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(+t.getAttribute('data-i')); }); });
    document.querySelectorAll('[data-step]').forEach(function (b) {
      b.addEventListener('click', function () { show(cur + (+b.getAttribute('data-step'))); });
    });
    cards.forEach(function (c) {
      var x0 = null, dx = 0, moved = false;
      c.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') return; x0 = e.clientX; dx = 0; moved = false; c.classList.add('dragging'); });
      c.addEventListener('pointermove', function (e) {
        if (x0 === null) return;
        dx = e.clientX - x0; if (Math.abs(dx) > 8) moved = true;
        c.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 24 + 'deg)';
      });
      function end() {
        if (x0 === null) return;
        x0 = null; c.classList.remove('dragging'); c.style.transform = '';
        if (Math.abs(dx) > 80) show(cur + (dx < 0 ? 1 : -1));
      }
      c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
      c.addEventListener('click', function (e) { if (moved) { e.preventDefault(); moved = false; } });
    });
    show(0);
  }
})();
