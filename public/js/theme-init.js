(function () {
  var THEME_KEY = 'dr_theme';
  var LANG_KEY = 'dr_lang';
  var THEME_COLORS = {
    light: '#f3f5f7',
    dark: '#0e1726',
  };

  function getPreferredTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function getPreferredLang() {
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'id' || saved === 'en') return saved;
    } catch (_) {}
    return 'id';
  }

  function applyPreferences() {
    var root = document.documentElement;
    var theme = getPreferredTheme();
    var lang = getPreferredLang();

    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    root.dataset.lang = lang;
    root.lang = lang;

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', THEME_COLORS[theme]);
    }
  }

  applyPreferences();
  document.addEventListener('astro:after-swap', applyPreferences);
})();