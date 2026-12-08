(function () {
  'use strict';
  if (window.__fjxInternationalExperienceMounted) return;
  function mount() {
    if (window.__fjxInternationalExperienceMounted) return;
    if (document.querySelector('#international-inquiry, [aria-label="International settings and tools"]')) return;
    window.__fjxInternationalExperienceMounted = true;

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
      ['en-US','English (US)'],['fr','French'],['de','German'],['es','Spanish'],['ar','Arabic'],['ur','Urdu'],
      ['bg','Bulgarian'],['hr','Croatian'],['cs','Czech'],['da','Danish'],['nl','Dutch'],['et','Estonian'],
      ['fi','Finnish'],['el','Greek'],['hu','Hungarian'],['ga','Irish'],['it','Italian'],['lv','Latvian'],
      ['lt','Lithuanian'],['mt','Maltese'],['pl','Polish'],['pt','Portuguese'],['ro','Romanian'],
      ['sk','Slovak'],['sl','Slovenian'],['sv','Swedish']
    ];
    var currencies = ['USD','CAD','PKR','GBP','EUR','AUD','NZD','CZK','DKK','HUF','PLN','RON','SEK'];
    var rates = { USD: 1 };
    var rateDate = '';
    var country = localStorage.getItem('fjx-country') || 'US';
    var language = localStorage.getItem('fjx-language') || 'en-US';
    var currency = localStorage.getItem('fjxstudio-display-currency') || 'USD';
    var root = document.createElement('div');
    root.id = 'fjx-global-international-experience';
    root.innerHTML =
      '<section aria-label="International settings and tools" class="border-y border-charcoal-100 bg-white px-6 py-8">' +
        '<div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">' +
          '<div><h2 class="font-display text-lg font-bold text-charcoal-900">International preferences</h2>' +
          '<p class="mt-1 text-sm text-charcoal-500">Choose your location, display currency and language.</p>' +
          '<div class="mt-4 grid gap-3 sm:grid-cols-3">' +
            '<label class="text-xs font-semibold text-charcoal-600">Country or region<select id="fjx-form-country" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm"></select></label>' +
            '<label class="text-xs font-semibold text-charcoal-600">Display currency<select id="fjx-form-currency" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm"></select></label>' +
            '<label class="text-xs font-semibold text-charcoal-600">Language<select id="fjx-form-language" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm"></select></label>' +
          '</div><p class="mt-2 text-xs text-charcoal-400">Your preferences are saved on this device. Page text is currently provided in English; translated page content must be reviewed and published separately.</p>' +
          '</div>' +
          '<div><h2 class="font-display text-lg font-bold text-charcoal-900">Currency converter</h2><p class="mt-1 text-sm text-charcoal-500">Indicative conversion using the latest available reference rates.</p>' +
          '<div class="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-end">' +
            '<label class="text-xs font-semibold text-charcoal-600">Amount<input id="fjx-form-amount" type="number" min="0" step="any" value="100" class="mt-1 w-full rounded-lg border border-charcoal-200 px-3 py-2.5 text-sm"></label>' +
            '<label class="text-xs font-semibold text-charcoal-600">From<select id="fjx-form-from" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm"></select></label>' +
            '<label class="text-xs font-semibold text-charcoal-600">To<select id="fjx-form-to" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5 text-sm"></select></label>' +
            '<div id="fjx-form-result" class="rounded-lg bg-parrot-50 px-4 py-2.5 text-sm font-bold text-charcoal-900" aria-live="polite">Loading rate…</div>' +
          '</div><p id="fjx-form-rate-date" class="mt-2 text-xs text-charcoal-400">For reference only; proposals and invoices remain in USD.</p></div>' +
        '</div></section>' +
      '<section id="international-inquiry" class="bg-parrot-50 px-6 py-14"><div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.8fr_1.2fr]">' +
        '<div><h2 class="font-display text-2xl font-extrabold text-charcoal-900">International project inquiry</h2>' +
        '<p class="mt-3 text-sm leading-6 text-charcoal-600">Tell us what you need and include your country and preferred contact details. Your email application will open with the inquiry prepared for sales@fjxstudio.com.</p>' +
        '<p class="mt-4 text-sm text-charcoal-600">Your local timezone: <strong id="fjx-form-timezone"></strong></p><p class="mt-1 text-xs text-charcoal-500">Displayed using your browser timezone setting.</p></div>' +
        '<form id="fjx-form-inquiry" class="grid gap-3 sm:grid-cols-2">' +
          '<label class="text-sm font-medium text-charcoal-700">Name<input required name="name" maxlength="100" autocomplete="name" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5"></label>' +
          '<label class="text-sm font-medium text-charcoal-700">Email<input required type="email" name="email" maxlength="254" autocomplete="email" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5"></label>' +
          '<label class="text-sm font-medium text-charcoal-700 sm:col-span-2">Subject<input name="subject" maxlength="140" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5"></label>' +
          '<label class="text-sm font-medium text-charcoal-700 sm:col-span-2">How can we help?<textarea required name="message" minlength="10" maxlength="4000" rows="4" class="mt-1 w-full rounded-lg border border-charcoal-200 bg-white px-3 py-2.5"></textarea></label>' +
          '<div class="sm:col-span-2 flex flex-wrap items-center gap-3"><button type="submit" class="rounded-xl bg-charcoal-900 px-6 py-3 text-sm font-semibold text-white hover:bg-charcoal-700">Prepare inquiry email</button><span id="fjx-form-status" role="status" class="text-xs text-charcoal-600"></span></div>' +
        '</form></div></section>' +
      '<section id="privacy-controls" class="mx-auto max-w-7xl px-6 py-8"><div class="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-charcoal-100 p-5">' +
        '<div><h2 class="font-semibold text-charcoal-900">Privacy and cookie preferences</h2><p class="mt-1 text-sm text-charcoal-500">Review or change your optional cookie choices at any time.</p></div>' +
        '<button id="fjx-form-manage-cookies" type="button" class="rounded-lg border border-charcoal-300 px-4 py-2 text-sm font-semibold">Manage preferences</button></div></section>' +
      '<div id="fjx-form-cookie-banner" role="dialog" aria-label="Cookie consent" aria-modal="false" class="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-2xl border border-charcoal-200 bg-white p-5 shadow-2xl" hidden>' +
        '<h2 class="font-display text-lg font-bold text-charcoal-900">Your privacy choices</h2><p class="mt-2 text-sm leading-6 text-charcoal-600">We use necessary storage for site functionality. With your permission, analytics and marketing technologies may help us understand visits and support the website. You can accept, reject optional cookies, or customize your choices.</p>' +
        '<div class="mt-4 flex flex-wrap gap-2"><button id="fjx-form-accept" class="rounded-lg bg-charcoal-900 px-4 py-2.5 text-sm font-semibold text-white">Accept all</button><button id="fjx-form-reject" class="rounded-lg border border-charcoal-300 px-4 py-2.5 text-sm font-semibold">Reject optional</button><button id="fjx-form-customize" class="rounded-lg border border-charcoal-300 px-4 py-2.5 text-sm font-semibold">Customize</button></div></div>' +
      '<div id="fjx-form-cookie-modal" role="dialog" aria-label="Cookie preference settings" aria-modal="true" class="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4" hidden><div class="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">' +
        '<h2 class="font-display text-xl font-bold text-charcoal-900">Cookie preferences</h2><p class="mt-2 text-sm text-charcoal-600">Necessary storage is always enabled. Choose whether to allow optional categories.</p>' +
        '<div class="mt-5 space-y-4"><div class="flex items-center justify-between"><div><p class="font-semibold text-charcoal-800">Necessary</p><p class="text-xs text-charcoal-500">Required for core site functions.</p></div><span class="text-sm font-semibold">Always on</span></div>' +
        '<label class="flex items-center justify-between gap-4"><span><span class="block font-semibold text-charcoal-800">Analytics</span><span class="text-xs text-charcoal-500">Helps us understand site usage.</span></span><input id="fjx-form-analytics" type="checkbox"></label>' +
        '<label class="flex items-center justify-between gap-4"><span><span class="block font-semibold text-charcoal-800">Marketing and chat</span><span class="text-xs text-charcoal-500">Enables optional marketing and chat services.</span></span><input id="fjx-form-marketing" type="checkbox"></label></div>' +
        '<div class="mt-6 flex flex-wrap justify-end gap-2"><button id="fjx-form-cancel" class="rounded-lg border border-charcoal-300 px-4 py-2 text-sm">Cancel</button><button id="fjx-form-save" class="rounded-lg bg-charcoal-900 px-4 py-2 text-sm font-semibold text-white">Save preferences</button></div></div></div>';

    var pricing = document.querySelector('#pricing');
    var footer = document.querySelector('footer');
    if (pricing && pricing.parentNode) pricing.parentNode.insertBefore(root, pricing.nextSibling);
    else if (footer && footer.parentNode) footer.parentNode.insertBefore(root, footer);
    else document.body.appendChild(root);

    function option(select, value, label) {
      var el = document.createElement('option'); el.value = value; el.textContent = label; select.appendChild(el);
    }
    var countrySelect = root.querySelector('#fjx-form-country');
    var currencySelect = root.querySelector('#fjx-form-currency');
    var languageSelect = root.querySelector('#fjx-form-language');
    var fromSelect = root.querySelector('#fjx-form-from');
    var toSelect = root.querySelector('#fjx-form-to');
    countries.forEach(function (c) { option(countrySelect,c[0],c[1]); });
    currencies.forEach(function (c) { option(currencySelect,c,c); option(fromSelect,c,c); option(toSelect,c,c); });
    languages.forEach(function (l) { option(languageSelect,l[0],l[1]); });
    countrySelect.value = countries.some(function(c){return c[0]===country;}) ? country : 'US';
    currencySelect.value = currencies.indexOf(currency)>=0 ? currency : 'USD';
    languageSelect.value = languages.some(function(l){return l[0]===language;}) ? language : (language.indexOf('en') === 0 ? 'en-US' : 'en-US');
    fromSelect.value = 'USD'; toSelect.value = currencySelect.value;
    root.querySelector('#fjx-form-timezone').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Not available';

    function apply() {
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' || language === 'ur' || language.indexOf('ar-') === 0 || language.indexOf('ur-') === 0 ? 'rtl' : 'ltr';
      localStorage.setItem('fjx-country',country);
      localStorage.setItem('fjx-language',language);
      localStorage.setItem('fjxstudio-display-currency',currency);
      localStorage.setItem('fjx-language-locale',language);
      window.dispatchEvent(new CustomEvent('fjx:international-preferences-changed',{detail:{country:country,language:language,currency:currency}}));
    }
    countrySelect.addEventListener('change',function(){
      country=countrySelect.value;
      var match=countries.find(function(c){return c[0]===country;});
      if(match){currency=match[2];language=match[0] === 'US' ? 'en-US' : match[3].split('-')[0];currencySelect.value=currency;languageSelect.value=language;toSelect.value=currency;}
      apply(); calculate();
    });
    currencySelect.addEventListener('change',function(){currency=currencySelect.value;toSelect.value=currency;apply();calculate();});
    languageSelect.addEventListener('change',function(){language=languageSelect.value;apply();calculate();});
    [root.querySelector('#fjx-form-amount'),fromSelect,toSelect].forEach(function(el){el.addEventListener('input',calculate);el.addEventListener('change',calculate);});
    function calculate() {
      var amount=Number(root.querySelector('#fjx-form-amount').value);
      var from=fromSelect.value,to=toSelect.value;
      if(!Number.isFinite(amount)||!rates[from]||!rates[to]){root.querySelector('#fjx-form-result').textContent='Rate unavailable';return;}
      try { root.querySelector('#fjx-form-result').textContent=new Intl.NumberFormat(language,{style:'currency',currency:to}).format(amount/rates[from]*rates[to]); }
      catch(_){root.querySelector('#fjx-form-result').textContent=(amount/rates[from]*rates[to]).toFixed(2)+' '+to;}
    }
    fetch('https://open.er-api.com/v6/latest/USD').then(function(r){return r.ok?r.json():Promise.reject();}).then(function(data){
      if(data.result!=='success'||!data.rates)return; rates=data.rates; rateDate=data.time_last_update_utc||'';
      root.querySelector('#fjx-form-rate-date').textContent=(rateDate?'Rate reference: '+rateDate+'. ':'')+'For reference only; proposals and invoices remain in USD.';
      calculate();
    }).catch(function(){root.querySelector('#fjx-form-result').textContent='Rate unavailable';});

    root.querySelector('#fjx-form-inquiry').addEventListener('submit',function(event){
      event.preventDefault(); var form=new FormData(event.currentTarget);
      var name=String(form.get('name')||'').trim(),email=String(form.get('email')||'').trim();
      var subject=String(form.get('subject')||'').trim(),message=String(form.get('message')||'').trim();
      var body=encodeURIComponent('Name: '+name+'\nEmail: '+email+'\nCountry: '+country+'\nPreferred currency: '+currency+'\n\n'+message);
      root.querySelector('#fjx-form-status').textContent='Your email app should open with your inquiry ready to send.';
      window.location.href='mailto:sales@fjxstudio.com?subject='+encodeURIComponent(subject||'Website project inquiry')+'&body='+body;
    });

    function readConsent(){try{return JSON.parse(localStorage.getItem('fjx-cookie-consent')||'null');}catch(_){return null;}}
    var banner=root.querySelector('#fjx-form-cookie-banner'),modal=root.querySelector('#fjx-form-cookie-modal');
    var analytics=root.querySelector('#fjx-form-analytics'),marketing=root.querySelector('#fjx-form-marketing');
    function saveConsent(value){localStorage.setItem('fjx-cookie-consent',JSON.stringify(value));banner.hidden=true;modal.hidden=true;window.dispatchEvent(new CustomEvent('fjx:consent-updated',{detail:value}));}
    function openModal(){var saved=readConsent()||{analytics:false,marketing:false};analytics.checked=saved.analytics===true;marketing.checked=saved.marketing===true;modal.hidden=false;}
    root.querySelector('#fjx-form-manage-cookies').addEventListener('click',openModal);
    root.querySelector('#fjx-form-accept').addEventListener('click',function(){saveConsent({necessary:true,analytics:true,marketing:true});});
    root.querySelector('#fjx-form-reject').addEventListener('click',function(){saveConsent({necessary:true,analytics:false,marketing:false});});
    root.querySelector('#fjx-form-customize').addEventListener('click',function(){banner.hidden=true;openModal();});
    root.querySelector('#fjx-form-cancel').addEventListener('click',function(){modal.hidden=true;});
    root.querySelector('#fjx-form-save').addEventListener('click',function(){saveConsent({necessary:true,analytics:analytics.checked,marketing:marketing.checked});});
    banner.hidden=!!readConsent();
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
  var observer=new MutationObserver(function(){if(!window.__fjxInternationalExperienceMounted)mount();});
  observer.observe(document.documentElement,{childList:true,subtree:true});
  window.setTimeout(function(){observer.disconnect();},10000);
})();