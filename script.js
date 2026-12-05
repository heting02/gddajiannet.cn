'use strict';

const languageLinks = document.querySelectorAll('.site-nav a[href="#english"], .site-nav a[href="#zh-hant"]');

function updateLanguageNavigation() {
  const target = document.getElementById(window.location.hash.slice(1));
  const currentLanguage = target?.closest('#zh-hant') ? '#zh-hant' : '#english';

  for (const link of languageLinks) {
    if (link.getAttribute('href') === currentLanguage) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

updateLanguageNavigation();
window.addEventListener('hashchange', updateLanguageNavigation);
