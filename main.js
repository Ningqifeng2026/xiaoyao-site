/* xiaoyao.su — language switching (zh / ru / en), persisted across pages */
(function () {
  var root = document.documentElement;
  var LANGS = { zh: 'zh-CN', ru: 'ru', en: 'en' };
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
})();
