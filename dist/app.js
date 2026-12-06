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

  // Why this is more involved than setting iframe.src:
  // A preselected value makes LeadConnector save "unfinished progress" in the
  // visitor's browser, and the next load then shows its "Submission in progress -
  // Continue / Start over" dialog. The iframe carries the `credentialless`
  // attribute, which gives the form a temporary, empty storage area, so nothing
  // is remembered between visits. Chrome shares that temporary area across the
  // whole page session, so a second preselected load in the same session would
  // still see the first one's progress; for that case the page itself is reloaded
  // (a new session). Browsers without `credentialless` (Safari, Firefox) cannot
  // be protected this way, so they never preselect and the visitor picks the
  // destination in the form's own dropdown.
  const canPreselect = 'credentialless' in HTMLIFrameElement.prototype && form.hasAttribute('credentialless');
  let loadedWithDestination = false;
  let currentDestination = '';
  let leadSent = false;
  const track = () => window.tssTrack || { destination() {}, lead() {}, markReload() {} };

  function urlFor(label) {
    const url = new URL(baseUrl);
    if (label && canPreselect) url.searchParams.set(destinationKey, label);
    return url.href;
  }

  function describe(option) {
    if (!option) return defaultHint;
    return canPreselect
      ? `${option.dataset.label} is preselected in the form below. You can still change it there.`
      : `You selected ${option.dataset.label}. Please choose it in the "Choose Your Destinations" field below.`;
  }

  function showForm() {
    shell.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function reloadPageWith(option) {
    const params = new URLSearchParams(window.location.search);
    params.set('destination', option.value);
    track().markReload(); // the reload is not a new visit
    // Give the analytics beacons a moment to leave before the page unloads.
    window.setTimeout(() => window.location.assign(`${window.location.pathname}?${params.toString()}#destination-picker`), 250);
  }

  function applyInitial(option) {
    hint.textContent = describe(option);
    const url = urlFor(option ? option.dataset.label : '');
    directLink.href = url;
    if (url !== form.src) form.src = url;
    loadedWithDestination = Boolean(option && canPreselect);
    currentDestination = option ? option.dataset.label : '';
  }

  function choose(option) {
    hint.textContent = describe(option);
    currentDestination = option.dataset.label;
    track().destination(option.dataset.label);
    if (!canPreselect) { showForm(); return; }
    if (loadedWithDestination) { reloadPageWith(option); return; }
    const url = urlFor(option.dataset.label);
    directLink.href = url;
    showLoading();
    form.src = url;
    loadedWithDestination = true;
  }

  // Campaign deep link: /explore-tss/?destination=canada preselects Canada.
  const requested = pageParams.get('destination');
  const initial = options.find((option) => option.value === requested);
  if (initial) initial.checked = true;
  applyInitial(initial || null);

  picker.addEventListener('change', (event) => {
    const option = options.find((candidate) => candidate === event.target);
    if (option) choose(option);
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
    // A real, successful submission: LeadConnector posts ["set-sticky-contacts", "_ud", <contact JSON>, ...]
    // only after the lead is saved. The payload holds the visitor's details, so it is used purely as a
    // signal and is never read or forwarded.
    if (Array.isArray(event.data) && event.data[0] === 'set-sticky-contacts' && event.data[1] === '_ud' && !leadSent) {
      leadSent = true;
      track().lead(currentDestination);
    }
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
