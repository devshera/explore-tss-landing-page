# Reference-layout revision — 2 November 2026

The current version follows the original supplied image: a narrow branded Malaysia banner, a single full-width rounded white form card, the reference heading and introduction, a lavender divider, and bottom waves. The earlier long marketing layout and side-by-side viewport revision are superseded.

## Checks

- npm run check passed: JavaScript syntax, local assets, anchors, unique IDs, metadata, correct live form ID and inline layout, and security configuration.
- Live browser checks at 1080×1456, 768×1024, 390×844, and 320×640 found no horizontal page overflow. Form widths measured 971px, 683px, 349px, and 285px respectively after browser scrollbars.
- The full hosted form rendered with education, passing year, IELTS, name, age, phone, email, city, contact consent, and Submit. The parent form wrapper uses normal document flow with overflow visible; it does not clip the hosted form into a fixed-height panel.
- The supplied logo, skyline, heading, and responsive banner were visually inspected. The current reference preview is reference-preview.jpg.
- The original form origin checks, sandbox, official provider resize script, campaign parameters, and security headers remain intact.
- Both delivery archives were regenerated. The complete archive includes dist/, integration/, the README, preview server, package.json, and syntax/asset checker. Its eight deployable files include .htaccess and _headers.

## Exact-match limitation

The current public LeadConnector form has vertical radio choices, one Full Name field, small provider typography, a US phone default, and a full-width submit button. Its fields cannot be restyled from the parent page because the iframe has a separate origin.

integration/leadconnector-reference.css and integration/LEADCONNECTOR-SETUP.md provide the remaining form-editor styling and configuration work. The CSS was prepared against the public selectors observed in the browser but has not been applied or validated inside the live form. A form-editor link has been requested to finish the exact field match.

No live lead was submitted. CRM receipt, mappings, attribution persistence, consent, notifications, spam protection, confirmation behavior, and final-host HTTPS and headers still need owner-controlled validation.

No external upload or production website change was attempted for this revision. The previously reserved Sites project remains unpublished following the earlier automatic approval rejection.


## Final form decision

The user confirmed: use the GHL form. The original live embed and official provider script remain unchanged. Form-editor access and exact internal-field restyling are no longer requested or pending. The current complete delivery archive excludes the earlier optional integration CSS and setup notes.

## Banner and rounded-card correction

The skyline now blends into the header with a CSS mask. The banner and card share one width and a 14px overlap, so the 20px card corners sit over the banner artwork without an exposed seam. Mobile uses the same radius and places the benefit strip relative to the banner edges rather than the viewport width.

Browser checks at 1341px, 768px, 390px, and 320px confirmed aligned banner/card edges, a 14px overlap, 20px top corners, the benefit strip contained within the banner, and no horizontal page overflow. Desktop and mobile were visually inspected. npm run check passed. Delivery archives were updated; the GHL form, its fields, and its submission behavior were not changed. The localhost server remains running for the user's review.
