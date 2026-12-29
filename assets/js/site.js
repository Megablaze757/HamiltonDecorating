/* Hamilton Decorating: quote form, conversion tracking and cookie consent.
 *
 * SETTINGS TO FILL IN
 * GA4_ID        Google Analytics > Admin > Data streams > Measurement ID, looks like G-XXXXXXXXXX.
 *               With this and ADS.id both empty, no Google
 *               tags load and no cookie banner is shown.
 * ADS           Google Ads, only once you run ads. id looks like AW-123456789. The other three are the
 *               conversion labels Google Ads gives you for each action (the part after the slash).
 * WEB3FORMS_KEY Free key from https://web3forms.com, sent to the address that should receive enquiries.
 *               It is designed to be public. While empty, "Send by email" opens the visitor's own
 *               email app with the message filled in.
 */
(function () {
  'use strict';

  var GA4_ID = 'G-28S27ZNDCE';
  var ADS = { id: '', call: '', whatsapp: '', quote: '' };
  var WEB3FORMS_KEY = '76a4dc3a-04f2-4584-8690-24a096b38c08';

  var EMAIL = 'hamiltondecorating@hotmail.com';
  var WHATSAPP = '447577482723';
  var CONSENT_KEY = 'hd-analytics-consent';
  var TAG_ID = GA4_ID || ADS.id;

  /* ---------- Analytics, only after the visitor agrees ---------- */
  var gaLoaded = false;

  function getConsent() {
    try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
  }
  function setConsent(value) {
    try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* private browsing */ }
  }

  function loadAnalytics() {
    if (gaLoaded || !TAG_ID) return;
    gaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (GA4_ID) window.gtag('config', GA4_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    if (ADS.id) window.gtag('config', ADS.id, { allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(TAG_ID);
    document.head.appendChild(s);
  }

  // Sends a GA4 event and, when Google Ads is set up, the matching ad conversion.
  function track(name, params, adsLabel) {
    if (!gaLoaded) return;
    window.gtag('event', name, params || {});
    if (ADS.id && adsLabel) window.gtag('event', 'conversion', { send_to: ADS.id + '/' + adsLabel });
  }

  function clearAnalyticsCookies() {
    var parts = location.hostname.split('.');
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_(ga|gcl)/.test(name)) return;
      var expired = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
      document.cookie = expired;
      for (var i = 0; i < parts.length - 1; i++) {
        document.cookie = expired + '; domain=.' + parts.slice(i).join('.');
      }
    });
  }

  function showBanner() {
    if (document.getElementById('cookie-banner')) return;
    var css = document.createElement('style');
    css.textContent =
      '#cookie-banner{position:fixed;left:16px;bottom:16px;z-index:150;max-width:400px;background:#353535;color:#E8D5BE;' +
      'border:1px solid rgba(138,153,96,.5);padding:20px;font:300 14px/1.6 Inter,sans-serif}' +
      '#cookie-banner a{color:inherit}' +
      '#cookie-banner div{display:flex;gap:10px;margin-top:14px}' +
      '#cookie-banner button{flex:1;min-height:44px;font:500 14px Inter,sans-serif;cursor:pointer;background:#4d5834;color:#F5EEE3;border:1px solid #8a9960}' +
      '@media(max-width:768px){#cookie-banner{right:16px;max-width:none;bottom:calc(92px + env(safe-area-inset-bottom,0px))}}';
    document.head.appendChild(css);
    var b = document.createElement('section');
    b.id = 'cookie-banner';
    b.setAttribute('aria-label', 'Cookie choice');
    b.innerHTML = 'Can we use Google ' + [GA4_ID && 'Analytics', ADS.id && 'Ads'].filter(Boolean).join(' and ') + ' cookies to see which pages and adverts lead to enquiries? ' +
      '<a href="/privacy-policy/">Privacy notice</a>' +
      '<div><button type="button" data-choice="no">No thanks</button><button type="button" data-choice="yes">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var choice = e.target.getAttribute('data-choice');
      if (!choice) return;
      var wasLoaded = gaLoaded;
      setConsent(choice);
      b.remove();
      if (choice === 'yes') loadAnalytics();
      else {
        clearAnalyticsCookies();
        if (wasLoaded) location.reload();
      }
    });
    document.body.appendChild(b);
  }

  if (TAG_ID) {
    if (getConsent() === 'yes') loadAnalytics();
    else if (getConsent() !== 'no') showBanner();
  }
  document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
    if (!TAG_ID) return;
    btn.hidden = false;
    btn.addEventListener('click', showBanner);
  });

  /* ---------- Call, WhatsApp and email clicks ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (/^tel:/.test(href)) track('click_call', { phone_number: href.slice(4) }, ADS.call);
    else if (/^https:\/\/wa\.me\//.test(href)) track('click_whatsapp', {}, ADS.whatsapp);
    else if (/^mailto:/.test(href)) track('click_email');
  });

  /* ---------- Quote form (home page) ---------- */
  var emailBtn = document.getElementById('send-email');
  var waBtn = document.getElementById('send-whatsapp');
  if (!emailBtn || !waBtn) return;

  var status = document.getElementById('form-status');
  var FIELDS = ['name', 'phone', 'email', 'service', 'message'];
  function el(id) { return document.getElementById(id); }

  function say(text, isError) {
    status.textContent = text;
    status.classList.toggle('error', !!isError);
  }

  function fail(id, text) {
    say(text, true);
    el(id).focus();
    return null;
  }

  function readForm() {
    var d = {};
    FIELDS.forEach(function (id) { d[id] = el(id).value.trim(); });
    if (!d.name) return fail('name', 'Please enter your name.');
    if (!d.phone && !d.email) return fail('phone', 'Please enter a phone number or email so we can get back to you.');
    if (d.email && !el('email').checkValidity()) return fail('email', 'Please check your email address.');
    say('');
    return d;
  }

  function asText(d) {
    return [
      "Hi Hamilton Decorating, I'd like a free quote.", '',
      'Name: ' + d.name,
      d.phone && 'Phone: ' + d.phone,
      d.email && 'Email: ' + d.email,
      d.service && 'Service: ' + d.service,
      d.message && 'Details: ' + d.message
    ].filter(function (line) { return line || line === ''; }).join('\n');
  }

  function lead(method, d) {
    track('generate_lead', { method: method, service: d.service || 'Not selected' }, ADS.quote);
  }

  waBtn.addEventListener('click', function () {
    var d = readForm();
    if (!d) return;
    lead('whatsapp', d);
    window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(asText(d)), '_blank', 'noopener');
  });

  emailBtn.addEventListener('click', function () {
    var d = readForm();
    if (!d) return;
    if (el('website').value) { say('Thanks, your enquiry has been sent.'); return; } // spam bot

    if (!WEB3FORMS_KEY) {
      lead('email', d);
      location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Quote request from ' + d.name) +
        '&body=' + encodeURIComponent(asText(d));
      say('Your email app should open with your message ready to send. If it does not, call 07577 482723 or email ' + EMAIL + '.');
      return;
    }

    var payload = {
      access_key: WEB3FORMS_KEY,
      subject: 'Website quote request from ' + d.name,
      from_name: 'Hamilton Decorating website',
      name: d.name,
      phone: d.phone || 'Not given',
      service: d.service || 'Not selected',
      message: d.message || 'No details given'
    };
    if (d.email) { payload.email = d.email; payload.replyto = d.email; }

    emailBtn.disabled = true;
    say('Sending...');
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().then(function (j) { if (!r.ok || !j.success) throw new Error(j.message); });
    }).then(function () {
      lead('email', d);
      FIELDS.forEach(function (id) { el(id).value = ''; });
      say('Thanks ' + d.name + ', your enquiry has been sent. We aim to respond within 24 hours.');
    }).catch(function () {
      say('Sorry, that did not send. Please try WhatsApp, or call 07577 482723.', true);
    }).then(function () { emailBtn.disabled = false; });
  });
})();
