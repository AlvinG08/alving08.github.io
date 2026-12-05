// Apply saved theme/language before first paint to avoid a flash.
// Loaded synchronously in <head>.
(function () {
  var d = document.documentElement;
  var params = new URLSearchParams(location.search);
  var theme = localStorage.getItem('theme') ||
    (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  // Browser language: first of the user's preferred languages that we support
  function browserLang() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).toLowerCase().slice(0, 2);
      if (code === 'es' || code === 'en') return code;
    }
    return 'en';
  }
  var lang = params.get('lang') || localStorage.getItem('lang') || browserLang();
  if (lang !== 'es' && lang !== 'en') lang = 'en';
  d.setAttribute('data-theme', theme);
  d.setAttribute('data-lang', lang);
  d.setAttribute('lang', lang);
})();
