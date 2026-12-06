# TSS — Explore TSS (Study Abroad)

A buildless, mobile-responsive campaign landing page for Transfotech Student Services (TSS). It presents all ten study destinations — United Kingdom, United States, Canada, Australia, New Zealand, Malaysia, Cyprus, Hungary, South Korea and Japan — above the live LeadConnector (GHL) enquiry form. Live at https://tftss.com/explore-tss/.

Current version: see [CHANGELOG.md](CHANGELOG.md). Every change gets a changelog entry, a `package.json` version bump, a commit, an annotated tag `vX.Y.Z`, and a push of `main` plus the tag.

## Preview

Requires Node.js 20 or later. No packages to install.

```sh
npm run dev      # http://127.0.0.1:4173
npm run check    # syntax, assets, anchors, 10-destination/label match, canonical, CSP
```

## Deploy (cPanel)

Upload the **contents** of `dist/` into the site's `explore-tss/` directory, so that `index.html` and `.htaccess` sit directly inside it (not in a nested `dist/` folder). `_headers` is for Cloudflare Pages/Netlify only and is not needed on cPanel. Then purge Cloudflare and check the live URL.

## Destinations and the form

- The form is the LeadConnector form ID `ohTrjN49w9f8qJ3mv5ea` (named "Explore TSS"). It has a required **Choose Your Destinations** dropdown with the ten options, mapped to the CRM field `contact.choose_your_destinations`.
- The page shows the same ten destinations as selectable cards. Choosing one reloads the form with that option preselected, using the dropdown's query key **`single_dropdown_5cla`**. The value must match the dropdown option label exactly; `data-label` on each radio in `dist/index.html` holds the exact label, and `npm run check` verifies all ten.
- The visitor can still change the destination inside the form; the form's dropdown is the source of truth for the lead.
- **Resume dialog:** preselecting makes LeadConnector save "unfinished progress", which would show its "Submission in progress" dialog on the next load. The form iframe therefore has the `credentialless` attribute (temporary storage, nothing remembered between visits). The first pick loads in place; later picks reload the page (`?destination=<slug>#destination-picker`) because Chrome shares the temporary storage within a page session. Safari/Firefox do not support the attribute, so there the page never preselects and the visitor chooses in the form's own dropdown. Do not remove `credentialless` from `dist/index.html` without reading this.
- Campaign deep links preselect a destination with `?destination=<slug>`. Slugs: `uk`, `usa`, `canada`, `australia`, `new-zealand`, `malaysia`, `cyprus`, `hungary`, `south-korea`, `japan`. Example: `https://tftss.com/explore-tss/?destination=canada&utm_source=facebook&utm_medium=paid_social&utm_campaign=study_canada`.
- If a dropdown option is renamed or added in LeadConnector, update the matching `data-label` (and the list in `scripts/check.mjs`). If the dropdown field is recreated, its query key changes — update `destinationKey` in `dist/app.js`.
- `app.js` forwards `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id` and `fbclid` into the iframe URL and the fallback link. Verify attribution in the CRM before launching ads. See "Analytics and ads" below for the Meta Pixel and GA4.
- Field layout, validation, consent wording and the success screen are controlled in LeadConnector and cannot be styled from this page. See `integration/LEADCONNECTOR-SETUP.md`.

## Analytics and ads

- `dist/tracking.js` loads Google Analytics 4 (`G-4908LSB9WV`) and the Meta Pixel (`2163704747896140`). To change an ID, edit the two constants at the top of that file, the `<noscript>` pixel URL in `index.html`, and the assertions in `scripts/check.mjs`.
- Events: page view (once per visit), `select_destination` / `SelectDestination` (destination name), `generate_lead` / `Lead` (once, when LeadConnector reports a saved submission via the `_ud` message; the payload is never read). Never pass visitor details to tracking calls.
- Verify after each deploy with Meta Pixel Helper, Meta Events Manager > Test Events and GA4 > DebugView. A `Lead` can only be proven by a real test submission.
- No consent banner is installed; see the 1.5.0 changelog note about UK/EU/Hungary/Cyprus visitors.

## Security and performance

- Static delivery: no server-side endpoint, secrets, dependencies, web fonts, or local lead storage.
- The iframe is sandboxed to scripts, forms, same-origin and popups. CSP limits scripts to this origin, `link.msgsndr.com`, `www.googletagmanager.com` and `connect.facebook.net`, and frames to `api.leadconnectorhq.com`. No inline scripts or eval.
- `.htaccess` (Apache) and `_headers` (Cloudflare/Netlify) set CSP, Referrer-Policy, nosniff, Permissions-Policy and caching (HSTS is deliberately not set: it applies to the whole tftss.com domain, and the domain currently sends max-age=0); `.htaccess` also denies dotfiles and `_headers`. Headers only apply if the host enables them — verify on the live URL.
- The local preview server binds to `127.0.0.1`, serves only `dist/`, and accepts GET/HEAD only.
- Do not add guaranteed-admission or visa-approval claims, rankings, costs or per-country statistics unless TSS supplies and approves them.

## Files

- `dist/index.html` — hero, copy, destination picker, metadata, form embed.
- `dist/styles.css`, `dist/noscript.css` — responsive styling; the second hides the picker when JavaScript is off.
- `dist/tracking.js` — GA4 and Meta Pixel loader and the `tssTrack` events used by `app.js`.
- `dist/app.js` — destination picker and prefill, campaign parameters, embed readiness and slow-load fallback.
- `dist/assets/` — transparent TSS logo (192/64 px), opaque `apple-touch-icon.png` (180 px, also the `og:image`), the decorative white line-art `globe.svg` (hero background), and `flags/` (10 country flag SVGs from flag-icons, MIT; licence included).
- `dist/_headers`, `dist/.htaccess` — host security/caching configuration.
- `integration/` — LeadConnector notes and CSS. `leadconnector-resume-dialog.css` styles the form's "Submission in progress" dialog (paste into the form's Custom CSS); the older reference CSS and setup notes are from the Malaysia era.
- `qa/` — earlier Malaysia-version screenshots and verification notes, kept for history.
- `server.mjs`, `scripts/check.mjs` — preview server and checks.
