# TSS — Study in Malaysia

A buildless, mobile-responsive campaign landing page using the supplied TSS logo, reference skyline, and the live LeadConnector form. No package installation or build is required. Deploy only `dist/`.

## Reference layout

The current page follows the original supplied image: a narrow Malaysia banner above one large rounded form card, the same heading and introduction, a lavender divider, and bottom waves. It uses normal page scrolling on desktop and mobile so the entire live form remains accessible. This replaces the earlier side-by-side viewport design.

Per the final instruction, the existing GHL (LeadConnector) form is used as-is. Its fields, internal styling, validation, consent, and submission behavior stay managed by GHL. The page around it follows the supplied image. No form-editor access or custom field styling is required. Earlier optional form-customization files remain in the workspace for reference but are excluded from the current delivery package.

## Preview

Requires Node.js 20 or later.

```sh
npm run dev
```

Open http://127.0.0.1:4173. Run `npm run check` for syntax and asset/integration checks.

## Connect to tftss.com

1. Upload the **contents** of `dist/` into a `study-in-malaysia/` directory on the existing website's HTTPS host. The page uses relative asset paths and works in a subdirectory. Keep the existing main website intact.
2. The canonical URL, `og:url`, and `og:image` in `dist/index.html` are prepared for `https://tftss.com/study-in-malaysia/` and its `/assets/tss-logo-192.png` image. Update these three values if you choose another final address. This URL is the intended destination, not a claim that production deployment has happened.
3. On Apache, include the supplied `.htaccess` and confirm `mod_headers`, `mod_expires`, and `mod_deflate` are available. If your WordPress host intercepts the directory, have the host exclude the real static directory from its front-controller rewrite. On Cloudflare Pages or Netlify, the supplied `_headers` file supplies security and caching headers. On Nginx or another host, translate these headers into that host's configuration.
4. Confirm HTTPS, the effective response headers, mobile form layout, and the form's success screen on the **final host**. Add a link from the main website and use the final public URL for Meta ads. A Sites project was reserved, but source upload was blocked by automatic approval review, so it is not published. An approved Sites preview would remain private until public access is explicitly configured.

No DNS, WordPress, or production tftss.com settings were changed by this project.

## Form and campaign integration

- Live form ID: `ohTrjN49w9f8qJ3mv5ea`.
- Uses the official `https://link.msgsndr.com/js/form_embed.js` with the layout changed from `STICKY_SIDEBAR` to `INLINE`, so the form is the central page content. Provider-managed automatic resizing remains enabled.
- The form fields, wording, colors, validation, spam protection, consent wording, notifications, and submission/success behavior are controlled in LeadConnector. They cannot be restyled from this page across the iframe origin boundary. Edit them in the existing LeadConnector form builder if needed.
- The live form includes education, passing year, IELTS status, full name, age, phone, email, city, and a contact-consent checkbox. No duplicate local form or local lead database is created.
- `app.js` adds `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, and `fbclid` to the iframe URL and direct-form fallback. Values are length-limited and URL-encoded. The official provider script also handles campaign/session attribution; verify attribution in the actual CRM before launching ads.
- Example campaign URL: `https://tftss.com/study-in-malaysia/?utm_source=facebook&utm_medium=paid_social&utm_campaign=malaysia_masters&utm_content=creative_a`.
- No Meta Pixel ID was supplied, so no pixel or conversion event is fabricated. Configure consent and conversion tracking in your existing LeadConnector/Meta setup. A frame load or CTA click must not be reported as a submitted lead.
- A fallback link remains available if an ad blocker or slow connection prevents the embed from loading. Loading readiness checks validate the message origin and exact iframe window.
- No live lead was submitted during development. Before advertising, submit a clearly labeled test lead yourself and verify CRM receipt, routing, consent, attribution, and the confirmation experience.

## Security and performance

- Static delivery: no server-side form endpoint, secrets, dependency bundle, framework, web fonts, or local lead storage.
- Same HTTPS form URL supplied by the user. The iframe is sandboxed with the permissions needed for scripts, form submission, and separate-window links. Top-level navigation, camera, microphone, geolocation, and payment are not granted.
- CSP restricts parent-page scripts to this origin and the official embed origin, and frames to the supplied form origin. Inline styles are permitted because the official embed dynamically writes layout styles; inline scripts and eval are not allowed.
- Referrer Policy, MIME sniffing protection, Permissions Policy, and HTTPS-only HSTS are included. `frame-ancestors` permits the page to be embedded only by its own origin and `tftss.com`/`www.tftss.com`. HTTP response headers must be enabled by the selected production host; configuration files alone do not prove production security.
- The local server binds only to `127.0.0.1`, serves only `dist/`, blocks dotfiles and the header configuration file, and accepts GET/HEAD requests only. It is a preview server, not a production TLS host.
- The logo is reduced from the supplied 5001px image to 192px/64px assets. The skyline is cropped from the supplied reference. All first-party assets are local, and system fonts avoid a font download. The third-party form's scripts, fonts, cookies, network performance, and security remain controlled by LeadConnector.
- Do not add a fabricated security badge or promise guaranteed admission/visa approval. These decisions belong to the university and relevant authorities.

## Files

- `dist/index.html`: copy, layout, metadata, and form.
- `dist/styles.css`: responsive styling, keyboard focus, reduced-motion support.
- `dist/app.js`: campaign parameters, embed readiness/fallback, current year.
- `dist/assets/`: optimized supplied brand and skyline assets.
- `dist/_headers`, `dist/.htaccess`: supported static-host security/caching configuration.
- `.openai/hosting.json`: Sites project identity and static output directory.
- `server.mjs`: dependency-free local preview server.
