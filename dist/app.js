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
  const baseUrl = new URL(form.src);
  for (const key of campaignKeys) {
    const value = pageParams.get(key);
    if (value && value.length <= 500) baseUrl.searchParams.set(key, value);
  }

  // The LeadConnector form has a required "Choose Your Destinations" dropdown.
  // Its query key is single_dropdown_5cla; the value must equal an option label
  // exactly, which is why each radio carries the form's label in data-label.
  const destinationKey = 'single_dropdown_5cla';
  const picker = document.getElementById('destination-picker');
  const hint = document.getElementById('destination-hint');
  const defaultHint = hint.textContent;
  const options = [...picker.querySelectorAll('input[name="destination"]')];

  function urlFor(label) {
    const url = new URL(baseUrl);
    if (label) url.searchParams.set(destinationKey, label);
    return url.href;
  }

  function applyDestination(option, { reload }) {
    const url = urlFor(option ? option.dataset.label : '');
    hint.textContent = option ? `${option.dataset.label} is preselected in the form below. You can still change it there.` : defaultHint;
    directLink.href = url;
    if (url === form.src) return;
    if (reload) showLoading();
    form.src = url;
  }

  // Campaign deep link: /explore-tss/?destination=canada preselects Canada.
  const requested = pageParams.get('destination');
  const initial = options.find((option) => option.value === requested);
  if (initial) initial.checked = true;
  applyDestination(initial || null, { reload: false });

  picker.addEventListener('change', (event) => {
    const option = options.find((candidate) => candidate === event.target);
    if (option) applyDestination(option, { reload: true });
  });

  function showLoading() {
    ready = false;
    loading.hidden = false;
    shell.setAttribute('aria-busy', 'true');
    shell.classList.remove('is-delayed');
    loading.querySelector('span:last-child').textContent = 'Loading your application form…';
    armSlowLoadNotice();
  }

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

  let slowTimer;
  function armSlowLoadNotice() {
    window.clearTimeout(slowTimer);
    slowTimer = window.setTimeout(() => {
      if (ready) return;
      shell.classList.add('is-delayed');
      shell.setAttribute('aria-busy', 'false');
      loading.querySelector('span:last-child').textContent = 'The form is taking a little longer to load. You can also open it using the link below.';
      help.textContent = 'Form not showing?';
    }, 15000);
  }
  armSlowLoadNotice();

})();
