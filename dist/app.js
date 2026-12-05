(() => {
  'use strict';

  const form = document.getElementById('inline-ohTrjN49w9f8qJ3mv5ea');
  const shell = document.getElementById('form-shell');
  const loading = document.getElementById('form-loading');
  const help = document.getElementById('form-help-text');
  const directLink = document.getElementById('direct-form-link');
  const formOrigin = 'https://api.leadconnectorhq.com';
  let ready = false;

  // Forward only campaign attribution into the iframe URL. Do not store lead data
  // or create a tracking/pixel cookie on this page.
  const campaignKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id', 'fbclid'];
  const pageParams = new URLSearchParams(window.location.search);
  const formUrl = new URL(form.src);
  for (const key of campaignKeys) {
    const value = pageParams.get(key);
    if (value && value.length <= 500) formUrl.searchParams.set(key, value);
  }
  if (formUrl.href !== form.src) form.src = formUrl.href;
  directLink.href = formUrl.href;

  function markReady() {
    ready = true;
    loading.hidden = true;
    shell.setAttribute('aria-busy', 'false');
    shell.classList.remove('is-delayed');
    help.textContent = 'Having trouble with the form?';
  }

  // A frame load can fire even on a blocked page. Wait for the provider's
  // real handshake instead of claiming that the form is ready on load alone.
  window.addEventListener('message', (event) => {
    if (event.origin !== formOrigin || event.source !== form.contentWindow) return;
    if (Array.isArray(event.data) && ['iframeLoaded', 'fetch-query-params'].includes(event.data[0])) markReady();
    if (typeof event.data === 'string' && event.data.startsWith('[iFrameSizer]')) markReady();
  });

  window.setTimeout(() => {
    if (ready) return;
    shell.classList.add('is-delayed');
    shell.setAttribute('aria-busy', 'false');
    loading.querySelector('span:last-child').textContent = 'The form is taking a little longer to load. You can also open it using the link below.';
    help.textContent = 'Form not showing?';
  }, 15000);

})();
