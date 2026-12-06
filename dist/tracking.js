(() => {
  'use strict';

  // Analytics and advertising pixels for tftss.com/explore-tss/.
  // Kept in this external file because the Content-Security-Policy forbids inline scripts.
  const GA_ID = 'G-4908LSB9WV';        // Google Analytics 4 measurement ID
  const PIXEL_ID = '2163704747896140'; // Meta (Facebook) Pixel ID
  const RELOAD_FLAG = 'tss_pick_reload';

  // Picking a second destination reloads the page (see app.js). That reload must not
  // count as a new visit, so the page that triggers it leaves a one-shot marker.
  let skipPageView = false;
  try {
    if (window.sessionStorage.getItem(RELOAD_FLAG)) {
      skipPageView = true;
      window.sessionStorage.removeItem(RELOAD_FLAG);
    }
  } catch (e) { /* storage blocked: count the page view */ }

  // --- Google Analytics 4 -------------------------------------------------------
  // Queue first, so events fired before gtag.js has loaded are not lost.
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', GA_ID, { send_page_view: false });
  if (!skipPageView) gtag('event', 'page_view');

  // --- Meta Pixel ---------------------------------------------------------------
  // Standard queue stub; fbevents.js replaces it once loaded.
  if (!window.fbq) {
    const fbq = function () { if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments); else fbq.queue.push(arguments); };
    window.fbq = fbq;
    if (!window._fbq) window._fbq = fbq;
    fbq.push = fbq;
    fbq.loaded = true;
    fbq.version = '2.0';
    fbq.queue = [];
  }
  window.fbq('init', PIXEL_ID);
  if (!skipPageView) window.fbq('track', 'PageView');

  // --- Load the vendor scripts after the page is ready, so they never delay it ---
  function loadScript(src) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }
  function start() {
    loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID));
    loadScript('https://connect.facebook.net/en_US/fbevents.js');
  }
  function whenIdle() {
    if ('requestIdleCallback' in window) window.requestIdleCallback(start, { timeout: 2500 });
    else window.setTimeout(start, 300);
  }
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });

  // --- Events used by app.js ----------------------------------------------------
  // Only the destination name is ever sent. Never pass visitor details here.
  const NOT_SET = 'not_selected_on_page';
  window.tssTrack = {
    destination(label) {
      try {
        gtag('event', 'select_destination', { destination: label, transport_type: 'beacon' });
        window.fbq('trackCustom', 'SelectDestination', { destination: label });
      } catch (e) { /* tracking must never break the page */ }
    },
    lead(label) {
      try {
        const destination = label || NOT_SET;
        gtag('event', 'generate_lead', { destination, form_name: 'explore-tss', transport_type: 'beacon' });
        window.fbq('track', 'Lead', { content_name: 'Explore TSS', content_category: destination });
      } catch (e) { /* tracking must never break the page */ }
    },
    markReload() {
      try { window.sessionStorage.setItem(RELOAD_FLAG, '1'); } catch (e) { /* ignore */ }
    },
  };
})();
