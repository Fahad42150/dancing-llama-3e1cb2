(function () {
  'use strict';

  var CONSENT_KEY = 'fjx-cookie-consent';
  var VISITOR_KEY = 'fjx-consent-visitor-id';
  var POLICY_VERSION = '1.0';
  var SUPABASE_URL = 'https://olqkgonzcpcxfsbgciqb.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rRiz9nDBII1oxYOnbSairw_HcdHk4ed';
  var GTM_ID = 'GTM-PCWRXFMS';
  var TAWK_SRC = 'https://embed.tawk.to/6afdc8e5723f713cce6b7ad0/1k7nlhgh1';

  function readConsent() {
    try {
      var value = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (!value || typeof value.analytics !== 'boolean' || typeof value.marketing !== 'boolean') return null;
      return { necessary: true, analytics: value.analytics, marketing: value.marketing };
    } catch (_) {
      return null;
    }
  }

  function getVisitorId() {
    var id = localStorage.getItem(VISITOR_KEY);
    if (id) return id;
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      id = window.crypto.randomUUID();
    } else {
      id = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        var r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 3 | 8)).toString(16);
      });
    }
    localStorage.setItem(VISITOR_KEY, id);
    return id;
  }

  function activateOptionalScripts(consent) {
    if (!consent) return;
    if (consent.analytics && consent.marketing && !document.querySelector('[data-fjx-gtm]')) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      var gtm = document.createElement('script');
      gtm.async = true;
      gtm.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
      gtm.setAttribute('data-fjx-gtm', 'true');
      document.head.appendChild(gtm);
    }
    if (consent.marketing && !document.querySelector('[data-fjx-tawk]')) {
      window.Tawk_API = window.Tawk_API || {};
      window.Tawk_LoadStart = new Date();
      var tawk = document.createElement('script');
      tawk.async = true;
      tawk.src = TAWK_SRC;
      tawk.charset = 'UTF-8';
      tawk.setAttribute('crossorigin', '*');
      tawk.setAttribute('data-fjx-tawk', 'true');
      document.head.appendChild(tawk);
    }
  }

  function saveConsent(analytics, marketing, action) {
    var consent = {
      necessary: true,
      analytics: Boolean(analytics),
      marketing: Boolean(marketing),
      updatedAt: new Date().toISOString()
    };
    localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    window.dispatchEvent(new Event('fjx:consent-updated'));
    activateOptionalScripts(consent);

    var record = {
      visitor_id: getVisitorId(),
      consent_action: action,
      necessary_cookies: true,
      analytics_cookies: consent.analytics,
      marketing_cookies: consent.marketing,
      policy_version: POLICY_VERSION,
      page_path: window.location.pathname
    };

    fetch(SUPABASE_URL + '/rest/v1/cookie_consent_logs', {
      method: 'POST',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(record),
      keepalive: true
    }).then(function (response) {
      if (!response.ok) throw new Error('Consent log returned HTTP ' + response.status);
    }).catch(function (error) {
      console.error('[FJX cookie consent] Could not save consent record:', error);
    });
  }

  function mount() {
    if (document.getElementById('fjx-cookie-consent-root')) return;

    var style = document.createElement('style');
    style.textContent = [
      '#fjx-cookie-consent-root{font-family:Arial,Helvetica,sans-serif;color:#20251f}',
      '#fjx-cookie-consent-root *{box-sizing:border-box}',
      '#fjx-cookie-panel{position:fixed;z-index:2147483001;left:20px;right:20px;bottom:20px;max-width:720px;margin:0 auto;padding:22px;background:#fff;border:1px solid #dfe6d9;border-radius:16px;box-shadow:0 12px 44px rgba(0,0,0,.2)}',
      '#fjx-cookie-panel h2{font-size:18px;line-height:1.3;margin:0 0 8px;font-weight:700;color:#20251f}',
      '#fjx-cookie-panel p{font-size:14px;line-height:1.55;margin:0 0 14px;color:#596258}',
      '#fjx-cookie-panel a{color:#416c25;text-decoration:underline;text-underline-offset:3px}',
      '#fjx-cookie-actions{display:flex;gap:9px;flex-wrap:wrap}',
      '#fjx-cookie-actions button,#fjx-cookie-settings{border:1px solid #d4ddce;border-radius:9px;padding:10px 14px;font-size:13px;font-weight:700;cursor:pointer}',
      '#fjx-cookie-accept{background:#9fe870;border-color:#9fe870;color:#1d2818}',
      '#fjx-cookie-reject,#fjx-cookie-customize{background:#fff;color:#293128}',
      '#fjx-cookie-options{display:none;margin:14px 0;padding:12px 0;border-top:1px solid #e6ebe2;border-bottom:1px solid #e6ebe2}',
      '#fjx-cookie-options label{display:flex;align-items:center;gap:9px;margin:9px 0;font-size:14px;color:#394238}',
      '#fjx-cookie-options input{width:16px;height:16px;accent-color:#6b9b36}',
      '#fjx-cookie-settings{position:fixed;z-index:2147483000;left:20px;bottom:82px;background:#fff;color:#293128;box-shadow:0 3px 12px rgba(0,0,0,.14)}',
      '@media(max-width:520px){#fjx-cookie-panel{left:10px;right:10px;bottom:10px;padding:17px}#fjx-cookie-actions button{flex:1 1 42%}#fjx-cookie-settings{left:12px;bottom:78px}}'
    ].join('');
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.id = 'fjx-cookie-consent-root';
    root.innerHTML = '<button id="fjx-cookie-settings" type="button" aria-label="Open cookie preferences">Cookie preferences</button>' +
      '<section id="fjx-cookie-panel" role="region" aria-label="Cookie preferences" hidden>' +
      '<h2>We value your privacy</h2>' +
      '<p>We use necessary cookies to operate this website. With your permission, analytics cookies help us understand site usage and marketing cookies enable services such as live chat and advertising tags. You can accept all, reject optional cookies, or customize your choices. Read our <a href="/privacy-policy/">Privacy Policy</a>.</p>' +
      '<div id="fjx-cookie-options">' +
      '<label><input type="checkbox" checked disabled> Necessary cookies (always active)</label>' +
      '<label><input id="fjx-cookie-analytics" type="checkbox"> Analytics cookies</label>' +
      '<label><input id="fjx-cookie-marketing" type="checkbox"> Marketing and live-chat cookies</label>' +
      '</div>' +
      '<div id="fjx-cookie-actions">' +
      '<button id="fjx-cookie-accept" type="button">Accept all</button>' +
      '<button id="fjx-cookie-reject" type="button">Reject optional</button>' +
      '<button id="fjx-cookie-customize" type="button">Customize</button>' +
      '<button id="fjx-cookie-save" type="button" hidden>Save preferences</button>' +
      '</div></section>';
    document.body.appendChild(root);

    var panel = document.getElementById('fjx-cookie-panel');
    var settings = document.getElementById('fjx-cookie-settings');
    var options = document.getElementById('fjx-cookie-options');
    var analytics = document.getElementById('fjx-cookie-analytics');
    var marketing = document.getElementById('fjx-cookie-marketing');
    var customize = document.getElementById('fjx-cookie-customize');
    var save = document.getElementById('fjx-cookie-save');

    function openPanel() {
      var current = readConsent();
      analytics.checked = current ? current.analytics : false;
      marketing.checked = current ? current.marketing : false;
      options.style.display = 'none';
      customize.hidden = false;
      save.hidden = true;
      panel.hidden = false;
      settings.hidden = true;
    }

    function closePanel() {
      panel.hidden = true;
      settings.hidden = false;
    }

    function finish(analyticsChoice, marketingChoice, action) {
      saveConsent(analyticsChoice, marketingChoice, action);
      closePanel();
      window.setTimeout(function () { window.location.reload(); }, 350);
    }

    settings.addEventListener('click', openPanel);
    document.getElementById('fjx-cookie-accept').addEventListener('click', function () {
      finish(true, true, 'accepted_all');
    });
    document.getElementById('fjx-cookie-reject').addEventListener('click', function () {
      finish(false, false, 'rejected_optional');
    });
    customize.addEventListener('click', function () {
      options.style.display = 'block';
      customize.hidden = true;
      save.hidden = false;
    });
    save.addEventListener('click', function () {
      finish(analytics.checked, marketing.checked, 'customized');
    });

    if (!readConsent()) openPanel();
    else {
      settings.hidden = false;
      activateOptionalScripts(readConsent());
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();