(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang button');

  // Storage can be blocked (private mode, cleared site data); then the choice lasts for this page only.
  function storage() {
    try { return window.localStorage; } catch (e) { return null; }
  }
  var store = storage();

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      apply(b.dataset.lang);
      if (store) store.setItem('lang', b.dataset.lang);
    });
  });
  apply(store && store.getItem('lang') === 'en' ? 'en' : 'cs');
})();
