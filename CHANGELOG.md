# Changelog

All notable changes to this project are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) · Versioning: [Semantic Versioning](https://semver.org/).

Release rule: every change gets a CHANGELOG entry, a `package.json` version bump, a commit, an annotated tag `vX.Y.Z`, and a push of `main` plus the tag. Bump the `?v=` cache-busting string on `styles.css` / `app.js` in `dist/index.html` whenever either file changes.

## [1.5.0] - 2026-12-06

### Added
- Google Analytics 4 (`G-4908LSB9WV`) and Meta Pixel (`2163704747896140`), supplied by TSS, in the new external file `dist/tracking.js` (the CSP forbids inline scripts, so nothing is inline). Vendor scripts load after the window `load` event, in idle time, so they never delay first paint; Lighthouse impact is noted below.
- Events: `page_view` / `PageView` once per visit; `select_destination` / custom `SelectDestination` with the destination name when a country card is picked; `generate_lead` / `Lead` once per page view when LeadConnector reports a saved submission. Only the destination name is ever sent: no names, emails or phone numbers.
- The lead signal is the `["set-sticky-contacts","_ud",...]` message the form posts to the parent page only after a successful submit. `app.js` uses it purely as a trigger and never reads the payload (which contains the visitor's details). The look-alike `embedded_iframe_*` message also arrives at load time, so it is deliberately ignored.
- Picking a second destination reloads the page (see 1.3.0). That reload is flagged in `sessionStorage` so it is not counted as a second visit, and the reload waits 250 ms so the event beacons can leave first.
- Meta Pixel `<noscript>` image fallback.
- Privacy note now discloses Google Analytics and the Meta Pixel and links to https://tftss.com/privacy.html and https://tftss.com/terms.html (both return 200). Its text is 12px (was 9px/8px, too small to read).
- `scripts/check.mjs`: asserts the two IDs, no inline scripts, the lead trigger, the tracker hosts in the CSP and that `.htaccess` and `_headers` carry the identical CSP.

### Changed
- CSP (`.htaccess` and `_headers`) widened for the trackers only: `script-src` + googletagmanager.com and connect.facebook.net; `connect-src` + Google Analytics/Tag Manager/DoubleClick and facebook.com; `img-src` + the same beacon hosts. `frame-src`, `object-src`, `base-uri`, `form-action`, `frame-ancestors` unchanged; still no inline scripts or eval.
- Cache-busting strings bumped to `?v=1.5.0`.

### Notes
- Tested in headless Chrome against the local server with beacons intercepted: one page_view on load, none after a picker reload, one select_destination per pick, generate_lead exactly once per page view and not on the load-time or height messages, no visitor details in any beacon, 0 CSP violations, 0 page errors. For Meta the Pixel's internal event counter was checked (PageView 1, SelectDestination 2, none on reload, Lead 1 and no duplicate); a Lighthouse run also captured a real `PageView` beacon to facebook.com for the Pixel ID. Lighthouse (local, v1.5.0): performance mobile 96 / desktop 98 (unchanged), accessibility 100, SEO 100, Best Practices 77 (was 100): the only cause is Meta's own third-party cookie `fr` (set by facebook.com/tr), which comes with any Meta Pixel and cannot be removed from this page. **Not verified:** a real submission from the credentialless form frame. Send one clearly labelled test lead from Chrome and confirm `Lead` / `generate_lead` in Meta Test Events and GA4 DebugView.
- No consent banner: both trackers run for every visitor. Visitors from the UK, Hungary and Cyprus may require opt-in consent under GDPR/PECR. This is a business/legal decision for TSS and is still open.
- The trackers set first-party cookies on tftss.com (`_ga*`, `_fbp`). The README previously said no pixel cookie was created; that no longer holds.

## [1.4.1] - 2026-12-05

### Changed
- Removed the `Strict-Transport-Security` header from `dist/.htaccess` and `dist/_headers`. HSTS applies to the entire tftss.com domain, not just `/explore-tss/`, and the domain currently sends `max-age=0` (HSTS off). Because this `.htaccess` had never been active on the server, uploading it would have silently enabled a one-year domain-wide HSTS. Pre-launch review caught it; the rest of the security headers (CSP, Referrer-Policy, nosniff, Permissions-Policy) are unchanged.

## [1.4.0] - 2026-12-05

### Changed
- Redesigned hero. The small flat lavender strip is replaced by a deep-purple brand banner: TSS logo on a white disc with the company name, a "Study abroad consultancy" eyebrow, a large "Study Abroad" headline, "Your Next Step to a Global Career!", three translucent benefit chips (10 Destinations, Visa Support, End-to-End Help), and the 10 destination flags in a staggered two-row layout over faint globe line-art.
- Responsive: desktop and wide tablet (861px and up) put the copy on the left and the flags on the right; at 860px and below the hero stacks and the flags become one row of ten; on phones the flags shrink to a compact strip so the destination picker stays close to the top. Checked at 1440, 1000, 900, 768, 390 and 360px: no horizontal scroll, headline on one line, all flags loaded.
- `assets/globe.svg` redrawn in white line-art for the dark hero (it was purple for the old light banner). The form card now overlaps the hero by 28px (was 14px).
- Cache-busting strings bumped to `?v=1.4.0`.

### Removed
- Old hero CSS (`.reference-banner`, `.banner-skyline`, `.banner-copy` and their breakpoint rules).

### Notes
- Copy is unchanged apart from the new eyebrow line "Study abroad consultancy" (wording taken from the TSS brief). No statistics or claims were added.
- Hero flags are decorative and hidden from assistive technology (`aria-hidden`); the destination cards below carry the accessible names.
- Picker, form preselect and the `credentialless` resume-dialog fix were re-tested after the change (3 picks, 0 dialogs, no console errors).

## [1.3.0] - 2026-12-05

### Fixed
- The "Submission in progress - Continue / Start over" dialog (dimmed form with a see-through popup) no longer appears on the page. Cause: preselecting a destination made LeadConnector save "unfinished progress" in the visitor's browser, and every later load or destination change showed its resume dialog. The form iframe now carries the `credentialless` attribute, so Chrome gives the form a temporary, empty storage area and nothing is remembered between visits. Tested in Chrome 158: repeat visits and all 10 destination picks show no dialog (previously 9 of 10 picks did), all 10 still preselect correctly, UTM tags survive.

### Changed
- Destination picker logic (`app.js`): the first pick loads the form in place; later picks reload the page with `?destination=<slug>#destination-picker` (Chrome shares the temporary storage across a page session, so a reload is what gives a clean slate). Existing UTM parameters are kept.
- Browsers without `credentialless` (Safari, Firefox) cannot be protected this way, so there the page never preselects: choosing a card scrolls to the form and tells the visitor to pick the destination in the form's own "Choose Your Destinations" field. This also means they never get the dialog from the preselect.
- `npm run check` asserts the `credentialless` attribute. Cache-busting strings bumped to `?v=1.3.0`.

### Notes
- Not verified end to end: submitting a lead from the credentialless frame. A headless test could not complete a submission (identical with and without the change; the form's bot check does not run there), and no real lead was sent. Submit one clearly labelled test lead from real Chrome before uploading to production, and confirm it arrives in the CRM with the destination.
- Rollback: the v1.2.0 deploy package (`explore-tss-deploy-v1.2.0.zip`) is the previous build.
- A visitor who typed into the form and left may still see LeadConnector's dialog in browsers without `credentialless`. Turning off the form's save-progress setting in LeadConnector removes it everywhere; `integration/leadconnector-resume-dialog.css` restyles it.

## [1.2.1] - 2026-12-05

### Added
- `integration/leadconnector-resume-dialog.css`: stylesheet for LeadConnector's "Submission in progress - Continue / Start over" dialog, to paste into the Explore TSS form's Custom CSS box in the LeadConnector form builder. It replaces the dark blurred overlay with a soft lavender scrim, gives the dialog a solid white card (LeadConnector sets its background to transparent inline), moves it to the top of the form so it is visible in the tall iframe, and uses TSS purple buttons that stack on phones. Tested on the real dialog inside the landing page iframe at 1280px and 390px.

### Notes
- This is a LeadConnector-side change: it does not change `dist/`, so the cPanel deploy package is unchanged from 1.2.0.
- Root cause of the dialog: the form's `enableSaveExitConfirmation` setting is on, and the destination preselect (`single_dropdown_5cla`) is saved as unfinished progress, so the dialog shows on the next visit or when a second destination is picked. Turning that setting off in LeadConnector removes the dialog entirely; the stylesheet is the fallback if it stays on.

## [1.2.0] - 2026-12-05

### Added
- Country flag on each of the 10 destination cards (UK, USA, Canada, Australia, New Zealand, Malaysia, Cyprus, Hungary, South Korea, Japan), shown as a circular badge that replaces the earlier two-letter code badges. Flags are SVG files in `dist/assets/flags/` (about 13 KB in total) because Windows does not render flag emoji. They are decorative (`alt=""`); the country name remains the accessible label.
- Flag artwork from flag-icons 7.6.0 (MIT licence). The licence text and a source note are shipped in `dist/assets/flags/`.

### Changed
- Cache-busting strings on `styles.css`, `app.js` and `noscript.css` bumped to `?v=1.2.0`.

### Fixed
- The 1.1.1 entry below lost its backticked file names when it was first written; the text is corrected here (the 1.1.1 tag itself is unchanged).

## [1.1.1] - 2026-12-05

### Changed
- Transparent TSS logo. `tss-logo-192.png` and `tss-logo-64.png` are regenerated from the supplied 5001x5000 transparent PNG (RGBA, transparent outside and inside the ring), replacing the old versions that had an opaque white square background. The logo now blends into the banner gradient.
- Added `assets/apple-touch-icon.png` (180x180, white background) because iOS fills transparency with black on home-screen icons; `apple-touch-icon` and `og:image` now use it so link previews also get a clean opaque logo.
- `?v=1.1.1` cache-busting added to the logo, favicon and touch-icon URLs so browsers and Cloudflare fetch the new images.

## [1.1.0] - 2026-12-05

### Added
- Multi-destination landing page. All 10 study destinations are selectable on the page: United Kingdom (UK), United States of America (USA), Canada, Australia, New Zealand, Malaysia, Cyprus, Hungary, South Korea, Japan.
- Destination picker (accessible radio group, keyboard focus, 5 columns desktop / 2 columns mobile). Choosing a destination preselects it in the LeadConnector form's required "Choose Your Destinations" dropdown via query key `single_dropdown_5cla` (all 10 verified in Chrome against the live form).
- Campaign deep links: `?destination=<slug>` preselects a destination (e.g. `?destination=canada`).
- Generic `assets/globe.svg` banner artwork and `noscript.css` (hides the picker when JavaScript is off).
- `npm run check` now verifies the 10 destinations match the form's option labels exactly, plus the canonical URL.

### Changed
- Copy is no longer Malaysia-specific: banner "Study Abroad", strip "10 Destinations · Visa Support · End-to-End Help", heading "Study Abroad With Full Support", intro lists the 10 destinations; page title, meta description, Open Graph text and iframe title updated.
- Canonical, `og:url` and `og:image` now point to `https://tftss.com/explore-tss/` (were `/study-in-malaysia/`).
- `?v=1.1.0` cache-busting added to the CSS/JS links. `.htaccess` now caches SVG for a day.
- README and LeadConnector setup notes rewritten for the multi-destination page; deploy instructions now state that `.htaccess` must sit at the top of `explore-tss/`.

### Removed
- `assets/malaysia-skyline.jpg` (Malaysia-only artwork).

### Notes
- The form's dropdown remains the source of truth for the lead; the picker only preselects it. Changing the picker after typing reloads the form, so visitors choose first.
- LeadConnector may show its own "Submission in progress — Continue / Start over" prompt to a returning visitor who left a partly completed form.

## [1.0.0] - 2026-12-05

### Added
- Baseline recovered from the live page at https://tftss.com/explore-tss/ after the original working folder was lost. Every `dist/` file is byte-identical to production (verified by md5 against the live URLs).
- This changelog and version tag `v1.0.0`.

### Changed
- Source was derived from `tss-study-landing-page`; hero heading set to "Study in Malaysia With Full Support" to match production (the older copy read "Study Master's in Malaysia").
- `package.json` name changed from `tss-study-malaysia` to `explore-tss-landing-page`.

### Known
- Page metadata (`canonical`, `og:url`, `og:image`) still points to `/study-in-malaysia/`, as on the live page. Candidate for 1.0.1 if it should point to `/explore-tss/`.
- `dist/index.html` has no `?v=` cache-busting strings yet; add them with the next CSS/JS change.
