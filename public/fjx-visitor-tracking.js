/* Consent-aware first-party visitor analytics for FJX Studio. */
(function () {
  'use strict';
  var CONSENT_KEY = 'fjx-cookie-consent';
  var VISITOR_KEY = 'fjx-consent-visitor-id';
  var SUPABASE_URL = 'https://olqkgonzcpcxfsbgciqb.supabase.co';
  var SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rRiz9nDBII1oxYOnbSairw_HcdHk4ed';
  var started = false;

  function getConsent() {
    try {
      var value = JSON.parse(localStorage.getItem(CONSENT_KEY) || 'null');
      if (!value || value.policyVersion !== '1.1' || value.analytics !== true) return null;
      if (!value.updatedAt || Date.now() - Date.parse(value.updatedAt) > 180 * 86400000) return null;
      return value;
    } catch (_) { return null; }
  }

  function getVisitorId() {
    try {
      var id = localStorage.getItem(VISITOR_KEY);
      if (id && /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return id;
      id = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() :
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
          var r = Math.random() * 16 | 0;
          return (c === 'x' ? r : (r & 3 | 8)).toString(16);
        });
      localStorage.setItem(VISITOR_KEY, id);
      return id;
    } catch (_) { return null; }
  }

  function safeText(value, max) {
    return String(value || '').replace(/\s+/g, ' ').trim().slice(0, max);
  }

  function record(type, data) {
    if (!getConsent()) return Promise.resolve(false);
    var visitorId = getVisitorId();
    if (!visitorId) return Promise.resolve(false);
    var params = new URLSearchParams(window.location.search);
    var referrerHost = '';
    try { referrerHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch (_) {}
    var payload = {
      visitor_id: visitorId,
      event_type: type,
      page_path: window.location.pathname.slice(0, 500),
      referrer_host: referrerHost.slice(0, 255) || null,
      utm_source: safeText(params.get('utm_source'), 200) || null,
      utm_medium: safeText(params.get('utm_medium'), 200) || null,
      utm_campaign: safeText(params.get('utm_campaign'), 200) || null,
      event_data: data && typeof data === 'object' ? data : {}
    };
    return fetch(SUPABASE_URL + '/rest/v1/visitor_events', {
      method: 'POST',
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal'
      },
      body: JSON.stringify(payload),
      keepalive: true
    }).then(function (response) {
      if (!response.ok) throw new Error('Visitor event rejected: HTTP ' + response.status);
      return true;
    }).catch(function (error) {
      console.warn('[FJX visitor analytics]', error.message);
      return false;
    });
  }

  function start() {
    if (started || !getConsent()) return;
    started = true;
    record('page_view', { title: safeText(document.title, 200) });
  }

  document.addEventListener('click', function (event) {
    if (!getConsent()) return;
    var target = event.target && event.target.closest ? event.target.closest('a,button,[role="button"]') : null;
    if (!target) return;
    var label = safeText(target.getAttribute('aria-label') || target.innerText || target.textContent, 120);
    var href = target.tagName === 'A' ? target.getAttribute('href') : '';
    var eventData = { element: target.tagName.toLowerCase(), label: label };
    if (href && href.charAt(0) === '/' && href.indexOf('//') !== 0) eventData.destination_path = href.split('?')[0].slice(0, 300);
    record('click', eventData);

    // Count high-intent booking-link clicks as marketing conversions only when
    // the visitor has separately opted into marketing cookies. This is a click,
    // not a claim that an appointment was successfully booked.
    var consent = getConsent();
    if (consent && consent.marketing === true && href && /calendar\\.app\\.google/i.test(href)) {
      record('marketing_conversion', { conversion: 'booking_link_click', label: label });
    }
  }, true);

  document.addEventListener('submit', function (event) {
    if (!getConsent()) return;
    var form = event.target;
    if (!form || form.tagName !== 'FORM') return;
    record('form_submit', {
      form_id: safeText(form.id, 100),
      form_name: safeText(form.getAttribute('name') || form.getAttribute('aria-label'), 100)
    });
  }, true);

  window.addEventListener('fjx:consent-updated', function () {
    started = false;
    // Consent is logged by the consent manager before this event is dispatched.
    start();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
})();