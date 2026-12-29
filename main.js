/* xiaoyao.su — language + theme switching */
(function () {
  var root = document.documentElement;
  var LANGS = { zh: 'zh-CN', ru: 'ru', en: 'en' };

  /* ---------- language ---------- */
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('[data-lang-set]'));

  function setLang(lang, save) {
    if (!LANGS[lang]) { lang = 'zh'; }
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', LANGS[lang]);
    langBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-set') === lang));
    });
    if (save) {
      try { localStorage.setItem('xy-lang', lang); } catch (e) {}
    }
  }

  langBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      setLang(b.getAttribute('data-lang-set'), true);
    });
  });

  setLang(root.getAttribute('data-lang') || 'zh', false);

  /* ---------- theme ---------- */
  var themeBtn = document.getElementById('theme-btn');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function isDark() {
    var t = root.getAttribute('data-theme');
    if (t === 'dark') { return true; }
    if (t === 'light') { return false; }
    return !!(mq && mq.matches);
  }

  function syncThemeBtn() {
    if (themeBtn) { themeBtn.setAttribute('aria-pressed', String(isDark())); }
  }

  if (themeBtn) {
    syncThemeBtn();
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('xy-theme', next); } catch (e) {}
      syncThemeBtn();
    });
  }
})();
