(function () {
  'use strict';
  if (window.__fjxInternationalControlsLoaded) return;
  window.__fjxInternationalControlsLoaded = true;

  var countries = [
    ['US','United States','USD','en-US'],['CA','Canada','CAD','en-CA'],['PK','Pakistan','PKR','ur-PK'],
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
  var languages = [
    ['en-US','English (US)'],['en-CA','English (Canada)'],['fr','French'],['de','German'],['es','Spanish'],['ar','Arabic'],['ur','Urdu'],
    ['bg','Bulgarian'],['hr','Croatian'],['cs','Czech'],['da','Danish'],['nl','Dutch'],['et','Estonian'],
    ['fi','Finnish'],['el','Greek'],['hu','Hungarian'],['ga','Irish'],['it','Italian'],['lv','Latvian'],
    ['lt','Lithuanian'],['mt','Maltese'],['pl','Polish'],['pt','Portuguese'],['ro','Romanian'],
    ['sk','Slovak'],['sl','Slovenian'],['sv','Swedish']
  ];
  var currencies = ['USD','CAD','PKR','GBP','EUR','AUD','NZD','CZK','DKK','HUF','PLN','RON','SEK'];
  var country = localStorage.getItem('fjx-country') || 'US';
  var language = localStorage.getItem('fjx-language') || 'en-US';
  var currency = localStorage.getItem('fjxstudio-display-currency') || 'USD';
  var savedCountry = localStorage.getItem('fjx-country');
  var savedLanguage = localStorage.getItem('fjx-language');
  var savedCurrency = localStorage.getItem('fjxstudio-display-currency');
  var isCanadaLandingPage = /^\/virtual-assistant-canada\/?$/i.test(window.location.pathname);
  var hasLegacyUsDefaults = savedCountry === 'US' && savedLanguage === 'en-US' && savedCurrency === 'USD';
  if (isCanadaLandingPage && (!savedCountry && !savedLanguage && !savedCurrency || hasLegacyUsDefaults)) {
    country = 'CA';
    language = 'en-CA';
    currency = 'CAD';
  }

  document.documentElement.lang = language === 'en' ? 'en-US' : language;
  document.documentElement.dir = language === 'ar' || language === 'ur' || language.indexOf('ar-') === 0 || language.indexOf('ur-') === 0 ? 'rtl' : 'ltr';

  function applyPreferences() {
    document.documentElement.lang = language === 'en' ? 'en-US' : language;
    document.documentElement.dir = language === 'ar' || language === 'ur' || language.indexOf('ar-') === 0 || language.indexOf('ur-') === 0 ? 'rtl' : 'ltr';
    localStorage.setItem('fjx-country', country);
    localStorage.setItem('fjx-language', language);
    localStorage.setItem('fjxstudio-display-currency', currency);
    localStorage.setItem('fjx-language-locale', language);
    window.dispatchEvent(new CustomEvent('fjx:international-preferences-changed', {
      detail: { country: country, language: language, currency: currency }
    }));
  }

  function make(tag, attrs, text) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    if (text) el.textContent = text;
    return el;
  }

  function mount() {
    if (document.getElementById('fjx-international-control')) return true;
    var nav = document.querySelector('.fjx-global-nav, nav[aria-label="Main navigation"], header nav, .fjx-global-header-inner');
    if (!nav) return false;

    var root = make('div', { id: 'fjx-international-control', class: 'fjx-intl-control' });
    var trigger = make('button', { type: 'button', class: 'fjx-intl-trigger', 'aria-expanded': 'false', 'aria-controls': 'fjx-intl-panel', 'aria-label': 'International settings' }, '🌐');
    var panel = make('div', { id: 'fjx-intl-panel', class: 'fjx-intl-panel', hidden: '' });
    var heading = make('strong', {}, 'International settings');
    var countryLabel = make('label', {}, 'Country or region');
    var countrySelect = make('select', { 'aria-label': 'Country or region' });
    countries.forEach(function (item) {
      var option = make('option', { value: item[0] }, item[1]);
      countrySelect.appendChild(option);
    });
    var languageLabel = make('label', {}, 'Language');
    var languageSelect = make('select', { 'aria-label': 'Language' });
    languages.forEach(function (item) { languageSelect.appendChild(make('option', { value: item[0] }, item[1])); });
    var currencyLabel = make('label', {}, 'Display currency');
    var currencySelect = make('select', { 'aria-label': 'Display currency' });
    currencies.forEach(function (item) { currencySelect.appendChild(make('option', { value: item }, item)); });
    countryLabel.appendChild(countrySelect);
    languageLabel.appendChild(languageSelect);
    currencyLabel.appendChild(currencySelect);
    panel.appendChild(heading);
    panel.appendChild(countryLabel);
    panel.appendChild(languageLabel);
    panel.appendChild(currencyLabel);
    root.appendChild(trigger);
    root.appendChild(panel);
    nav.appendChild(root);

    countrySelect.value = countries.some(function (x) { return x[0] === country; }) ? country : 'US';
    languageSelect.value = languages.some(function (x) { return x[0] === language; }) ? language : (language.indexOf('en') === 0 ? 'en-US' : 'en-US');
    currencySelect.value = currencies.indexOf(currency) >= 0 ? currency : 'USD';

    trigger.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      trigger.setAttribute('aria-expanded', String(open));
    });
    countrySelect.addEventListener('change', function () {
      country = countrySelect.value;
      var match = countries.find(function (x) { return x[0] === country; });
      if (match) {
        currency = match[2];
        language = match[0] === 'US' ? 'en-US' : (match[0] === 'CA' ? 'en-CA' : match[3].split('-')[0]);
        currencySelect.value = currency;
        languageSelect.value = language;
      }
      applyPreferences();
    });
    languageSelect.addEventListener('change', function () { language = languageSelect.value; applyPreferences(); });
    currencySelect.addEventListener('change', function () { currency = currencySelect.value; applyPreferences(); });
    document.addEventListener('click', function (event) {
      if (!root.contains(event.target)) {
        panel.hidden = true;
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
    return true;
  }

  var style = make('style', { id: 'fjx-international-controls-style' });
  style.textContent = '#fjx-international-control{position:relative;display:inline-flex;align-items:center;flex:0 0 auto;margin:0 8px;font-family:inherit;z-index:1002}#fjx-international-control .fjx-intl-trigger{display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border:1px solid #d8dfd1;border-radius:10px;background:#fff;color:#263323;font-size:18px;cursor:pointer}#fjx-international-control .fjx-intl-panel{position:absolute;right:0;top:calc(100% + 10px);width:min(290px,calc(100vw - 32px));padding:16px;border:1px solid #e2e8dc;border-radius:14px;background:#fff;box-shadow:0 12px 35px rgba(20,30,10,.16);color:#202326;text-align:left}#fjx-international-control .fjx-intl-panel[hidden]{display:none}#fjx-international-control strong{display:block;margin-bottom:12px;font-size:14px}#fjx-international-control label{display:block;margin-top:10px;font-size:12px;font-weight:650;color:#596257}#fjx-international-control select{display:block;width:100%;margin-top:5px;padding:9px 10px;border:1px solid #d7ddd2;border-radius:8px;background:#fff;color:#202326;font:inherit;font-size:13px}html[dir=rtl] #fjx-international-control .fjx-intl-panel{text-align:right;right:auto;left:0}@media(max-width:700px){#fjx-international-control{margin:0 4px}#fjx-international-control .fjx-intl-trigger{width:36px;height:36px}}';
  document.head.appendChild(style);

  if (!savedCountry && !savedLanguage && !savedCurrency) {
    fetch('https://ipapi.co/json/').then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (data) {
      var match = countries.find(function (item) { return item[0] === data.country_code; });
      if (match && !localStorage.getItem('fjx-country')) {
        country = match[0]; currency = match[2];
        applyPreferences();
      }
    }).catch(function () {});
  } else {
    applyPreferences();
  }

  if (!mount()) {
    var observer = new MutationObserver(function () { if (mount()) observer.disconnect(); });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    window.setTimeout(function () { observer.disconnect(); }, 10000);
  }
})();