(function () {
  'use strict';

  var CONSENT_KEY = 'fjx-cookie-consent';
  var CONSENT_COOKIE = 'fjx_cookie_consent';
  var VISITOR_KEY = 'fjx-consent-visitor-id';
  var POLICY_VERSION = '1.1';
  var CONSENT_MAX_AGE = 60 * 60 * 24 * 180;
  var SUPABASE_URL = 'https://olqkgonzcpcxfsbgciqb.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rRiz9nDBII1oxYOnbSairw_HcdHk4ed';
  var GTM_ID = 'GTM-PCWRXFMS';
  var TAWK_SRC = 'https://embed.tawk.to/6afdc8e5723f713cce6b7ad0/1k7nlhgh1';

  function readCookie(name) {
    var prefix = name + '=';
    var parts = document.cookie ? document.cookie.split(';') : [];
    for (var i = 0; i < parts.length; i += 1) {
      var part = parts[i].trim();
      if (part.indexOf(prefix) === 0) {
        try { return decodeURIComponent(part.slice(prefix.length)); } catch (_) { return null; }
      }
    }
    return null;
  }

  function normalizeConsent(value) {
    if (!value || value.policyVersion !== POLICY_VERSION ||
        typeof value.analytics !== 'boolean' || typeof value.marketing !== 'boolean' ||
        typeof value.updatedAt !== 'string') return null;
    var updatedAt = Date.parse(value.updatedAt);
    if (!Number.isFinite(updatedAt) || updatedAt > Date.now() + 300000 ||
        Date.now() - updatedAt > CONSENT_MAX_AGE * 1000) return null;
    return {
      necessary: true,
      analytics: value.analytics,
      marketing: value.marketing,
      policyVersion: POLICY_VERSION,
      updatedAt: value.updatedAt
    };
  }

  function readConsent() {
    try {
      var stored = normalizeConsent(JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null'));
      if (stored) return stored;
    } catch (_) {}
    try {
      return normalizeConsent(JSON.parse(readCookie(CONSENT_COOKIE) || 'null'));
    } catch (_) {
      return null;
    }
  }

  function persistConsent(consent) {
    var serialized = JSON.stringify(consent);
    try { localStorage.setItem(CONSENT_KEY, serialized); } catch (_) {}
    var cookie = CONSENT_COOKIE + '=' + encodeURIComponent(serialized) +
      '; Path=/; Max-Age=' + CONSENT_MAX_AGE + '; SameSite=Lax';
    if (window.location.protocol === 'https:') cookie += '; Secure';
    if (/(^|\.)fjxstudio\.com$/i.test(window.location.hostname)) cookie += '; Domain=.fjxstudio.com';
    document.cookie = cookie;
  }

  function getVisitorId() {
    try {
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
    } catch (_) {
      return 'visitor-' + Date.now().toString(36);
    }
  }

  function activateOptionalScripts(consent) {
    if (!consent) return;
    // The GTM container may contain both analytics and marketing tags, so require both choices.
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

  function logConsent(consent, action) {
    var consentStatus = action === 'accepted_all' ? 'accepted' :
      action === 'rejected_optional' ? 'rejected' : 'customized';
    var record = {
      visitor_id: getVisitorId(),
      consent_status: consentStatus,
      necessary_cookies: true,
      analytics_cookies: consent.analytics,
      marketing_cookies: consent.marketing,
      preferences: {
        action: action,
        page_path: window.location.pathname,
        policy_version: POLICY_VERSION
      },
      consent_version: POLICY_VERSION,
      source: 'website'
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
      '#fjx-cookie-panel{position:fixed;z-index:2147483001;left:50%;bottom:18px;transform:translateX(-50%);width:min(620px,calc(100vw - 32px));padding:16px 18px;background:#fff;border:1px solid #dfe6d9;border-radius:13px;box-shadow:0 8px 32px rgba(0,0,0,.18)}',
      '#fjx-cookie-panel h2{font-size:16px;line-height:1.3;margin:0 0 5px;font-weight:700;color:#20251f}',
      '#fjx-cookie-panel p{font-size:12px;line-height:1.5;margin:0 0 11px;color:#596258}',
      '#fjx-cookie-panel a{color:#416c25;text-decoration:underline;text-underline-offset:2px}',
      '#fjx-cookie-actions{display:flex;gap:8px;flex-wrap:wrap}',
      '#fjx-cookie-actions button{border:1px solid #d4ddce;border-radius:8px;padding:9px 13px;font-size:12px;font-weight:700;cursor:pointer}',
      '#fjx-cookie-accept{background:#9fe870;border-color:#9fe870;color:#1d2818}',
      '#fjx-cookie-reject,#fjx-cookie-customize{background:#fff;color:#293128}',
      '#fjx-cookie-options{display:none;margin:10px 0;padding:9px 0;border-top:1px solid #e6ebe2;border-bottom:1px solid #e6ebe2}',
      '#fjx-cookie-options label{display:flex;align-items:center;gap:8px;margin:7px 0;font-size:12px;color:#394238}',
      '#fjx-cookie-options input{width:15px;height:15px;accent-color:#6b9b36}',
      '#fjx-cookie-preferences-launcher{position:fixed;right:18px;bottom:18px;z-index:2147483000;min-height:44px;padding:0 14px;border:1px solid #d4ddce;border-radius:999px;background:#fff;color:#293128;font:700 12px Arial,Helvetica,sans-serif;box-shadow:0 5px 18px rgba(0,0,0,.16);cursor:pointer}',
      '#fjx-cookie-preferences-launcher:focus-visible,#fjx-cookie-actions button:focus-visible{outline:3px solid #416c25;outline-offset:3px}',
      '@media(max-width:520px){#fjx-cookie-panel{bottom:10px;width:calc(100vw - 20px);padding:14px}#fjx-cookie-actions button{flex:1 1 42%}#fjx-cookie-preferences-launcher{right:10px;bottom:10px;max-width:48vw;white-space:normal;line-height:1.2}}'
    ].join('');
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.id = 'fjx-cookie-consent-root';
    root.innerHTML =
      '<section id="fjx-cookie-panel" role="dialog" aria-label="Cookie consent preferences" aria-modal="false" hidden>' +
      '<h2>We value your privacy</h2>' +
      '<p>We use necessary cookies to run this website. With your permission, analytics and marketing cookies help us improve the site and provide relevant services. You can accept or reject optional cookies. Read our <a href="/privacy-policy/">Privacy Policy</a>.</p>' +
      '<div id="fjx-cookie-options">' +
      '<label><input type="checkbox" checked disabled> Necessary cookies (always active)</label>' +
      '<label><input id="fjx-cookie-analytics" type="checkbox"> Analytics cookies</label>' +
      '<label><input id="fjx-cookie-marketing" type="checkbox"> Marketing and live-chat cookies</label>' +
      '</div>' +
      '<div id="fjx-cookie-actions">' +
      '<button id="fjx-cookie-accept" type="button">Accept all</button>' +
      '<button id="fjx-cookie-reject" type="button">Reject optional</button>' +
      '<button id="fjx-cookie-customize" type="button">Customize</button>' +
      '<button id="fjx-cookie-save" type="button" hidden>Save choices</button>' +
      '</div></section>';
    document.body.appendChild(root);

    if (!document.getElementById('fjx-floating-book-now')) {
      var bookNow = document.createElement('a');
      bookNow.id = 'fjx-floating-book-now';
      bookNow.href = 'https://calendar.app.google/S23mhjJCcXo7M2HE7';
      bookNow.target = '_blank';
      bookNow.rel = 'noopener noreferrer';
      bookNow.textContent = 'Book Now';
      bookNow.setAttribute('aria-label', 'Book a consultation with FJX Studio');
      bookNow.style.cssText = 'position:fixed;left:22px;bottom:22px;z-index:2147483000;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:999px;background:#9fe870;color:#1d2818;font:700 14px Arial,Helvetica,sans-serif;text-decoration:none;box-shadow:0 5px 18px rgba(0,0,0,.22);transition:transform .18s ease,box-shadow .18s ease';
      bookNow.addEventListener('mouseenter', function () { bookNow.style.transform = 'translateY(-2px)'; bookNow.style.boxShadow = '0 8px 22px rgba(0,0,0,.25)'; });
      bookNow.addEventListener('mouseleave', function () { bookNow.style.transform = 'none'; bookNow.style.boxShadow = '0 5px 18px rgba(0,0,0,.22)'; });
      document.body.appendChild(bookNow);
    }

    var panel = document.getElementById('fjx-cookie-panel');
    var options = document.getElementById('fjx-cookie-options');
    var analytics = document.getElementById('fjx-cookie-analytics');
    var marketing = document.getElementById('fjx-cookie-marketing');
    var customize = document.getElementById('fjx-cookie-customize');
    var save = document.getElementById('fjx-cookie-save');
    var previousConsent = readConsent();

    function openPreferences() {
      var current = readConsent();
      analytics.checked = Boolean(current && current.analytics);
      marketing.checked = Boolean(current && current.marketing);
      options.style.display = 'block';
      customize.hidden = true;
      save.hidden = false;
      panel.hidden = false;
      save.focus();
    }

    function finish(analyticsChoice, marketingChoice, action) {
      var before = readConsent();
      var consent = {
        necessary: true,
        analytics: Boolean(analyticsChoice),
        marketing: Boolean(marketingChoice),
        policyVersion: POLICY_VERSION,
        updatedAt: new Date().toISOString()
      };
      persistConsent(consent);
      logConsent(consent, action);

      // Reload after a changed choice so previously loaded third-party code is not
      // left running in the current document. On reload, only permitted tags load.
      var changed = !before || before.analytics !== consent.analytics || before.marketing !== consent.marketing;
      if (changed && before) {
        window.location.reload();
        return;
      }

      window.dispatchEvent(new Event('fjx:consent-updated'));
      activateOptionalScripts(consent);
      panel.hidden = true;
    }

    document.getElementById('fjx-cookie-accept').addEventListener('click', function () {
      finish(true, true, 'accepted_all');
    });
    document.getElementById('fjx-cookie-reject').addEventListener('click', function () {
      finish(false, false, 'rejected_optional');
    });
    customize.addEventListener('click', function () {
      openPreferences();
    });
    save.addEventListener('click', function () {
      finish(analytics.checked, marketing.checked, 'customized');
    });

    var launcher = document.createElement('button');
    launcher.id = 'fjx-cookie-preferences-launcher';
    launcher.type = 'button';
    launcher.textContent = 'Privacy & Cookie Preferences';
    launcher.setAttribute('aria-label', 'Reopen privacy and cookie preferences');
    launcher.setAttribute('aria-controls', 'fjx-cookie-panel');
    launcher.addEventListener('click', openPreferences);
    document.body.appendChild(launcher);

    if (!previousConsent) {
      panel.hidden = false;
      options.style.display = 'none';
      customize.hidden = false;
      save.hidden = true;
    } else {
      panel.hidden = true;
      activateOptionalScripts(previousConsent);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
