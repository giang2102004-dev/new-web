/* GreenCompute shared script: header, footer, mobile menu and language switching.
   Translations live in assets/i18n.js (window.GC_I18N). English is the source text:
   any element with a data-t attribute is translated from its English text. */
(function () {
  var LANGS = [['en', 'EN', 'English'], ['vi', 'VI', 'Tiếng Việt'], ['id', 'ID', 'Bahasa Indonesia']];
  var PAGES = [
    ['simulator', 'simulator.html', 'Simulator'],
    ['scorer', 'scorer.html', 'Scorer'],
    ['registry', 'registry.html', 'Registry'],
    ['methodology', 'methodology.html', 'Methodology']
  ];

  function getLang() {
    try { var l = localStorage.getItem('gc-lang'); if (l && /^(en|vi|id)$/.test(l)) return l; } catch (e) {}
    return 'en';
  }
  var lang = getLang();

  // Translate one English string; {name} placeholders are filled from vars.
  function t(en, vars) {
    var dict = (window.GC_I18N || {})[lang] || {};
    var out = lang === 'en' ? en : (dict[en] || en);
    if (vars) out = out.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return out;
  }

  function apply(root) {
    (root || document).querySelectorAll('[data-t]').forEach(function (el) {
      if (el.dataset.en == null) el.dataset.en = el.textContent.trim();
      el.textContent = t(el.dataset.en);
    });
    (root || document).querySelectorAll('[data-t-aria]').forEach(function (el) {
      if (el.dataset.enAria == null) el.dataset.enAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', t(el.dataset.enAria));
    });
    (root || document).querySelectorAll('[data-t-ph]').forEach(function (el) {
      if (el.dataset.enPh == null) el.dataset.enPh = el.getAttribute('placeholder') || '';
      el.setAttribute('placeholder', t(el.dataset.enPh));
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem('gc-lang', l); } catch (e) {}
    apply();
    document.dispatchEvent(new CustomEvent('gc:lang', { detail: l }));
  }

  function header(current) {
    var nav = PAGES.map(function (p) {
      return '<a href="' + p[1] + '"' + (p[0] === current ? ' aria-current="page"' : '') + ' data-t>' + p[2] + '</a>';
    }).join('');
    var langs = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l[0] + '" aria-label="' + l[2] + '" title="' + l[2] + '">' + l[1] + '</button>';
    }).join('');
    return '<div class="wrap bar">' +
      '<a class="logo" href="index.html"><img src="assets/logo-mark.png" alt="" width="54" height="34"><span>GreenCompute</span></a>' +
      '<nav class="nav" aria-label="Main" data-t-aria>' + nav + '</nav>' +
      '<div class="header-tools"><div class="lang" role="group" aria-label="Language" data-t-aria>' + langs + '</div>' +
      '<a class="btn pill" href="simulator.html" style="padding:11px 22px" data-t>Open the app</a>' +
      '<button type="button" class="menu-btn" aria-expanded="false" aria-controls="mobile-nav" aria-label="Menu" data-t-aria><span></span></button></div>' +
      '</div>' +
      '<nav class="mobile-nav" id="mobile-nav" aria-label="Mobile" data-t-aria>' +
      '<a href="index.html"' + (current === 'home' ? ' aria-current="page"' : '') + ' data-t>Overview</a>' + nav +
      '<a class="btn pill" href="simulator.html" data-t>Open the app</a></nav>';
  }

  function footer() {
    return '<div class="wrap"><div class="cols">' +
      '<div><a class="logo" href="index.html"><img src="assets/logo-mark.png" alt="" width="48" height="30"><span>GreenCompute</span></a>' +
      '<p class="muted" style="font-size:14px" data-t>An independent academic proposal for Indonesia\'s Net Zero 2060 transition. Not an official certification.</p></div>' +
      '<div><p style="font-weight:700" data-t>Tools</p><a href="simulator.html" data-t>Pipeline simulator</a><a href="scorer.html" data-t>Facility scorer</a><a href="registry.html" data-t>Disclosure registry</a></div>' +
      '<div><p style="font-weight:700" data-t>Research</p><a href="methodology.html" data-t>Formulas and sources</a><a href="https://www.esdm.go.id" data-t>ESDM energy data</a></div>' +
      '<div><p style="font-weight:700" data-t>Course</p><p data-t>On the Path to Net Zero Transition (4208 115-1)</p><p data-t>GreenCompute Research Team</p></div>' +
      '</div><p class="fine" data-t>Grid factors: ESDM and JCM Indonesia. Capacity: Savills 2026. Power mix: PLN RUPTL 2025–2034.</p></div>';
  }

  function init() {
    var h = document.getElementById('site-header');
    if (h) {
      h.className = 'site-header';
      h.innerHTML = header(document.body.dataset.page || '');
      var btn = h.querySelector('.menu-btn'), mob = h.querySelector('.mobile-nav');
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        mob.classList.toggle('open', open);
      });
      h.querySelectorAll('.lang button').forEach(function (b) {
        b.addEventListener('click', function () { setLang(b.dataset.lang); });
      });
    }
    var f = document.getElementById('site-footer');
    if (f) { f.className = 'site-footer'; f.innerHTML = footer(); }
    apply();
    document.dispatchEvent(new CustomEvent('gc:lang', { detail: lang }));
  }

  window.GC = { t: t, apply: apply, setLang: setLang, lang: function () { return lang; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
