(function () {
  'use strict';
  if (window.__fjxInternationalControlsLoaded) return;
  window.__fjxInternationalControlsLoaded = true;

  var countries = [
    ['US','United States','USD','en-US'],['CA','Canada','CAD','en-CA'],
    ['GB','United Kingdom','GBP','en-GB'],['AU','Australia','AUD','en-AU'],['NZ','New Zealand','NZD','en-NZ'],
    ['AT','Austria','EUR','de-AT'],['BE','Belgium','EUR','nl-BE'],['BG','Bulgaria','EUR','bg-BG'],
    ['HR','Croatia','EUR','hr-HR'],['CY','Cyprus','EUR','el-CY'],['CZ','Czechia','CZK','cs-CZ'],
    ['DK','Denmark','DKK','da-DK'],['EE','Estonia','EUR','et-EE'],['FI','Finland','EUR','fi-FI'],
    ['FR','France','EUR','fr-FR'],['DE','Germany','EUR','de-DE'],['GR','Greece','EUR','el-GR'],
    ['HU','Hungary','HUF','hu-HU'],['IE','Ireland','EUR','en-IE'],['IT','Italy','EUR','it-IT'],
    ['LV','Latvia','EUR','lv-LV'],['LT','Lithuania','EUR','lt-LT'],['LU','Luxembourg','EUR','fr-LU'],
    ['MT','Malta','EUR','mt-MT'],['NL','Netherlands','EUR','nl-NL'],['PL','Poland','PLN','pl-PL'],
    ['PT','Portugal','EUR','pt-PT'],['RO','Romania','RON','ro-RO'],['SK','Slovakia','EUR','sk-SK'],
    ['SI','Slovenia','EUR','sl-SI'],['ES','Spain','EUR','es-ES'],['SE','Sweden','SEK','sv-SE']
  ];
  var country = localStorage.getItem('fjx-country');
  var language = localStorage.getItem('fjx-language');
  var currency = localStorage.getItem('fjxstudio-display-currency');
  if (country === 'PK') country = 'US';
  if (currency === 'PKR') currency = 'USD';
  var canadaPage = /^\\/virtual-assistant-canada\\/?$/i.test(window.location.pathname);

  function applyPreferences() {
    if (!country || !language || !currency) return;
    document.documentElement.lang = language === 'en' ? 'en-US' : language;
    document.documentElement.dir = /^(ar|ur)(-|$)/i.test(language) ? 'rtl' : 'ltr';
    localStorage.setItem('fjx-country', country);
    localStorage.setItem('fjx-language', language);
    localStorage.setItem('fjxstudio-display-currency', currency);
    localStorage.setItem('fjx-language-locale', language);
    window.dispatchEvent(new CustomEvent('fjx:international-preferences-changed', {
      detail: { country: country, language: language, currency: currency }
    }));
  }

  if (canadaPage && (!country || (country === 'US' && language === 'en-US' && currency === 'USD'))) {
    country = 'CA'; language = 'en-CA'; currency = 'CAD';
  }
  if (!country || !language || !currency) {
    fetch('https://ipapi.co/json/').then(function (response) {
      return response.ok ? response.json() : Promise.reject(new Error('Location lookup unavailable'));
    }).then(function (data) {
      var match = countries.find(function (item) { return item[0] === data.country_code; });
      if (match && !localStorage.getItem('fjx-country')) {
        country = match[0]; currency = match[2]; language = match[3];
      } else {
        country = country || 'US'; currency = currency || 'USD'; language = language || 'en-US';
      }
      applyPreferences();
    }).catch(function () {
      country = country || 'US'; currency = currency || 'USD'; language = language || 'en-US';
      applyPreferences();
    });
  } else {
    applyPreferences();
  }
})();
