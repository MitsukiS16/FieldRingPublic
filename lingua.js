// Portuguese pages send a device in another language to the English ones.
// A language picked at the top of the page (?lang=) is remembered and always wins.
(function () {
  var picked = new URLSearchParams(location.search).get('lang');
  try {
    if (picked) localStorage.setItem('lang', picked);
    else picked = localStorage.getItem('lang');
  } catch (e) { /* storage blocked: go by the device */ }
  var wanted = picked || (/^pt/i.test(navigator.language || 'pt') ? 'pt' : 'en');
  if (wanted === 'en' && /^pt/.test(document.documentElement.lang)) {
    location.replace(document.querySelector('link[hreflang="en"]').href + location.hash.replace('#fontes', '#sources').replace('#contacto', '#contact').replace('#computador', '#computer').replace('#perguntas', '#questions'));
  }
})();
