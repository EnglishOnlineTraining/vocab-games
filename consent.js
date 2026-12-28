/*
 * consent.js — Google Tag Manager and Microsoft Clarity only after the visitor says yes.
 *
 * GTM (and the Google Analytics it loads) sets cookies and sends data to
 * Google, which German law (TTDSG §25, DSGVO) allows only after opt-in. Until
 * 2026-10-04 every page loaded GTM straight away. build-head.js now puts this
 * file in every page's <head> instead of the GTM snippet.
 *
 *   - No choice yet: a small banner, "Ablehnen" and "Akzeptieren" equally
 *     prominent. Nothing from Google loads.
 *   - Accepted: GTM loads, now and on later visits.
 *   - Declined: nothing loads and the banner stays away.
 *   - "Cookie-Einstellungen" (added to the page footer) clears the choice and
 *     shows the banner again, so consent can be withdrawn as easily as given.
 *
 * Inside an iframe (klasse7-mini is embedded on WordPress) there is no banner
 * and no GTM: the host page is responsible for its own consent.
 * The choice is kept in localStorage under "eol_consent". If storage is blocked,
 * the banner simply appears again on the next page.
 *
 * Microsoft Clarity (heatmaps and session recordings, added 2026-11-02) loads
 * with GTM. A yes stored as "granted" was given before Clarity was named in
 * the banner, so it no longer counts: those visitors see the banner again.
 * Declining through "Cookie-Einstellungen" stops Clarity on the current page too.
 */
(function () {
  'use strict';
  var KEY = 'eol_consent';
  var GTM_ID = 'GTM-5HXNNPCS';
  var GA_ID = 'G-433XX61W7J'; // "activities" web stream of GA4 property 343028725
  var CLARITY_ID = 'z7d6a7n9ul';
  var GRANTED = 'granted-clarity';
  var PRIVACY = 'https://englishonline.training/privacy-policy/';

  if (window.self !== window.top) return;

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* banner returns next page */ } }

  var loaded = false;
  function loadGtm() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
    // Clarity's own snippet, unrolled. consentv2 tells it the visitor agreed to analytics, not ads.
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    var c = document.createElement('script');
    c.async = true;
    c.src = 'https://www.clarity.ms/tag/' + CLARITY_ID + '?ref=bwt';
    document.head.appendChild(c);
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
  }

  // payhip_click and mailerlite_click: nothing sent them before 2026-12-04, so GA4 property
  // 343028725 never had either. Sent as gtag commands through the dataLayer to the container's
  // Google tag, so only after consent (a click before "Akzeptieren" is not recorded).
  // ponytail: matches by link host and the .eol-signup button; a new Payhip/MailerLite domain needs adding here.
  function gtag() { window.dataLayer.push(arguments); } // GTM reads gtag-style commands from the dataLayer
  function track(name, label) {
    if (!loaded) return;
    gtag('event', name, { send_to: GA_ID, link_url: label, page_path: location.pathname });
  }
  document.addEventListener('click', function (ev) {
    var t = ev.target;
    if (!t || !t.closest) return;
    var a = t.closest('a[href]');
    var host = '';
    try { host = a ? new URL(a.href, location.href).hostname : ''; } catch (e) { /* bad href */ }
    if (host === 'payhip.com' || /\.payhip\.com$/.test(host)) track('payhip_click', a.href);
    else if (/(^|\.)(mailerlite\.com|mailerlite\.io|mlsend\.com)$/.test(host)) track('mailerlite_click', a.href);
    else if (t.closest('.eol-signup button[type=submit]')) track('mailerlite_click', 'signup-form');
  }, true);

  function style() {
    if (document.getElementById('eol-consent-style')) return;
    var st = document.createElement('style');
    st.id = 'eol-consent-style';
    st.textContent =
      '#eol-consent{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#1a3a5c;color:#fff;'
      + 'padding:.9rem 1rem;font:14px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;box-shadow:0 -2px 12px rgba(0,0,0,.25)}'
      + '#eol-consent .in{max-width:860px;margin:0 auto;display:flex;flex-wrap:wrap;gap:.6rem 1rem;align-items:center}'
      + '#eol-consent p{margin:0;flex:1 1 320px}'
      + '#eol-consent a{color:#ffd166}'
      + '#eol-consent .btns{display:flex;gap:.5rem;flex:0 0 auto}'
      + '#eol-consent button{font:inherit;font-weight:700;padding:.5rem 1rem;border-radius:8px;cursor:pointer;'
      + 'border:2px solid #ffd166;min-width:7.5rem}'
      + '#eol-consent .no{background:transparent;color:#fff}'
      + '#eol-consent .yes{background:#ffd166;color:#1a3a5c}'
      + '#eol-consent button:focus-visible{outline:3px solid #fff;outline-offset:2px}'
      + '.eol-consent-link{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(st);
  }

  // International pages (IELTS, University) get the banner in English only. Kept in step
  // with eolEnglishOnly() in exercise.js and englishOnly() in scripts/schema.js.
  var EN = /^(ielts|uni)-/.test((location.pathname.split('/').pop() || '').toLowerCase());

  function banner() {
    if (document.getElementById('eol-consent')) return;
    style();
    var b = document.createElement('div');
    b.id = 'eol-consent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', EN ? 'Cookie settings' : 'Cookie-Einstellungen');
    b.innerHTML = EN ? '<div class="in">'
      + '<p>May I use <strong>Google Analytics</strong> and <strong>Microsoft Clarity</strong> to see which exercises are used and how? '
      + 'Clarity records clicks and scrolling on the page; what you type is hidden. '
      + 'This sets cookies and sends data to Google and Microsoft (USA). Every exercise also works without it. '
      + 'Under 16? Please ask a parent first. <a href="' + PRIVACY + '">Privacy</a></p>'
      + '<div class="btns"><button type="button" class="no">Decline</button>'
      + '<button type="button" class="yes">Accept</button></div></div>'
      : '<div class="in">'
      + '<p lang="de">Darf ich mit <strong>Google Analytics</strong> und <strong>Microsoft Clarity</strong> sehen, welche Übungen wie genutzt werden? '
      + 'Clarity zeichnet Klicks und Scrollen auf der Seite auf; was du eintippst, wird ausgeblendet. '
      + 'Dafür werden Cookies gesetzt und Daten an Google und Microsoft (USA) übertragen. Alle Übungen funktionieren auch ohne. '
      + 'Unter 16? Frag bitte vorher deine Eltern. <a href="' + PRIVACY + '">Datenschutz</a>'
      + '<br><span lang="en" style="opacity:.85">May I use Google Analytics and Microsoft Clarity to see which exercises are used and how? '
      + 'Everything works if you say no.</span></p>'
      + '<div class="btns"><button type="button" class="no">Ablehnen</button>'
      + '<button type="button" class="yes">Akzeptieren</button></div></div>';
    function close() { b.remove(); document.body.style.paddingBottom = ''; }
    b.querySelector('.no').addEventListener('click', function () {
      set('denied');
      close();
      // Withdrawn on a page where Clarity is running. consentv2 "denied" would only switch it to
      // cookieless tracking; this erases its cookies and stops it.
      if (loaded) window.clarity('consent', false);
    });
    b.querySelector('.yes').addEventListener('click', function () { set(GRANTED); close(); loadGtm(); });
    document.body.appendChild(b);
    // The banner is fixed over the page: leave room so the last buttons can scroll clear of it.
    // Runs again when the banner grows: the web font arrives after it, or the phone is turned.
    function pad() { if (b.isConnected) document.body.style.paddingBottom = b.offsetHeight + 'px'; }
    pad();
    if (window.ResizeObserver) new ResizeObserver(pad).observe(b);
  }

  // A way back to the banner, in whatever footer the page has.
  function settingsLink() {
    if (document.querySelector('.eol-consent-link')) return;
    style();
    var host = document.querySelector('.eol-footer .legal, .site-footer, footer') || document.body;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'eol-consent-link';
    btn.textContent = EN ? 'Cookie settings' : 'Cookie-Einstellungen';
    btn.addEventListener('click', function () {
      try { localStorage.removeItem(KEY); } catch (e) { /* nothing stored */ }
      banner();
      var first = document.querySelector('#eol-consent button');
      if (first) first.focus();
    });
    var wrap = document.createElement(host === document.body ? 'p' : 'span');
    if (host === document.body) wrap.style.cssText = 'text-align:center;font-size:.8rem;margin:1.5rem 0';
    else wrap.appendChild(document.createTextNode(' · '));
    wrap.appendChild(btn);
    host.appendChild(wrap);
  }

  var choice = get();
  if (choice === GRANTED) loadGtm();

  function ready() {
    if (choice !== GRANTED && choice !== 'denied') banner();
    // exercise.js injects its footer on DOMContentLoaded; wait a tick for it.
    setTimeout(settingsLink, 0);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready);
  else ready();
})();
